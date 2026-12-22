(function(){
  var KEY="dg-lang";
  function get(){try{var s=localStorage.getItem(KEY);if(s==="ko"||s==="en")return s;}catch(e){}
    return (navigator.language||"").toLowerCase().indexOf("ko")===0?"ko":"en";}
  function apply(l){document.documentElement.setAttribute("data-lang",l);document.documentElement.setAttribute("lang",l);
    var b=document.getElementById("langToggle");if(b){b.textContent=l==="ko"?"EN":"한국어";b.setAttribute("aria-label",l==="ko"?"Switch to English":"한국어로 전환");}}
  apply(get());
  document.addEventListener("DOMContentLoaded",function(){apply(get());
    var b=document.getElementById("langToggle");
    if(b)b.addEventListener("click",function(){var n=document.documentElement.getAttribute("data-lang")==="ko"?"en":"ko";try{localStorage.setItem(KEY,n);}catch(e){}apply(n);});});
})();