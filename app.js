/* Loader: base app + catalog-update + UX + cookie modal + wa chat */
(function(){
  function load(src, cb){
    var s=document.createElement('script');
    s.src=src; s.onload=cb||function(){};
    s.onerror=function(){ if(cb) cb(); };
    document.head.appendChild(s);
  }

  if (document.readyState === 'loading') {
    document.write('<script src="wa-chat.js?v=20261209a"><\/script>');
    document.write('<script src="cookie-fix.js?v=20261127d"><\/script>');
    document.write('<script src="ux-clicks.js?v=20261201c"><\/script>');
    document.write('<script src="worn-use.js?v=20261224a"><\/script>');
    document.write('<script src="ux-stability.js?v=20261209a"><\/script>');
  } else {
    if (!window.__waChatBoot) load('wa-chat.js?v=20261209a');
    if (!window.__cookieFix) load('cookie-fix.js?v=20261127d');
    if (!window.__uxClicks) load('ux-clicks.js?v=20261201c');
    if (!window.__wornUse) load('worn-use.js?v=20261224a');
    if (!window.__uxStability) load('ux-stability.js?v=20261209a');
  }

  (function cookieModalCss(){
    if(document.getElementById('cookie-fix-css')) return;
    if(document.getElementById('cookie-modal-css')) return;
    var st=document.createElement('style');
    st.id='cookie-modal-css';
    st.textContent='';
    document.head.appendChild(st);
  })();

  (function safetyTracking(){
    if(window.__safetyTrack) return;
    window.__safetyTrack=1;
    window.dataLayer=window.dataLayer||[];
    function push(name, extra){ window.dataLayer.push(Object.assign({event:name}, extra||{})); }
    document.addEventListener('click', function(e){
      var a=e.target.closest('a[href^="tel:"], .track-phone');
      if(!a) return;
      if(a.classList.contains('track-whatsapp') || ((a.getAttribute('href')||'').indexOf('wa.me')!==-1)) return;
      if(a.dataset.trackFired==='tel') return;
      a.dataset.trackFired='tel';
      push('click_telefono',{event_category:'contact',event_label:'telefono',phone_number:'3358109363'});
      setTimeout(function(){ try{ delete a.dataset.trackFired; }catch(err){} }, 800);
    }, true);
  })();

  function ensureNavLinks(){
    document.querySelectorAll('header nav, .header-main nav').forEach(function(nav){
      if(!nav.querySelector('a[href*="realizzazioni"]')){
        var a=document.createElement('a');
        a.href='realizzazioni.html'; a.id='nav-realizzazioni'; a.textContent='Realizzazioni';
        if(/realizzazioni/i.test(location.pathname||'')) a.className='active';
        nav.appendChild(a);
      }
      if(!nav.querySelector('a[href*="chi-siamo"]')){
        var b=document.createElement('a');
        b.href='chi-siamo.html'; b.id='nav-chi-siamo'; b.textContent='Chi siamo';
        if(/chi-siamo/i.test(location.pathname||'')) b.className='active';
        nav.appendChild(b);
      }
    });
  }

  function enhanceListing(){
    try {
      ensureNavLinks();
      var hero=document.querySelector('section.hero');
      if(!hero || hero.dataset.trust) return;
      if(/realizzazioni|chi-siamo|grazie/i.test(location.pathname||'')) return;
      hero.dataset.trust='1';
      var path=location.pathname||'';
      var isL=/laccetti/i.test(path);
      var isB=/portabadge/i.test(path);
      var isHome=!isL && !isB;
      var h1=hero.querySelector('h1');
      var p=hero.querySelector('p');
      if(h1){
        if(isL) h1.textContent='Laccetti personalizzati in 3-7 giorni \u00b7 Preventivo gratis da 100 pezzi';
        else if(isB) h1.textContent='Portabadge personalizzati \u00b7 Preventivo gratis da 100 pezzi';
        else if(isHome) h1.textContent='Laccetti personalizzati in 3-7 giorni \u00b7 Preventivo gratis da 100 pezzi';
      }
      if(p && isHome) p.textContent='Produzione diretta Made in Italy \u00b7 PET riciclato \u00b7 Risposta rapida su form o WhatsApp';
      if(!hero.querySelector('.trust-badges')){
        var tb=document.createElement('div');
        tb.className='trust-badges';
        tb.setAttribute('aria-label','Vantaggi');
        tb.innerHTML='<span>Preventivo gratuito</span><span>Min. 100 pezzi</span><span>Impianti stampa gratis</span><span>Stampa 1-6 colori</span><span>Made in Italy</span>';
        var cta=hero.querySelector('.hero-cta');
        if(cta) hero.insertBefore(tb, cta);
        else hero.appendChild(tb);
      }
      if(!document.getElementById('trust-badges-css')){
        var st=document.createElement('style'); st.id='trust-badges-css';
        st.textContent='.trust-badges{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 auto 20px;max-width:720px}.trust-badges span{background:#e8f5e9;color:#1b5e20;border:1px solid #a5d6a7;border-radius:20px;padding:6px 12px;font-size:.85rem;font-weight:700}@media(max-width:600px){.hero h1{font-size:1.45rem!important;line-height:1.25}.hero-cta{width:100%;max-width:320px;margin:6px auto;display:block;box-sizing:border-box}}';
        document.head.appendChild(st);
      }
      var ban=document.querySelector('.wa-banner a');
      if(ban){
        if(!ban.classList.contains('track-whatsapp')) ban.classList.add('track-whatsapp');
        if(ban.textContent.indexOf('10 secondi')===-1){
          ban.innerHTML='<strong>WhatsApp</strong> \u00b7 chiedi il prezzo in 10 secondi (risposta rapida)';
          var msg=isB?'Ciao, vorrei un preventivo per portabadge':(isL?'Ciao, vorrei un preventivo per laccetti personalizzati':'Ciao, vorrei un preventivo per laccetti/portabadge');
          ban.href='https://wa.me/393358109363?text='+encodeURIComponent(msg);
        }
      }
    } catch (err) { try { console.warn('[enhanceListing]', err); } catch(e) {} }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', enhanceListing);
  else enhanceListing();

  function renderCrawlableCatalog(){
    var lanyards = [
      { id:'L1', title:'Nastro ecologico in PET Riciclato (singolo)', img:'https://ecolanyards.it/writable/mod_articoli/20251209141237-2025-70199-NDP.webp', href:'laccetto-nastro-pet-riciclato-singolo.html' },
      { id:'L2', title:'Nastro ecologico in PET Riciclato (doppio)', img:'https://ecolanyards.it/writable/mod_articoli/20251209141206-2025-60463-NDP.webp', href:'laccetto-nastro-pet-riciclato-doppio.html' },
      { id:'L3', title:'Nastro Raso singolo 20mm', img:'https://ecolanyards.it/writable/mod_articoli/20251126111120-2025-41498-NDP.webp', href:'laccetto-nastro-raso-singolo-20mm.html' },
      { id:'L4', title:'Nastro Raso doppio 20mm', img:'https://ecolanyards.it/writable/mod_articoli/20251126121128-2025-52590-NDP.webp', href:'laccetto-nastro-raso-doppio-20mm.html' },
      { id:'L6', title:'Nastro Poliestere doppio 20mm', img:'https://ecolanyards.it/writable/mod_articoli/20260108180100-2026-70058-NDP.webp', href:'laccetto-nastro-poliestere-doppio-20mm.html' },
      { id:'L7', title:'Nastro Raso singolo 15mm', img:'https://ecolanyards.it/writable/mod_articoli/20251209141244-2025-14313-NDP.webp', href:'laccetto-nastro-raso-singolo-15mm.html' },
      { id:'L8', title:'Lanyards PET – Promo Fiera', img:'https://ecolanyards.it/images/slider/001-pet-fiera.png', href:'laccetto-pet-promo-fiera.html' },
      { id:'L9', title:'Lanyards Personalizzati Premium', img:'https://ecolanyards.it/images/slider/promo.jpg', href:'laccetto-personalizzato-premium.html' },
      { id:'L10', title:'Nastro Tubolare Ecologico', img:'https://ecolanyards.it/writable/mod_articoli/20120516110511-2012-35904-NDP.jpg', href:'laccetto-nastro-tubolare-ecologico.html' }
    ];
    var badges = [
      { id:'B1', title:'Badge Pelle / Similpelle Verticale', img:'https://ecolanyards.it/writable/mod_articoli/20260109130127-2026-18273-NDP.webp', href:'portabadge-similpelle-verticale.html' },
      { id:'B2', title:'Badge Similpelle Orizzontale', img:'https://ecolanyards.it/writable/mod_articoli/20260109130129-2026-75647-NDP.webp', href:'portabadge-similpelle-orizzontale.html' },
      { id:'B3', title:'Badge PVC 11x14 Morbido', img:'https://ecolanyards.it/writable/mod_articoli/20181112171104-2018-66881-NDP.jpg', href:'portabadge-pvc-11x14.html' },
      { id:'B4', title:'Badge PVC 10.5x7.5 Morbido', img:'https://ecolanyards.it/writable/mod_articoli/20181112171127-2018-51561-NDP.jpg', href:'portabadge-pvc-10-5x7-5.html' },
      { id:'B5', title:'Badge PVC 10x15 Morbido', img:'https://ecolanyards.it/writable/mod_articoli/20181112171119-2018-89813-NDP.jpg', href:'portabadge-pvc-10x15.html' },
      { id:'B6', title:'Badge PVC 10x7.5 Morbido', img:'https://ecolanyards.it/writable/mod_articoli/20181112171103-2018-43689-NDP.jpg', href:'portabadge-pvc-10x7-5.html' },
      { id:'B7', title:'Badge PVC 8x10 Morbido', img:'https://ecolanyards.it/writable/mod_articoli/20181112171156-2018-83283-NDP.jpg', href:'portabadge-pvc-8x10.html' },
      { id:'B8', title:'Badge PVC 9x6 Morbido', img:'https://ecolanyards.it/writable/mod_articoli/20181112171119-2018-56417-NDP.jpg', href:'portabadge-pvc-9x6.html' },
      { id:'B9', title:'Badge Plastica Colorata Rigida', img:'https://ecolanyards.it/writable/mod_articoli/20130326140314-2013-81130-NDP.jpg', href:'portabadge-plastica-colorata-rigida.html' },
      { id:'B10', title:'Badge Plastica Rigida Trasparente', img:'https://ecolanyards.it/writable/mod_articoli/20130326140307-2013-25729-NDP.jpg', href:'portabadge-plastica-rigida-trasparente.html' }
    ];
    function cardHtml(p){
      return '<a class="card-link" href="'+p.href+'"><img src="'+p.img+'" alt="'+p.title+'" loading="lazy"><div class="card-body"><h3>'+p.title+'</h3><span class="qty-badge">Min. 50-100 pezzi · Preventivo gratis</span></div></a><div class="card-actions"><a class="btn btn-primary" href="'+p.href+'#contactForm">Richiedi preventivo</a><a class="btn btn-secondary" href="'+p.href+'">Vedi dettagli</a></div><p class="wa-cta-card"><a href="https://wa.me/393358109363" class="track-whatsapp" target="_blank" rel="noopener"><strong>WhatsApp</strong> · risposta rapida</a></p>';
    }
    function renderGrid(containerId, products){
      var grid = document.getElementById(containerId);
      if(!grid) return;
      var limit = parseInt(grid.getAttribute('data-limit') || '0', 10);
      var list = limit > 0 ? products.slice(0, limit) : products;
      grid.innerHTML = '';
      list.forEach(function(p){
        var card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = cardHtml(p);
        grid.appendChild(card);
      });
    }
    renderGrid('lanyards-grid', lanyards);
    renderGrid('badge-grid', badges);
  }

  load('https://cdn.jsdelivr.net/gh/stefanosupernet-sudo/ecolanyards@c928dc99a2491efc36f87dccd251f37dc2377464/app.js', function(){
    try { renderCrawlableCatalog(); } catch (err) { try { console.warn('[renderCrawlableCatalog]', err); } catch(e) {} }
    load('catalog-update.js?v=20261209a', function(){
      load('ux-abc.js?v=20261023abc', function(){
        load('ux-clarity.js?v=20261030c', function(){
          load('ux-audit-fix.js?v=20261116a', function(){
            if(!window.__fabBoot) load('fab.js?v=20261211a');
          });
        });
      });
    });
  });
})();
