(function(){
  var calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".chips").forEach(function(c){
    var screen=c.closest(".wrap").querySelector(".screen"),b=[].slice.call(c.children);
    b.forEach(function(x,i){x.onclick=function(){screen.dataset.l=i;b.forEach(function(y){y.setAttribute("aria-pressed",y===x)});run()}});
  });
  document.querySelectorAll(".cmp input").forEach(function(r){r.oninput=function(){r.parentNode.style.setProperty("--x",r.value+"%")}});
  // Only the videos on screen play, and none for people who asked for less motion.
  if(calm)document.querySelectorAll(".clip video").forEach(function(v){v.controls=true});
  var seen=new Set();
  function run(){document.querySelectorAll("video").forEach(function(v){
    if(!calm&&seen.has(v)&&v.offsetParent){var p=v.play();if(p)p.catch(function(){})}else if(!v.controls)v.pause()})}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target)});run()});
  document.querySelectorAll("video").forEach(function(v){io.observe(v)});
  document.addEventListener("click",function(e){document.querySelectorAll(".menu[open]").forEach(function(m){if(!m.contains(e.target)||e.target.closest(".menu a"))m.open=false})});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")document.querySelectorAll(".menu[open]").forEach(function(m){m.open=false;m.firstElementChild.focus()})});
  // The preview holds every page in one file and shows the one named after the #.
  var pages=document.querySelectorAll("[data-page]");
  if(pages.length){var show=function(first){
    var h=location.hash.slice(1),hit=h&&document.getElementById(h);
    if(!hit||!hit.hasAttribute("data-page")){hit=pages[0]}
    pages.forEach(function(p){p.hidden=p!==hit});document.documentElement.lang=hit.dataset.lang;document.title=hit.dataset.title;
    scrollTo(0,0);run()};
    addEventListener("hashchange",function(){show()});show(true)}
})();
