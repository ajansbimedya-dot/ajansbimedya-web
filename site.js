/* Ortak menü: kaydırınca koyulaşan üst çubuk, telefonda üç nokta düğmesi, Hizmetlerimiz açılır listesi. */
{
  const h = document.getElementById('top');
  const onScroll = () => h.classList.toggle('on', scrollY > 40);
  addEventListener('scroll', onScroll, {passive: true});
  onScroll();

  const mb = h.querySelector('.menu-btn');
  const dd = h.querySelector('.dd-btn');
  const mobil = () => matchMedia('(max-width:860px)').matches;
  const ac = (b, v) => b.setAttribute('aria-expanded', String(v));

  mb.addEventListener('click', () => {
    const o = !h.classList.contains('open');
    h.classList.toggle('open', o);
    ac(mb, o);
    mb.setAttribute('aria-label', o ? 'Menüyü kapat' : 'Menüyü aç');
    if (!o) ac(dd, false);
  });
  /* Telefonda menü dışına dokununca kapanır. */
  document.addEventListener('click', e => {
    if (mobil() && h.classList.contains('open') && !e.target.closest('#ana-menu, .menu-btn')) mb.click();
  });
  dd.addEventListener('click', () => ac(dd, dd.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!mobil() && !e.target.closest('.dd')) ac(dd, false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    ac(dd, false);
    if (h.classList.contains('open')) mb.click();
  });
}
