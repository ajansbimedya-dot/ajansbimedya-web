/* İletişim formu: mesaj WhatsApp'ta hazır açılır. Hizmet sayfasından gelince konu seçili gelir (?konu=…). */
{
  const $ = i => document.getElementById(i);
  const k = new URLSearchParams(location.search).get('konu');
  if (k && [...$('konu').options].some(o => o.value === k)) $('konu').value = k;
  const req = ['ad','soyad','tel','mesaj'];
  const metin = () => 'Merhaba, web sitenizden yazıyorum.\n\nAd Soyad: ' + $('ad').value.trim() + ' ' + $('soyad').value.trim() + '\nTelefon: ' + $('tel').value.trim() + '\nKonu: ' + $('konu').value + '\n\n' + $('mesaj').value.trim();
  const link = () => { $('gonder').href = 'https://wa.me/905402260123?text=' + encodeURIComponent(metin()); };
  $('form').addEventListener('input', e => { e.target.classList.remove('bad'); link(); });
  $('form').addEventListener('submit', e => e.preventDefault());
  $('gonder').addEventListener('click', e => {
    const eksik = req.filter(i => !$(i).value.trim());
    const telOk = $('tel').value.replace(/\D/g, '').length >= 10;
    req.forEach(i => $(i).classList.toggle('bad', eksik.includes(i)));
    if (!eksik.length && !telOk) $('tel').classList.add('bad');
    if (eksik.length || !telOk) {
      e.preventDefault();
      $('err').textContent = eksik.length ? 'Lütfen işaretli alanları doldurun.' : 'Lütfen telefon numaranızı eksiksiz yazın.';
      $('ok').textContent = '';
      $(eksik[0] || 'tel').focus();
      return;
    }
    link();
    $('err').textContent = '';
    $('ok').textContent = 'Mesajınız WhatsApp\'ta açıldı. Göndermek için orada gönder tuşuna basın.';
  });
  link();
}
