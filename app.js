(() => {
  'use strict';
  const header = document.getElementById('siteHeader');
  const menuButton = document.getElementById('menuButton');
  const mobileNav = document.getElementById('mobileNav');
  const year = document.getElementById('year');
  const dialog = document.getElementById('projectDialog');
  const closeDialog = document.getElementById('dialogClose');
  const workGrid = document.getElementById('worksGrid');
  const filters = document.querySelectorAll('.filter');
  year.textContent = new Date().getFullYear();
  const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 25);
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });
  const closeMenu = () => { mobileNav.classList.remove('open'); header.classList.remove('menu-open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'メニューを開く'); mobileNav.inert = true; document.body.style.overflow = ''; };
  menuButton.addEventListener('click', () => {
    const isOpening = !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', isOpening);
    header.classList.toggle('menu-open', isOpening);
    menuButton.setAttribute('aria-expanded', String(isOpening));
    menuButton.setAttribute('aria-label', isOpening ? 'メニューを閉じる' : 'メニューを開く');
    mobileNav.inert = !isOpening;
    document.body.style.overflow = isOpening ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  filters.forEach(filter => filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    filters.forEach(f => { const active = f === filter; f.classList.toggle('active', active); f.setAttribute('aria-pressed', String(active)); });
    workGrid.querySelectorAll('.work-card').forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
  }));
  const projects = {
    royal: { name:'ROYAL CHESTER MAEBASHI', type:'WEDDING', location:'群馬県前橋市 / 2022', credit:'' },
    tiara: { name:'TIARA BOUTIQUE', type:'DRESS SHOP', location:'群馬県太田市 / 2022', credit:'' },
    comforia: { name:'COMFORIA LIV NEGISHI 2CHOME', type:'APARTMENT', location:'東京都台東区 / 2022', credit:'' },
    sabo: { name:'SABO COFFEE', type:'CAFE', location:'新潟県佐渡市 / 2022', credit:'' },
    umejima: { name:'UMEJIMA RESIDENCE', type:'APARTMENT', location:'東京都足立区 / 2022', credit:'Collaboration: D&S INC.' },
    clinic: { name:'KICHIJOJI LADIES CLINIC', type:'CLINIC / SALON / HALL', location:'東京都武蔵野市 / 2021', credit:'Collaboration: SHUKEN co.ltd.' },
    galois: { name:'GALOIS HOTEL', type:'HOTEL', location:'東京都新宿区 / 2020', credit:'Collaboration: D&S INC.' },
    gazebo: { name:'GAZEBO TOKYO', type:'RESTAURANT', location:'東京都新宿区 / 2020', credit:'Collaboration: D&S INC.' },
    diade: { name:'GLOBAL WEDDING DIADE', type:'WEDDING', location:'群馬県高崎市 / 2020', credit:'Collaboration: D&S INC.' }
  };
  workGrid.querySelectorAll('.work-card').forEach(card => card.addEventListener('click', () => {
    const project = projects[card.dataset.project];
    if (!project) return;
    document.getElementById('dialogTitle').textContent = project.name;
    document.getElementById('dialogCategory').textContent = project.type;
    document.getElementById('dialogLocation').textContent = project.location;
    document.getElementById('dialogCredit').textContent = project.credit;
    const mainImage = card.querySelector('img');
    const img = document.getElementById('dialogImage');
    img.src = mainImage.src;
    img.alt = mainImage.alt;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  }));
  const dismiss = () => { dialog.close(); document.body.classList.remove('dialog-open'); };
  closeDialog.addEventListener('click', dismiss);
  dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
  dialog.addEventListener('click', e => { if (e.target === dialog) dismiss(); });
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('reveal-ready');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }, { threshold: .08, rootMargin: '0px 0px 50px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
  }
})();