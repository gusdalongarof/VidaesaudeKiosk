
(function(){
  const root = document.documentElement;
  const LS = { contrast:'poah_contrast', font:'poah_font' };

  const savedContrast = localStorage.getItem(LS.contrast);
  if(savedContrast){ root.dataset.contrast = savedContrast; }

  const savedFont = localStorage.getItem(LS.font);
  if(savedFont){ root.style.setProperty('--base', savedFont + 'px'); }

  function setContrast(mode){
    if(!mode){ delete root.dataset.contrast; localStorage.removeItem(LS.contrast); return; }
    root.dataset.contrast = mode; localStorage.setItem(LS.contrast, mode);
  }
  function bumpFont(delta){
    const current = parseInt(getComputedStyle(root).getPropertyValue('--base')) || 24;
    const next = Math.max(18, Math.min(34, current + delta));
    root.style.setProperty('--base', next + 'px');
    localStorage.setItem(LS.font, String(next));
  }

  document.addEventListener('click', (e)=>{
    const t = e.target.closest('[data-action]');
    if(!t) return;
    const a = t.dataset.action;
    if(a==='contrast'){
      const now = root.dataset.contrast==='high' ? null : 'high';
      setContrast(now);
      t.setAttribute('aria-pressed', root.dataset.contrast==='high' ? 'true':'false');
    }
    if(a==='font-plus') bumpFont(2);
    if(a==='font-minus') bumpFont(-2);
    if(a==='home') {
      e.preventDefault();
      document.body.classList.add('page-exit');
      setTimeout(() => window.location.href='kiosk_inicio.html', 300);
    }
  });

  const faqSearch = document.querySelector('[data-faq-search]');
  if(faqSearch){
    faqSearch.addEventListener('input', ()=>{
      const q = faqSearch.value.trim().toLowerCase();
      document.querySelectorAll('[data-faq-item]').forEach(el=>{
        el.style.display = el.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  // Accordion Logic
  const accordions = document.querySelectorAll('.accordion-header');
  accordions.forEach(acc => {
    acc.addEventListener('click', function() {
      // Toggle active class on accordion container
      const container = this.parentElement;
      container.classList.toggle('active');
    });
  });

  // Intercept all internal links for page transition
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    
    // Check if it's an internal link
    const href = link.getAttribute('href');
    if (href && !href.startsWith('#') && link.target !== '_blank' && link.host === window.location.host) {
      e.preventDefault();
      document.body.classList.add('page-exit');
      setTimeout(() => {
        window.location.href = link.href;
      }, 300);
    }
  });
})();
