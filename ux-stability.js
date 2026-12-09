/* Contatti sempre visibili, categorie leggibili, niente click sul vuoto del menu. */
(function () {
  if (window.__uxStability) return;
  window.__uxStability = 1;

  var css = document.createElement('style');
  css.textContent = [
    'header nav{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
    'header nav a{display:inline-flex;align-items:center;min-height:44px;padding:8px 10px;margin:0!important;border-radius:8px;background:#f4f4f4}',
    '.contact-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:10px 12px;background:#fff;border-bottom:1px solid #e0e0e0}',
    '.contact-row a{flex:1 1 140px;max-width:220px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;font-weight:800;text-decoration:none;color:#fff}',
    '.contact-row .c-tel{background:#1976d2}',
    '.contact-row .c-wa{background:#25D366;color:#075e54}',
    '.contact-row .c-mail{background:#1b5e20}',
    '.cat-guide{max-width:1000px;margin:0 auto 8px;padding:0 16px 8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}',
    '.cat-guide a{display:block;background:#fff;border:1px solid #c8e6c9;border-radius:12px;padding:10px 12px;text-decoration:none;color:#222}',
    '.cat-guide strong{display:block;color:#1b5e20;margin-bottom:2px}',
    '.cat-guide span{display:block;font-size:.85rem;color:#555;line-height:1.35}'
  ].join('');
  document.head.appendChild(css);

  function row() {
    if (document.querySelector('.contact-row')) return;
    var msg = encodeURIComponent('Ciao, vorrei un preventivo');
    var nav = document.createElement('nav');
    nav.className = 'contact-row';
    nav.setAttribute('aria-label', 'Contatti');
    nav.innerHTML =
      '<a class="c-tel track-phone" href="tel:+393358109363">Chiama 335 810 9363</a>' +
      '<a class="c-wa track-whatsapp" href="https://wa.me/393358109363?text=' + msg + '">WhatsApp</a>' +
      '<a class="c-mail" href="mailto:commerciale@ecolanyards.it">Email</a>';
    var banner = document.querySelector('.wa-banner');
    if (banner) banner.after(nav);
    else {
      var header = document.querySelector('header');
      if (header) header.after(nav);
    }
  }

  function guide() {
    if (document.querySelector('.cat-guide')) return;
    var path = location.pathname || '';
    var grid = document.getElementById('lanyards-grid') || document.getElementById('badge-grid');
    if (!grid) return;
    var box = document.createElement('div');
    box.className = 'cat-guide';
    if (/laccetti\.html$/i.test(path) || document.getElementById('lanyards-grid')) {
      box.innerHTML =
        '<a href="laccetto-nastro-pet-riciclato-singolo.html"><strong>PET riciclato</strong><span>Nastro ecologico per fiere. Stampa fino a 6 colori, due lati.</span></a>' +
        '<a href="laccetto-nastro-raso-singolo-20mm.html"><strong>Raso</strong><span>Aspetto più lucido, per congressi e eventi aziendali.</span></a>' +
        '<a href="laccetto-nastro-poliestere-doppio-20mm.html"><strong>Poliestere doppio</strong><span>Resistente, buon rapporto qualità e prezzo.</span></a>' +
        '<a href="laccetto-nastro-tubolare-ecologico.html"><strong>Tubolare</strong><span>Cordino sottile, adatto a badge leggeri.</span></a>';
    } else if (document.getElementById('badge-grid')) {
      box.innerHTML =
        '<a href="portabadge-similpelle-orizzontale.html"><strong>Similpelle</strong><span>Verticale o orizzontale, per congressi e riunioni.</span></a>' +
        '<a href="portabadge-pvc-11x14.html"><strong>PVC morbido</strong><span>Buste trasparenti in varie misure.</span></a>' +
        '<a href="portabadge-plastica-colorata-rigida.html"><strong>Plastica rigida</strong><span>Guscio colorato o trasparente, più resistente.</span></a>';
    } else return;
    var title = grid.previousElementSibling;
    if (title) title.after(box);
    else grid.before(box);
  }

  function cookieLabel() {
    var btn = document.getElementById('cookiePrefsBtn');
    if (btn && btn.textContent.indexOf('Cookie') === -1) btn.textContent = 'Scegli i cookie';
  }

  function boot() {
    try { row(); guide(); cookieLabel(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 500);
})();
