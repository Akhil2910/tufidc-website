/* Shared behaviour for every TUFIDC page: cursor, header, nav,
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
  var hdr=$("#mast"),prog=$("#prog"),topBtn=$("#top-btn");
  function onScroll(){
    var y=window.scrollY;
    /* hysteresis so the logo band does not flicker while it shrinks */
    if(y>90)hdr.classList.add("is-stuck");else if(y<20)hdr.classList.remove("is-stuck");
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
  $$(".drop").forEach(function(d){
    var btn=d.querySelector("button"),m=d.querySelector(".drop__menu");
    btn.addEventListener("click",function(){
      var open=m.classList.toggle("is-open");
      btn.setAttribute("aria-expanded",String(open));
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

  /* gallery tiles: on hover/focus a tile grows to `max` (1.75x) of its size, capped so it fits the grid
     and the viewport, with an origin that keeps the enlarged tile inside the grid and on screen.
     Used by the home gallery preview and the gallery page so both zoom the same way. */
  var zoomTiles=function(grid,tiles,zoomEl,max){
    max=max||1.75;
    var fit=function(t){
      var z=zoomEl(t),g=grid.getBoundingClientRect(),
          w=t.offsetWidth,h=t.offsetHeight,vh=window.innerHeight,
          L=t.offsetLeft-grid.offsetLeft,T=g.top+t.offsetTop-grid.offsetTop,
          s=Math.max(1,Math.min(max,g.width/w,(vh-16)/h));
      var org=function(pos,size,room){
        if(s===1)return size/2;
        var lo=size-(room-pos-size)/(s-1),hi=pos/(s-1);
        return Math.max(0,Math.min(size,Math.max(lo,Math.min(hi,size/2))));
      };
      z.style.setProperty("--gz",s);
      z.style.setProperty("--gox",org(L,w,g.width)+"px");
      z.style.setProperty("--goy",org(T-8,h,vh-16)+"px");
    };
    [].forEach.call(tiles,function(t){
      t.addEventListener("mouseenter",function(){fit(t)});
      t.addEventListener("focusin",function(){fit(t)});
    });
  };

  /* expose helpers for page scripts */
  /* text size: A / A+ / A++ in the menu band; remembered across pages */
  var root=document.documentElement,fsb=$$(".fsz button");
  var fsSet=function(n,save){
    if(n==="0")root.removeAttribute("data-fs");else root.setAttribute("data-fs",n);
    fsb.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-fs")===n?"true":"false")});
    if(save){try{localStorage.setItem("tu-fs",n)}catch(e){}}
  };
  fsSet(root.getAttribute("data-fs")||"0",false);
  fsb.forEach(function(b){b.addEventListener("click",function(){fsSet(b.getAttribute("data-fs"),true)})});

  window.TU={$:$,$$:$$,reduce:reduce,fine:fine,zoomTiles:zoomTiles};
})();
