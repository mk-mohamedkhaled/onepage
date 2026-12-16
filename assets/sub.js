/* الصفحات الفرعية (الأسعار، الخصوصية، الشروط، تواصل معنا): نفس سلوك الصفحة الرئيسية من غير بريلودر */
(function(){
  var D=document, W=window, R=D.documentElement, RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var $=function(s,c){return (c||D).querySelector(s)}, $$=function(s,c){return [].slice.call((c||D).querySelectorAll(s))};

  /* الهيدر: بيتقفل لونه بعد أول سكرول + شريط التقدم */
  var hdr=$('#hdr'), burger=$('#burger'), tk=false;
  function onScroll(){tk=false; var y=W.scrollY||0, mx=R.scrollHeight-W.innerHeight; hdr.classList.toggle('stuck',y>40); hdr.style.setProperty('--sp',mx>0?(y/mx).toFixed(4):0)}
  W.addEventListener('scroll',function(){if(!tk){tk=true; requestAnimationFrame(onScroll)}},{passive:true}); onScroll();
  // اللينك بتاع الصفحة الحالية متعلّم في المنيو
  var pg=D.body.dataset.page; $$('#nav a[data-p]').forEach(function(a){a.classList.toggle('on',a.dataset.p===pg)});
  function menu(o){R.classList.toggle('mopen',o); burger.setAttribute('aria-expanded',o?'true':'false'); D.body.style.overflow=o?'hidden':''}
  burger.addEventListener('click',function(){menu(!R.classList.contains('mopen'))});
  $$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
  D.addEventListener('keydown',function(e){if(e.key==='Escape') menu(false)});

  /* ظهور العناصر مع السكرول */
  if('IntersectionObserver' in W&&!RM){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in'); io.unobserve(e.target)}})},{rootMargin:'0px 0px -3% 0px',threshold:.01});
    $$('[data-r]').forEach(function(e){io.observe(e)});
  } else $$('[data-r]').forEach(function(e){e.classList.add('in')});

  /* ---------- الأسعار: شهري / سنوي (الرقم بيعد لحد السعر الجديد) ---------- */
  function numTo(el,b){var a=+el.textContent||b; if(RM||a===b){el.textContent=b;return} var t0=performance.now(),d=700;
    (function f(t){var k=Math.min(1,(t-t0)/d), e=1-Math.pow(1-k,3); el.textContent=Math.round(a+(b-a)*e); if(k<1) requestAnimationFrame(f)})(t0)}
  function setBill(on){
    $$('[data-plans],.cmp,.bill').forEach(function(w){w.dataset.on=on});
    $$('[data-bill]').forEach(function(x){var a=x.dataset.bill===on; x.classList.toggle('on',a); x.setAttribute('aria-pressed',a)});
    $$('.plan .num').forEach(function(n){numTo(n,+n.dataset[on])});
  }
  $$('[data-bill]').forEach(function(b){b.addEventListener('click',function(){setBill(b.dataset.bill)})});

  /* الأسئلة: واحد مفتوح في المرة */
  $$('.fq-list').forEach(function(l){
    $$('.qa',l).forEach(function(q,i){
      var b=$('button',q);
      b.addEventListener('click',function(){var o=!q.classList.contains('open'); $$('.qa.open',l).forEach(function(x){x.classList.remove('open'); $('button',x).setAttribute('aria-expanded','false')}); q.classList.toggle('open',o); b.setAttribute('aria-expanded',o)});
      if(i===0){q.classList.add('open'); b.setAttribute('aria-expanded','true')}
    });
  });

  /* فهرس الصفحات القانونية: القسم الظاهر متعلّم */
  var toc=$$('.lg-toc a');
  if(toc.length&&'IntersectionObserver' in W){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting) toc.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-30% 0px -60% 0px'});
    $$('.lg-c').forEach(function(c){so.observe(c)});
  }

  /* فورم التواصل: تحقق في المتصفح بس (لسه مش مربوط بسيرفر) */
  var f=$('#ctForm');
  if(f){
    var rules={name:function(v){return v.trim().length>=2}, email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())}, phone:function(v){v=v.replace(/[\s-]/g,''); return !v||/^(\+?966|0)?5\d{8}$/.test(v)}, type:function(v){return !!v}, msg:function(v){return v.trim().length>=10}};
    function check(el){var ok=rules[el.name](el.value); el.closest('.fld').classList.toggle('bad',!ok); el.setAttribute('aria-invalid',!ok); return ok}
    $$('input,select,textarea',f).forEach(function(el){el.addEventListener('blur',function(){if(el.value) check(el)}); el.addEventListener('input',function(){if(el.closest('.fld').classList.contains('bad')) check(el)})});
    f.addEventListener('submit',function(e){
      e.preventDefault(); var first=null;
      $$('input,select,textarea',f).forEach(function(el){if(!check(el)&&!first) first=el});
      if(first){first.focus(); return}
      var ok=$('.ct-ok',f); ok.hidden=false; f.classList.add('sent'); f.reset();
    });
  }

  /* سكرول ناعم على الكمبيوتر */
  W.addEventListener('load',function(){
    if(RM||!W.Lenis||!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var lenis=new Lenis({duration:1.15,smoothWheel:true}); R.classList.add('lenis');
    (function raf(t){lenis.raf(t); requestAnimationFrame(raf)})(performance.now());
    $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=D.getElementById(a.getAttribute('href').slice(1)); if(t){e.preventDefault(); lenis.scrollTo(t,{offset:-90})}})});
  });
  // لينك تغيير اللغة بيروح لنفس القسم في الصفحة التانية
  [].forEach.call(document.querySelectorAll('[data-lng]'),function(a){a.addEventListener('click',function(){a.setAttribute('href',a.getAttribute('href').split('#')[0]+location.hash)})});
})();
