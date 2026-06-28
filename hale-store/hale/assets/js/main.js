// shared site behaviour
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Reveal on scroll ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks){
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('mobile-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---- Cart drawer ---- */
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const openCartBtns = document.querySelectorAll('[data-open-cart]');
  const closeCartBtns = document.querySelectorAll('[data-close-cart]');

  function openDrawer(){
    if (!drawer) return;
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer(){
    if (!drawer) return;
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  openCartBtns.forEach(b => b.addEventListener('click', (e) => { e.preventDefault(); openDrawer(); }));
  closeCartBtns.forEach(b => b.addEventListener('click', closeDrawer));
  if (overlay) overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

  /* ---- "Add to bag" toast feedback ---- */
  const toast = document.getElementById('toast');
  function showToast(msg){
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }
  document.querySelectorAll('[data-add-to-bag]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Added to your bag');
      openDrawer();
    });
  });

  /* ---- Quantity steppers ---- */
  document.querySelectorAll('.qty').forEach(qty => {
    const span = qty.querySelector('span');
    const minus = qty.querySelector('.qty-minus');
    const plus = qty.querySelector('.qty-plus');
    let val = parseInt(span.textContent, 10) || 1;
    minus.addEventListener('click', () => { val = Math.max(1, val - 1); span.textContent = val; });
    plus.addEventListener('click', () => { val = Math.min(9, val + 1); span.textContent = val; });
  });

  /* ---- Checkout step nav (visual only, demo) ---- */
  document.querySelectorAll('[data-goto-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-goto-step');
      document.querySelectorAll('.checkout-panel').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
      const step = document.querySelector(`.step[data-step="${target}"]`);
      if (step){
        step.classList.add('active');
        let prev = step.previousElementSibling;
        while (prev && prev.classList.contains('step')) { prev.classList.add('done'); prev = prev.previousElementSibling; }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* ---- Auth tab switch (login/register pages) ---- */
  document.querySelectorAll('[data-show-pass]').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.querySelector(btn.getAttribute('data-show-pass'));
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
      btn.textContent = input.type === 'password' ? 'Show' : 'Hide';
    });
  });
});
