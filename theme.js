/* Dino Island theme: a full-screen scene behind each tab. Injected into the tab frames; touches no saved data. */
(function(){
const T={"workouts":{"scene":"surf","shift":180,"fillc":"#0b4f58","bg":"#062f45","bg2":"#0b4560","bg3":"#11607e","mut":"#b4d6de","img":"bg/surf.jpg","top":"70vh","pos":"58% top","nav":"rgba(6,47,69,0.9)","c2":"rgba(11,69,96,0.62)","c3":"rgba(17,96,126,0.7)","sheet":"rgba(6,47,69,0.38)"},"dinners":{"scene":"forest","shift":340,"fillc":"#2e4a28","bg":"#0d261b","bg2":"#173b2a","bg3":"#21533a","mut":"#b8d6c0","img":"bg/hike.jpg","top":"60vh","pos":"38% top","nav":"rgba(13,38,27,0.9)","c2":"rgba(23,59,42,0.62)","c3":"rgba(33,83,58,0.7)","sheet":"rgba(13,38,27,0.38)"},"snacks":{"scene":"scuba","shift":250,"fillc":"#2c3b35","bg":"#0a2a2a","bg2":"#113c3a","bg3":"#18524e","mut":"#b5d6cf","img":"bg/dive.jpg","top":"62vh","pos":"58% top","nav":"rgba(10,42,42,0.9)","c2":"rgba(17,60,58,0.62)","c3":"rgba(24,82,78,0.7)","sheet":"rgba(10,42,42,0.38)"}};
function css(t){return ':root{--bg:'+t.bg+';--bg2:'+t.c2+';--bg3:'+t.c3+';--mut:'+t.mut+'}'+
 'html{background:'+t.bg+'}body{background:transparent!important;text-shadow:0 1px 3px rgba(0,0,0,.75)}'+
 '#app{margin-top:max(45vh,calc(100vh - 66px - env(safe-area-inset-bottom) - 130px));min-height:60vh;background:'+t.sheet+';border-radius:26px 26px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.35)}'+
 'body::before{content:"";position:fixed;inset:0;z-index:-1;background:'+t.bg+' url("'+t.img+'") '+t.pos+'/cover no-repeat;pointer-events:none}'+
 'nav.tabs{background:'+t.nav+'!important}'}
function inject(id){const f=document.getElementById(id);if(!f)return;const go=()=>{try{const d=f.contentDocument;if(!d||!d.head||d.getElementById('sfTheme'))return;
  const s=d.createElement('style');s.id='sfTheme';s.textContent=css(T[id]);d.head.appendChild(s)}catch(e){}};
 f.addEventListener('load',go);go()}
Object.keys(T).forEach(inject);
const tc=document.querySelector('meta[name=theme-color]');
function shell(){const b=document.querySelector('.sw [aria-pressed=true]');const t=b&&T[b.dataset.app];if(!t)return;
 const r=document.documentElement.style;r.setProperty('--bg',t.bg);r.setProperty('--bg2',t.bg2);r.setProperty('--mut',t.mut);if(tc)tc.content=t.bg}
new MutationObserver(shell).observe(document.querySelector('.sw'),{subtree:true,attributes:true,attributeFilter:['aria-pressed']});shell();
})();
