#!/usr/bin/env bash
# Capture desktop and mobile screenshots of CAPTURE_URL into CAPTURE_DIR.
# Exit 75 for temporary browser/navigation failures, 1 for script or render defects.
set -uo pipefail

: "${CAPTURE_URL:?CAPTURE_URL must be set}"
: "${CAPTURE_DIR:?CAPTURE_DIR must be set}"

run_timed() {
  local label="$1"
  shift
  echo "[timing] capture: $label"
  /usr/bin/time -p "$@"
}

run_timed "prepare output directory" mkdir -p "$CAPTURE_DIR"

run_timed "render and capture views" node --input-type=module - <<'NODE'
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const url = process.env.CAPTURE_URL;
const output = process.env.CAPTURE_DIR;
if (!url || !output) {
  console.error('[capture] CAPTURE_URL and CAPTURE_DIR must be set');
  process.exit(1);
}
mkdirSync(output, { recursive: true });

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright');
const require = createRequire(join(runtime, 'package.json'));
const { chromium } = require('playwright');
if (process.env.RUNTIME_DIR) {
  try {
    require(join(process.env.RUNTIME_DIR, 'scripts/wip-screenshots.cjs')).instrument({ chromium });
  } catch (error) {
    console.error(`[capture] WIP instrumentation unavailable: ${error.message}`);
  }
}
const config = JSON.parse(readFileSync(
  join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'),
  'utf8',
));
if (process.platform === 'linux') {
  process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim();
}

const started = performance.now();
let exitCode = 0;
let browser;

function elapsed(from) {
  return `${Math.round(performance.now() - from)} ms`;
}
function timing(label, from) {
  console.log(`[timing] capture: ${label}: ${elapsed(from)}`);
}
async function step(label, action) {
  const from = performance.now();
  try {
    return await action();
  } finally {
    timing(label, from);
  }
}
function fail(message, code) {
  throw Object.assign(new Error(message), { exitCode: code });
}
function transient(error) {
  return error?.name === 'TimeoutError' ||
    /net::|ERR_|Target closed|browser has been closed|socket hang up/i.test(String(error?.message || ''));
}
function statusExit(status) {
  return status >= 500 || status === 408 || status === 429 ? 75 : 1;
}

try {
  browser = await step('launch browser', () =>
    chromium.launch({ ...config.browser.launchOptions, timeout: 30000 })
      .catch(error => fail(`browser launch failed: ${error.message}`, 75)));

  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await step(`${name} new page`, () =>
      browser.newPage({ viewport: { width, height } })
        .catch(error => fail(`${name} page failed: ${error.message}`, 75)));
    page.setDefaultTimeout(30000);
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    try {
      let response;
      try {
        response = await step(`${name} navigate`, () =>
          page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }));
      } catch (error) {
        fail(`navigation failed: ${error.message}`, transient(error) ? 75 : 1);
      }
      if (!response) fail(`navigation returned no response for ${url}`, 75);
      if (!response.ok()) fail(`HTTP ${response.status()} loading ${url}`, statusExit(response.status()));

      await step(`${name} wait for load`, () =>
        page.waitForLoadState('load', { timeout: 45000 })
          .catch(error => fail(`document load failed: ${error.message}`, 75)));
      await step(`${name} wait for fonts`, () =>
        page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 15000 })
          .catch(error => fail(`fonts did not load: ${error.message}`, 75)));
      await step(`${name} wait for render surface`, () =>
        page.locator('#render-host canvas').waitFor({ state: 'visible', timeout: 20000 })
          .catch(error => fail(`render surface missing: ${error.message}`, 1)));
      await step(`${name} wait for loading screen`, () =>
        page.waitForFunction(() => {
          const overlay = document.querySelector('#loading-screen');
          if (!overlay) return true;
          return overlay.classList.contains('hidden') ||
            getComputedStyle(overlay).opacity === '0';
        }, null, { timeout: 20000 })
          .catch(error => fail(`loading screen did not clear: ${error.message}`, 1)));

      // Enter gameplay when the page provides the game's start control.
      const startButton = page.locator('#start-btn');
      if (await startButton.count() && await startButton.first().isVisible()) {
        await step(`${name} start game`, async () => {
          await startButton.first().click({ timeout: 10000, noWaitAfter: true });
          await page.waitForFunction(() => {
            const hud = document.querySelector('#hud');
            return hud && !hud.classList.contains('hidden');
          }, null, { timeout: 15000 });
        }).catch(error => fail(`game did not start: ${error.message}`, 1));
      }

      await step(`${name} settle`, () => page.waitForTimeout(1200));
      const canvas = await step(`${name} inspect canvas`, () => page.evaluate(() => {
        const element = document.querySelector('#render-host canvas');
        if (!element) return { ok: false, reason: 'no canvas' };
        const gl = element.getContext('webgl2') || element.getContext('webgl');
        return {
          ok: element.width > 0 && element.height > 0 && !!gl,
          reason: gl ? `${element.width}x${element.height}` : 'no WebGL context',
        };
      }));
      if (!canvas.ok) fail(`render check failed: ${canvas.reason}`, 1);
      if (pageErrors.length) {
        fail(`page errors: ${pageErrors.slice(0, 3).join(' | ')}`, 1);
      }

      const path = join(output, `final-${name}.png`);
      await step(`${name} screenshot`, () =>
        page.screenshot({ path, timeout: 30000 })
          .catch(error => fail(`screenshot failed: ${error.message}`, transient(error) ? 75 : 1)));
      const bytes = readFileSync(path);
      if (bytes.length < 24 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
        fail(`invalid PNG: ${path}`, 1);
      }
      console.log(`[capture] ${path} (${bytes.length} bytes, ${width}x${height})`);
    } finally {
      await step(`${name} close page`, () => page.close().catch(() => {}));
    }
  }
} catch (error) {
  exitCode = error.exitCode || 1;
  console.error(`[capture] ${error.message || error}`);
} finally {
  if (browser) {
    const from = performance.now();
    await browser.close().catch(() => { exitCode ||= 75; });
    timing('close browser', from);
  }
  console.log(`[timing] capture: total: ${Math.round(performance.now() - started)} ms`);
  process.exitCode = exitCode;
}
NODE
status=$?
exit "$status"
