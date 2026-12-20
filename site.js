/* Ortak menü: kaydırınca koyulaşan üst çubuk, telefonda Menü düğmesi, Hizmetlerimiz açılır listesi. */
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
    mb.textContent = o ? 'Kapat' : 'Menü';
    if (o && mobil()) ac(dd, true);
  });
  dd.addEventListener('click', () => ac(dd, dd.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!mobil() && !e.target.closest('.dd')) ac(dd, false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    ac(dd, false);
    if (h.classList.contains('open')) mb.click();
  });
}
