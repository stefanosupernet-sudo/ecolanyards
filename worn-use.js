/* Foto d'uso piccole, una per prodotto. */
(function () {
  if (window.__wornUse) return;
  window.__wornUse = 1;
  var MAP = {
    'laccetto-nastro-pet-riciclato-singolo.html': ['l1.webp', 'Laccetto in PET riciclato indossato in fiera'],
    'laccetto-nastro-pet-riciclato-doppio.html': ['l2.webp', 'Laccetto PET doppio indossato a un congresso'],
    'laccetto-nastro-raso-singolo-20mm.html': ['l3.webp', 'Laccetto in raso indossato a un congresso'],
    'laccetto-nastro-raso-doppio-20mm.html': ['l4.webp', 'Laccetto raso doppio indossato a un forum'],
    'laccetto-nastro-poliestere-doppio-20mm.html': ['l6.webp', 'Laccetto in poliestere indossato in un evento aziendale'],
    'laccetto-nastro-raso-singolo-15mm.html': ['l7.webp', 'Laccetto raso stretto indossato a un seminario'],
    'laccetto-pet-promo-fiera.html': ['l8.webp', 'Laccetto promo fiera indossato in corsia stand'],
    'laccetto-personalizzato-premium.html': ['l9.webp', 'Laccetto premium indossato a un evento aziendale'],
    'laccetto-nastro-tubolare-ecologico.html': ['l10.webp', 'Laccetto tubolare indossato a un evento'],
    'portabadge-similpelle-verticale.html': ['b1.webp', 'Portabadge similpelle verticale indossato a un congresso'],
    'portabadge-similpelle-orizzontale.html': ['b2.webp', 'Portabadge similpelle orizzontale indossato in riunione'],
    'portabadge-pvc-11x14.html': ['b3.webp', 'Portabadge PVC verticale indossato in fiera'],
    'portabadge-pvc-10-5x7-5.html': ['b4.webp', 'Portabadge PVC orizzontale indossato a un evento'],
    'portabadge-pvc-10x15.html': ['b5.webp', 'Portabadge PVC alto indossato a un convegno'],
    'portabadge-pvc-10x7-5.html': ['b6.webp', 'Portabadge PVC compatto indossato in visita'],
    'portabadge-pvc-8x10.html': ['b7.webp', 'Portabadge PVC verticale piccolo indossato a un convegno'],
    'portabadge-pvc-9x6.html': ['b8.webp', 'Portabadge PVC piccolo indossato a un workshop'],
    'portabadge-plastica-colorata-rigida.html': ['b9.webp', 'Portabadge rigido colorato indossato a un evento'],
    'portabadge-plastica-rigida-trasparente.html': ['b10.webp', 'Portabadge rigido trasparente indossato all ingresso']
  };

  var css = document.createElement('style');
  css.textContent = '.worn-shot{margin:14px 0 6px}.worn-shot img{width:100%;max-width:420px;height:auto;border-radius:12px;display:block;background:#eee}.worn-shot figcaption{font-size:.8rem;color:#555;margin-top:6px}.product-card .worn-thumb{width:100%;height:88px;object-fit:cover;object-position:center 30%;display:block}';
  document.head.appendChild(css);

  function fileOf(href) {
    if (!href) return '';
    return href.split('#')[0].split('?')[0].split('/').pop();
  }

  function srcFor(file) {
    var base = /\/products\//.test(location.pathname) ? '../img/uso/' : 'img/uso/';
    return base + file;
  }

  function addPage() {
    var name = fileOf(location.pathname);
    var info = MAP[name];
    if (!info || document.querySelector('.worn-shot')) return;
    var gallery = document.querySelector('.product-gallery') || document.querySelector('.product-info');
    if (!gallery) return;
    var fig = document.createElement('figure');
    fig.className = 'worn-shot';
    fig.innerHTML = '<img src="' + srcFor(info[0]) + '" alt="' + info[1] + '" width="640" height="480" loading="lazy"><figcaption>Come si indossa · ' + info[1] + '</figcaption>';
    var img = gallery.querySelector('img');
    if (img && img.parentNode) img.after(fig);
    else gallery.appendChild(fig);
  }

  function addCards() {
    document.querySelectorAll('.product-card').forEach(function (card) {
      if (card.querySelector('.worn-thumb')) return;
      var a = card.matches('a[href*=".html"]') ? card : card.querySelector('a[href*=".html"]');
      if (!a) return;
      var info = MAP[fileOf(a.getAttribute('href'))];
      if (!info) return;
      var thumb = document.createElement('img');
      thumb.className = 'worn-thumb';
      thumb.src = srcFor(info[0]);
      thumb.alt = info[1];
      thumb.width = 320;
      thumb.height = 88;
      thumb.loading = 'lazy';
      var photo = card.querySelector('img');
      if (photo) photo.after(thumb);
      else card.insertBefore(thumb, card.firstChild);
    });
  }

  function boot() { addPage(); addCards(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 800);
  setTimeout(addCards, 1800);
})();
