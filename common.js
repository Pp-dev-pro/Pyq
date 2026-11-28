(()=>{
  const r=document.documentElement;
  const th=document.getElementById("th");
  if(th)th.onclick=()=>{r.dataset.theme=r.dataset.theme==="light"?"dark":"light"};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll(".rv").forEach(el=>io.observe(el));
  document.querySelectorAll("[data-n]").forEach(el=>{
    new IntersectionObserver((es,o)=>{
      if(!es[0].isIntersecting)return;o.disconnect();
      const t=+el.dataset.n;let s=null;
      const f=ts=>{s=s??ts;const p=Math.min((ts-s)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)))+(el.dataset.s||"");if(p<1)requestAnimationFrame(f)};
      requestAnimationFrame(f);
    }).observe(el);
  });
  document.querySelectorAll(".tilt").forEach(c=>{
    c.onmousemove=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.setProperty("--ry",x*10+"deg");c.style.setProperty("--rx",-y*10+"deg")};
    c.onmouseleave=()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")};
  });
})();
