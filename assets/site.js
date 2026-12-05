/* Shared behaviour for every TUFIDC page: cursor, header, nav, text size,
   scroll reveal, count-up. Page-specific code stays inline. */

(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var fine=window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* dot-in-ring cursor: dot tracks exactly, ring trails */
  var cur=null;
  if(fine && !reduce){
    cur=$("#cur");
    var dot=$(".cur__dot",cur),ring=$(".cur__ring",cur);
    var mx=-100,my=-100,rx=-100,ry=-100,raf=null;
    document.body.classList.add("cur-on");
    document.addEventListener("mousemove",function(e){
      mx=e.clientX;my=e.clientY;
      dot.style.transform="translate("+mx+"px,"+my+"px) translate(-50%,-50%)";
      if(!raf)raf=requestAnimationFrame(loop);
    },{passive:true});
    function loop(){
      rx+=(mx-rx)*.18;ry+=(my-ry)*.18;
      ring.style.transform="translate("+rx+"px,"+ry+"px) translate(-50%,-50%)";
      if(Math.abs(mx-rx)>.4||Math.abs(my-ry)>.4){raf=requestAnimationFrame(loop)}else{raf=null}
    }
    var HOT='a,button,[role="tab"],.gal__i,.acc__spine,input,select,textarea,summary';
    document.addEventListener("mouseover",function(e){
      if(e.target.closest&&e.target.closest(HOT))cur.classList.add("is-hot");
    },{passive:true});
    document.addEventListener("mouseout",function(e){
      if(e.target.closest&&e.target.closest(HOT))cur.classList.remove("is-hot");
    },{passive:true});
    document.addEventListener("mousedown",function(){cur.classList.add("is-down")},{passive:true});
    document.addEventListener("mouseup",function(){cur.classList.remove("is-down")},{passive:true});
    document.addEventListener("mouseleave",function(){cur.style.opacity="0"},{passive:true});
    document.addEventListener("mouseenter",function(){cur.style.opacity=""},{passive:true});
  }

  /* header + scroll progress + back-to-top */
  var hdr=$("#hdr"),prog=$("#prog"),topBtn=$("#top-btn");
  function onScroll(){
    var y=window.scrollY;
    hdr.classList.toggle("is-stuck",y>8);
    topBtn.classList.toggle("is-on",y>700);
    var max=document.documentElement.scrollHeight-window.innerHeight;
    prog.style.width=(max>0?(y/max)*100:0)+"%";
  }
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
  topBtn.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})});

  /* mobile nav */
  var burger=$("#burger"),nav=$("#nav");
  burger.addEventListener("click",function(){
    var open=nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded",String(open));
  });
  $$("#nav a").forEach(function(a){a.addEventListener("click",function(){
    nav.classList.remove("is-open");burger.setAttribute("aria-expanded","false");
  })});
  var dropBtn=$(".drop>button");
  dropBtn.addEventListener("click",function(){
    var m=$(".drop__menu"),open=m.classList.toggle("is-open");
    dropBtn.setAttribute("aria-expanded",String(open));
  });

  /* text size */
  $$(".util__size button").forEach(function(b){
    b.addEventListener("click",function(){
      $$(".util__size button").forEach(function(x){x.classList.remove("is-on")});
      b.classList.add("is-on");
      document.documentElement.style.setProperty("--fs",b.dataset.fs);
    });
  });

  /* scroll reveal */
  var rvs=$$(".rv,.rv-l,.rv-s");
  if("IntersectionObserver" in window && !reduce){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}});
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    rvs.forEach(function(el){io.observe(el)});
  }else{rvs.forEach(function(el){el.classList.add("in")})}

  /* count up */
  function countUp(el){
    var to=parseFloat(el.dataset.to),dec=parseInt(el.dataset.dec||"0",10),t0=null,dur=1600;
    var fmt=function(v){return v.toLocaleString("en-IN",{minimumFractionDigits:dec,maximumFractionDigits:dec})};
    if(reduce){el.textContent=fmt(to);return}
    function step(ts){
      if(!t0)t0=ts;
      var k=Math.min((ts-t0)/dur,1),e=1-Math.pow(1-k,3);
      el.textContent=fmt(to*e);
      if(k<1)requestAnimationFrame(step);else el.textContent=fmt(to);
    }
    requestAnimationFrame(step);
  }
  var counts=$$(".count");
  if("IntersectionObserver" in window){
    var cio=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target)}});
    },{threshold:.4});
    counts.forEach(function(el){cio.observe(el)});
  }else{counts.forEach(countUp)}

  /* nav active state */
  var links=$$('.nav > a[href^="#"]');
  var secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))}).filter(Boolean);
  if("IntersectionObserver" in window){
    secs.forEach(function(s){
      new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting)return;
          links.forEach(function(a){a.classList.toggle("is-active",a.getAttribute("href")==="#"+e.target.id)});
        });
      },{rootMargin:"-45% 0px -50% 0px"}).observe(s);
    });
  }

  /* expose helpers for page scripts */
  window.TU={$:$,$$:$$,reduce:reduce,fine:fine};
})();
