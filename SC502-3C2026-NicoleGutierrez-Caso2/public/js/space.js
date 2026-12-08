// Fondo estelar interactivo. No interviene en los datos ni en la API.
(() => {
 const canvas=document.getElementById('starfield'); if(!canvas)return;
 const ctx=canvas.getContext('2d'); if(!ctx)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let stars=[],w=0,h=0,mouseX=0,mouseY=0,raf=0;
 function resize(){const dpr=Math.min(window.devicePixelRatio||1,2);w=window.innerWidth;h=window.innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(220,Math.max(55,Math.floor(w*h/6500)));stars=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:.35+Math.random()*1.2,a:.2+Math.random()*.65,p:Math.random()*6.28}));draw(0)}
 function draw(t){ctx.clearRect(0,0,w,h);for(const s of stars){const a=s.a*(.83+.17*Math.sin(t*.0007+s.p));ctx.beginPath();ctx.fillStyle=`rgba(172,222,255,${a})`;ctx.arc(s.x+mouseX*s.r*.012,s.y+mouseY*s.r*.012,s.r,0,Math.PI*2);ctx.fill()}}
 function frame(t){draw(t);raf=requestAnimationFrame(frame)}
 window.addEventListener('resize',resize,{passive:true});window.addEventListener('pointermove',e=>{mouseX=(e.clientX-w/2)/w*24;mouseY=(e.clientY-h/2)/h*24},{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!reduced)raf=requestAnimationFrame(frame)});resize();if(!reduced)raf=requestAnimationFrame(frame);
})();
