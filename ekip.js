/* Ekip başvuru formu: Google Formlar'a arka planda gönderilir (form 15pRwT…, yanıtlar Google'da). */
{
  const $ = i => document.getElementById(i);
  const IL = ['Adana','Adıyaman','Afyonkarahisar','Ağrı','Aksaray','Amasya','Ankara','Antalya','Ardahan','Artvin','Aydın','Balıkesir','Bartın','Batman','Bayburt','Bilecik','Bingöl','Bitlis','Bolu','Burdur','Bursa','Çanakkale','Çankırı','Çorum','Denizli','Diyarbakır','Düzce','Edirne','Elazığ','Erzincan','Erzurum','Eskişehir','Gaziantep','Giresun','Gümüşhane','Hakkâri','Hatay','Iğdır','Isparta','İstanbul','İzmir','Kahramanmaraş','Karabük','Karaman','Kars','Kastamonu','Kayseri','Kilis','Kırıkkale','Kırklareli','Kırşehir','Kocaeli','Konya','Kütahya','Malatya','Manisa','Mardin','Mersin','Muğla','Muş','Nevşehir','Niğde','Ordu','Osmaniye','Rize','Sakarya','Samsun','Siirt','Sinop','Sivas','Şanlıurfa','Şırnak','Tekirdağ','Tokat','Trabzon','Tunceli','Uşak','Van','Yalova','Yozgat','Zonguldak'];
  const ILCE = {Kocaeli: ['Başiskele','Çayırova','Darıca','Derince','Dilovası','Gebze','Gölcük','İzmit','Kandıra','Karamürsel','Kartepe','Körfez']};
  const opt = a => a.map(x => `<option value="${x}">`).join('');
  $('il-liste').innerHTML = opt(IL);
  const ilceDoldur = () => { $('ilce-liste').innerHTML = opt(ILCE[$('b-il').value.trim()] || []); };
  $('b-il').addEventListener('input', ilceDoldur);
  ilceDoldur();

  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdD0viP69IFd3RaAtFhxHiDq9-0w-0s9lUBim4s3DVT6NxIEQ/formResponse';
  const bf = $('bf');
  const secili = id => [...document.querySelectorAll('#' + id + ' input:checked')].map(x => x.value);
  // Reklamdan gelen (ör. ?basvuru=sunucu&utm_source=instagram&utm_campaign=sunucu-ilani): rol hazır seçili, kaynak başvuruya yazılır.
  const q = new URLSearchParams(location.search);
  const ROL = {sunucu: 'b-rol1', kameraman: 'b-rol2', kurgucu: 'b-rol3', model: 'b-rol4'}[q.get('basvuru')];
  if (ROL) $(ROL).checked = true;
  const KAYNAK = q.get('utm_campaign') ? [q.get('utm_source'), q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' / ') : (q.get('basvuru') ? 'bağlantı: ' + q.get('basvuru') : 'Site');

  // Birden fazla alan seçilince "en çok hangisinde?" sorusu çıkar; seçenekler yalnız işaretlenen alanlardır.
  const tercihGuncelle = () => {
    const s = secili('b-rol'), f = $('b-tercih'), once = f.querySelector('input:checked')?.value;
    f.hidden = s.length < 2;
    f.querySelectorAll('label').forEach(l => l.remove());
    if (f.hidden) return;
    s.forEach((v, i) => {
      const l = document.createElement('label'); l.className = 'cb';
      const r = document.createElement('input'); r.type = 'radio'; r.name = 'tercih'; r.id = 'b-t' + i; r.value = v; r.checked = v === once;
      l.append(r, v); f.append(l);
    });
  };
  $('b-rol').addEventListener('change', tercihGuncelle);
  tercihGuncelle();

  bf.addEventListener('input', e => { e.target.classList.remove('bad'); e.target.closest('fieldset,label.cb')?.classList.remove('bad'); });
  bf.addEventListener('submit', async e => {
    e.preventDefault();
    const zorunlu = ['b-ad','b-soyad','b-tel','b-ulke','b-il','b-ilce','b-mahalle','b-yas','b-deneyim','b-anlat'];
    const eksik = zorunlu.filter(i => !$(i).value.trim());
    if ($('b-tel').value.replace(/\D/g, '').length < 10 && !eksik.includes('b-tel')) eksik.push('b-tel');
    zorunlu.forEach(i => $(i).classList.toggle('bad', eksik.includes(i)));
    const rolYok = !secili('b-rol').length, zamanYok = !secili('b-zaman').length, onayYok = !$('b-onay').checked;
    const tercihYok = !$('b-tercih').hidden && !secili('b-tercih').length;
    $('b-rol').classList.toggle('bad', rolYok);
    $('b-tercih').classList.toggle('bad', tercihYok);
    $('b-zaman').classList.toggle('bad', zamanYok);
    $('b-onay').closest('label').classList.toggle('bad', onayYok);
    $('b-ok').textContent = '';
    if (eksik.length || rolYok || tercihYok || zamanYok || onayYok) {
      $('b-err').textContent = onayYok && !eksik.length && !rolYok && !tercihYok && !zamanYok ? 'Lütfen aydınlatma metnini onayla.' : 'Lütfen kırmızı işaretli alanları doldur.';
      (eksik[0] ? $(eksik[0]) : rolYok ? $('b-rol1') : tercihYok ? $('b-t0') : zamanYok ? $('b-z1') : $('b-onay')).focus();
      return;
    }
    $('b-err').textContent = '';
    const E = {ad:1947521796, tel:135065653, eposta:821023730, rol:1214272699, ilce:2110183996, yas:1909330205, deneyim:708229891, sosyal:414913636, ornek:2035850248, ekipman:610532354, zaman:574836035, anlat:1205702029, onay:563049452, kaynak:2086449824, tercih:1723500666};
    const p = new URLSearchParams();
    const ekle = (k, v) => { if (v) p.append('entry.' + E[k], v); };
    ekle('ad', $('b-ad').value.trim() + ' ' + $('b-soyad').value.trim());
    ekle('tel', $('b-tel').value.trim());
    ekle('eposta', $('b-eposta').value.trim());
    secili('b-rol').forEach(v => ekle('rol', v));
    if (!$('b-tercih').hidden) ekle('tercih', secili('b-tercih')[0]);
    // Adres, Google Formdaki "ilçe" sorusunun "Diğer" kutusuna tek satır olarak gider: Ülke / İl / İlçe / Mahalle / Açık adres.
    const adres = ['b-ulke','b-il','b-ilce','b-mahalle','b-adres'].map(i => $(i).value.trim().replace(/\s+/g, ' ')).filter(Boolean).join(' / ');
    ekle('ilce', '__other_option__'); p.append('entry.' + E.ilce + '.other_option_response', adres);
    ekle('yas', $('b-yas').value.trim());
    ekle('deneyim', $('b-deneyim').value);
    ekle('sosyal', $('b-sosyal').value.trim());
    ekle('ornek', $('b-ornek').value.trim());
    secili('b-ekipman').forEach(v => ekle('ekipman', v));
    secili('b-zaman').forEach(v => ekle('zaman', v));
    ekle('anlat', $('b-anlat').value.trim());
    ekle('kaynak', KAYNAK);
    ekle('onay', 'Aydınlatma metnini okudum; bilgilerimin bu başvuru için kullanılmasını kabul ediyorum.');
    const btn = $('b-gonder');
    if (!/(^|\.)ajansbimedya\.com$/.test(location.hostname)) { $('b-err').textContent = 'Bu deneme sayfasında gönderim kapalı. Gerçek sitede (ajansbimedya.com) çalışır.'; return; }
    btn.disabled = true; btn.textContent = 'Gönderiliyor…';
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 20000);
    try {
      await fetch(FORM, {method: 'POST', mode: 'no-cors', body: p, signal: ac.signal});
      bf.reset(); $('b-ulke').value = 'Türkiye'; if (ROL) $(ROL).checked = true; tercihGuncelle();
      $('b-ok').textContent = 'Başvurun bize ulaştı, teşekkürler! Başvuruları tek tek inceliyoruz; uygun bulursak seninle telefondan iletişime geçeceğiz.';
    } catch (err) {
      $('b-err').textContent = 'Başvurun şu an gönderilemedi. Lütfen biraz sonra yeniden dene ya da 0540 226 01 23 numarasından bize ulaş.';
    } finally { clearTimeout(t); btn.disabled = false; btn.textContent = 'Başvurumu gönder'; }
  });
}
