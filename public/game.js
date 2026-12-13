(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const shop = document.getElementById('shop');
  const toast = document.getElementById('toast');
  let W=0,H=0,dpr=1,score=0,last=0;
  const fruits=[];
  const types=[
    {name:'Cherry',r:12,c:'#e84e55'},
    {name:'Orange',r:17,c:'#f59a42'},
    {name:'Lemon',r:21,c:'#f6d34d'},
    {name:'Apple',r:27,c:'#ef6a60'},
    {name:'Peach',r:33,c:'#f5b278'},
    {name:'Melon',r:42,c:'#75bd67'}
  ];
  let selected=3, dragging=null;

  function resize(){ dpr=Math.min(devicePixelRatio||1,2); W=innerWidth; H=innerHeight; canvas.width=W*dpr; canvas.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  addEventListener('resize',resize); resize();

  const el=document.getElementById('fruits');
  types.slice(0,5).forEach((t,i)=>{ const b=document.createElement('button'); b.className='fruit'+(i===selected?' selected':''); b.title=t.name; b.innerHTML=`<i style="background:${t.c}"></i>`; b.onclick=()=>{selected=i;document.querySelectorAll('.fruit').forEach((x,n)=>x.classList.toggle('selected',n===i));shop.classList.add('closed')};el.appendChild(b); });
  document.getElementById('shopToggle').onclick=()=>shop.classList.toggle('closed');
  document.getElementById('close').onclick=()=>shop.classList.add('closed');
  document.getElementById('reset').onclick=()=>{fruits.length=0;score=0;scoreEl.textContent='0';notify('Sandbox cleared')};

  function notify(s){toast.textContent=s;toast.classList.add('show');clearTimeout(notify.t);notify.t=setTimeout(()=>toast.classList.remove('show'),900)}
  function spawn(x,y,idx=selected,vx=0,vy=0){const t=types[idx];fruits.push({x,y,vx,vy,r:t.r,c:t.c,idx,rot:Math.random()*6.28,vr:(Math.random()-.5)*.04})}
  function pos(e){const p=e.touches?e.touches[0]:e;return{x:p.clientX,y:p.clientY}}
  canvas.addEventListener('pointerdown',e=>{const p=pos(e);dragging=fruits.find(f=>Math.hypot(f.x-p.x,f.y-p.y)<f.r+8)});
  addEventListener('pointermove',e=>{if(dragging){const p=pos(e);dragging.x=p.x;dragging.y=p.y;dragging.vx=0;dragging.vy=0}});
  addEventListener('pointerup',e=>{if(dragging){dragging.vx=(Math.random()-.5)*1.5;dragging.vy=.4;dragging=null;return}const p=pos(e);if(p.y>H-72||p.x<100&&p.y>H-65)return;spawn(p.x,Math.min(p.y,110),selected,0,1);score+=10*(selected+1);scoreEl.textContent=score});

  function integrate(){const floor=H-28;for(const f of fruits){f.vy+=.34;f.x+=f.vx;f.y+=f.vy;f.rot+=f.vr;if(f.x-f.r<18){f.x=f.r+18;f.vx=Math.abs(f.vx)*.72;f.vr*=-.8}if(f.x+f.r>W-18){f.x=W-f.r-18;f.vx=-Math.abs(f.vx)*.72;f.vr*=-.8}if(f.y+f.r>floor){f.y=floor-f.r;f.vy=-Math.abs(f.vy)*.42;f.vx*=.988;f.vr*=.985;if(Math.abs(f.vy)<.7)f.vy=0}}for(let i=0;i<fruits.length;i++)for(let j=i+1;j<fruits.length;j++){const a=fruits[i],b=fruits[j];let dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy)||1,min=a.r+b.r;if(dist<min){const nx=dx/dist,ny=dy/dist,over=(min-dist)/2;a.x-=nx*over;a.y-=ny*over;b.x+=nx*over;b.y+=ny*over;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){const impulse=.45*rv;a.vx+=impulse*nx;a.vy+=impulse*ny;b.vx-=impulse*nx;b.vy-=impulse*ny}}}}

  function drawFruit(f){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);ctx.shadowColor='rgba(61,43,34,.18)';ctx.shadowBlur=9;ctx.shadowOffsetY=5;ctx.beginPath();ctx.arc(0,0,f.r,0,Math.PI*2);ctx.fillStyle=f.c;ctx.fill();ctx.shadowColor='transparent';ctx.beginPath();ctx.arc(-f.r*.28,-f.r*.35,f.r*.16,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.38)';ctx.fill();if(f.idx===5){ctx.strokeStyle='#3f7d4d';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-f.r*.55,0);ctx.bezierCurveTo(-f.r*.2,-f.r*.12,f.r*.2,f.r*.12,f.r*.55,0);ctx.stroke()}ctx.restore()}
  function draw(){ctx.clearRect(0,0,W,H);ctx.fillStyle='#82c66a';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(255,255,255,.07)';for(let y=-40;y<H;y+=68)for(let x=(y/68%2)*34;x<W;x+=68){ctx.beginPath();ctx.arc(x,y,17,0,Math.PI*2);ctx.fill()}ctx.fillStyle='#69af58';ctx.fillRect(0,H-30,W,30);ctx.fillStyle='#f1c879';ctx.fillRect(18,H-30,W-36,8);ctx.fillStyle='rgba(255,248,220,.35)';ctx.fillRect(18,H-22,W-36,2);fruits.forEach(drawFruit)}
  function loop(now){const dt=Math.min((now-last)/16.67,2)||1;last=now;for(let k=0;k<dt;k++)integrate();draw();requestAnimationFrame(loop)}
  requestAnimationFrame(loop);
  // A few fruits in the playground make the sandbox feel alive immediately.
  setTimeout(()=>{spawn(W*.28,150,2);spawn(W*.38,120,3);spawn(W*.48,180,5);spawn(W*.58,140,1)},350);
})();
