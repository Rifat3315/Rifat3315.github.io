// Portfolio of Md. Rifat Hossain

document.getElementById('year').textContent = new Date().getFullYear();

var progressBar = document.getElementById('scrollProgress');
function onScroll(){
  var h = document.documentElement;
  var max = h.scrollHeight - h.clientHeight;
  progressBar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
}
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

if('IntersectionObserver' in window){
  var revealObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){ entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
    });
  }, { threshold:0.08, rootMargin:'0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function(el){ revealObserver.observe(el); });
}else{
  document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
}

var navAnchors = document.querySelectorAll('.navpill a[data-link]');
if('IntersectionObserver' in window && navAnchors.length){
  var spySections = Array.prototype.slice.call(navAnchors).map(function(a){ return document.getElementById(a.dataset.link); }).filter(Boolean);
  var spyObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        navAnchors.forEach(function(a){ a.classList.toggle('active', a.dataset.link === entry.target.id); });
      }
    });
  }, { rootMargin:'-40% 0px -50% 0px' });
  spySections.forEach(function(s){ spyObserver.observe(s); });
}

function copyVal(id, btn){
  var text = document.getElementById(id).textContent;
  var done = function(){
    var original = btn.textContent;
    btn.textContent = 'Copied';
    btn.dataset.copied = 'true';
    setTimeout(function(){ btn.textContent = original; btn.dataset.copied = 'false'; }, 1400);
  };
  try{
    navigator.clipboard.writeText(text).then(done).catch(function(){ fallbackCopy(text, done); });
  }catch(e){ fallbackCopy(text, done); }
}
function fallbackCopy(text, done){
  try{
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.focus(); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    done();
  }catch(e){}
}
