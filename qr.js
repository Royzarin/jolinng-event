/* Bloc « Faire un don » avec QR code, déplaçable à la souris (position mémorisée par page).
   Survol : poignées pour agrandir / réduire, ⟲ pour remettre en place, ✕ pour masquer (Alt+Q pour réafficher). */
(function(){
  const base=(document.currentScript&&document.currentScript.src)||location.href;
  const SVG=new URL('qr-don.svg',base).href;
  const ML=window.JLQR_POS==='midleft',KEY='jlQr:'+location.pathname+(ML?':v':'');
  let st={x:null,y:null,s:1,hide:false};try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
  const css=document.createElement('style');css.textContent=`
  .jlqr{position:fixed;z-index:30;display:flex;align-items:center;gap:10px;background:#fffbe9;border:3px solid #111;border-radius:16px 12px 18px 12px;box-shadow:4px 4px 0 #111;padding:8px 12px 8px 8px;cursor:grab;user-select:none;touch-action:none;transform-origin:top left;font-family:"Gochi Hand","Comic Sans MS",cursive;color:#111}
  .jlqr.drag{cursor:grabbing}
  .jlqr img{width:96px;height:96px;display:block;border:2.5px solid #111;border-radius:8px;background:#fff;pointer-events:none}
  .jlqr .t1{font-family:"Caveat Brush",cursive;font-size:30px;line-height:.95;color:#ff4d8d;-webkit-text-stroke:1px #111}
  .jlqr .t2{font-family:"Caveat Brush",cursive;font-size:24px;line-height:1}
  .jlqr .t3{font-size:14px}
  .jlqr .ctl{position:absolute;top:-14px;right:-10px;display:none;gap:4px}
  .jlqr:hover .ctl{display:flex}
  .jlqr .ctl b{width:24px;height:24px;border:2px solid #111;border-radius:7px;background:#ffdf00;display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;font-weight:400}`;
  document.head.appendChild(css);
  const el=document.createElement('div');el.className='jlqr';el.title='Glisse-moi où tu veux';
  el.innerHTML=`<img src="${SVG}" alt="QR code pour faire un don"><div><div class="t1">FAIRE UN DON</div><div class="t2">Scanne-moi !</div><div class="t3">la cagnotte de Jo_Linng</div></div>
  <span class="ctl"><b data-a="m" title="Plus petit">−</b><b data-a="p" title="Plus grand">+</b><b data-a="r" title="Remettre à sa place">⟲</b><b data-a="h" title="Masquer (Alt+Q pour réafficher)">✕</b></span>`;
  const place=()=>{
    el.style.display=st.hide?'none':'flex';el.style.transform=`scale(${st.s})`;
    const w=el.offsetWidth*st.s,h=el.offsetHeight*st.s;
    let x=st.x==null?(ML?16:innerWidth-w-16):st.x,y=st.y==null?(ML?(innerHeight-h)/2:innerHeight-h-16):st.y;
    x=Math.max(0,Math.min(innerWidth-w,x));y=Math.max(0,Math.min(innerHeight-h,y));
    el.style.left=x+'px';el.style.top=y+'px';
  };
  const add=()=>{document.body.appendChild(el);place();setTimeout(place,300)};
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',add):add();
  addEventListener('resize',place);
  el.querySelector('.ctl').addEventListener('pointerdown',e=>{
    e.stopPropagation();const a=e.target.dataset.a;if(!a)return;
    if(a==='m')st.s=Math.max(.5,+(st.s-.1).toFixed(2));
    if(a==='p')st.s=Math.min(2.5,+(st.s+.1).toFixed(2));
    if(a==='r'){st.x=st.y=null;st.s=1}
    if(a==='h')st.hide=true;
    save();place();
  });
  let d=null;
  el.addEventListener('pointerdown',e=>{if(e.button)return;const r=el.getBoundingClientRect();d={dx:e.clientX-r.left,dy:e.clientY-r.top};el.setPointerCapture(e.pointerId);el.classList.add('drag');e.preventDefault();e.stopPropagation()});
  el.addEventListener('pointermove',e=>{if(!d)return;st.x=e.clientX-d.dx;st.y=e.clientY-d.dy;place()});
  const end=()=>{if(!d)return;d=null;el.classList.remove('drag');save()};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
  addEventListener('keydown',e=>{if(e.altKey&&(e.code==='KeyQ')){st.hide=!st.hide;save();place();e.preventDefault()}});
  window.JLQR={hide(){el.style.display='none'},show:place};
})();
