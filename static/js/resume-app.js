/* ============================================================
   刘俊 · 简历  —  双语切换 + 滚动动效
   ZH 为 DOM 默认文本，EN 存于 data-en；切换时互换
   ============================================================ */
(function () {
  'use strict';

  /* ---------- i18n ---------- */
  var nodes = document.querySelectorAll('[data-en]');
  // cache original ZH content
  nodes.forEach(function (el) { el.setAttribute('data-zh', el.innerHTML); });

  function setLang(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    nodes.forEach(function (el) {
      el.innerHTML = en ? el.getAttribute('data-en') : el.getAttribute('data-zh');
    });
    document.querySelectorAll('#langToggle button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem('lj_lang', lang); } catch (e) {}
  }

  document.querySelectorAll('#langToggle button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  var saved = 'zh';
  try { saved = localStorage.getItem('lj_lang') || 'zh'; } catch (e) {}
  setLang(saved);

  /* ---------- reveal on scroll ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('.fill').forEach(function (f) { f.style.width = f.getAttribute('data-pct') + '%'; });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        // animate skill bars within
        e.target.querySelectorAll('.fill').forEach(function (f) {
          f.style.width = f.getAttribute('data-pct') + '%';
        });
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  /* ---------- scroll progress ---------- */
  var prog=document.getElementById('progress');
  if(prog){
    var onScroll=function(){
      var h=document.documentElement;
      var max=h.scrollHeight-h.clientHeight;
      prog.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
    };
    addEventListener('scroll',onScroll,{passive:true}); onScroll();
  }

  /* ---------- count-up stats ---------- */
  var counters=document.querySelectorAll('.count');
  if(counters.length){
    if(reduce){
      counters.forEach(function(c){c.textContent=c.getAttribute('data-to');});
    }else{
      var cio=new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(!en.isIntersecting)return;
          var el=en.target, to=+el.getAttribute('data-to'), t0=null;
          cio.unobserve(el);
          (function step(ts){
            if(!t0)t0=ts;
            var p=Math.min((ts-t0)/1100,1);
            el.textContent=Math.round(to*(1-Math.pow(1-p,3)));
            if(p<1)requestAnimationFrame(step);
          })(performance.now());
        });
      },{threshold:.4});
      counters.forEach(function(c){cio.observe(c);});
    }
  }

  /* ---------- demo hover previews: lazy-load iframes ---------- */
  document.querySelectorAll('.demo-wrap').forEach(function(w){
    var load=function(){
      var f=w.querySelector('iframe[data-src]');
      if(f){ f.src=f.getAttribute('data-src'); f.removeAttribute('data-src'); }
    };
    w.addEventListener('mouseenter',load,{once:false});
    w.addEventListener('focusin',load);
  });

  /* ---------- active nav link ---------- */
  var sections = document.querySelectorAll('section[id], header[id]');
  var navlinks = {};
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    navlinks[a.getAttribute('href').slice(1)] = a;
  });
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var a = navlinks[e.target.id];
        if (a && e.isIntersecting) {
          Object.values(navlinks).forEach(function (l) { l.style.color = ''; });
          a.style.color = 'var(--accent)';
        }
      });
    }, { threshold: 0.5 });
    sections.forEach(function (s) { navIO.observe(s); });
  }
})();

/* ---------- theme toggle ---------- */
(function () {
  var root = document.documentElement;
  var toggles = document.querySelectorAll('#themeToggle button');
  function setTheme(theme) {
    if (theme !== 'dark' && theme !== 'light') theme = 'dark';
    root.setAttribute('data-theme', theme);
    toggles.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-theme') === theme);
    });
    try { localStorage.setItem('lj_theme', theme); } catch (e) {}
  }
  toggles.forEach(function (b) {
    b.addEventListener('click', function () { setTheme(b.getAttribute('data-theme')); });
  });
  var saved = 'dark';
  try { saved = localStorage.getItem('lj_theme') || 'dark'; } catch (e) {}
  setTheme(saved);
})();

/* ---------- AI capability detail modal ---------- */
(function () {
  var modal = document.getElementById('capModal');
  if (!modal) return;
  var title = document.getElementById('capModalTitle');
  var body = document.getElementById('capModalBody');

  function open(cap) {
    var isEn = document.documentElement.lang === 'en';
    var h3 = cap.querySelector('h3');
    title.textContent = h3 ? (isEn ? h3.getAttribute('data-en') : h3.textContent) : '';
    body.innerHTML = isEn ? (cap.getAttribute('data-detail-en') || '') : (cap.getAttribute('data-detail-zh') || '');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.cap').forEach(function (cap) {
    cap.addEventListener('click', function () { open(cap); });
    cap.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(cap); }
    });
  });
  modal.querySelectorAll('[data-cap-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });
})();
