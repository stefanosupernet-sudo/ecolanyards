/* Click che rispondono, nav Portabadge/Similpelle, cookie compatto. */
(function () {
  if (window.__uxClicks) return;
  window.__uxClicks = 1;

  ['https://ecolanyards.it', 'https://cdn.jsdelivr.net', 'https://www.googletagmanager.com'].forEach(function (href) {
    if (document.querySelector('link[rel="preconnect"][href="' + href + '"]')) return;
    var l = document.createElement('link');
    l.rel = 'preconnect';
    l.href = href;
    l.crossOrigin = 'anonymous';
    document.head.appendChild(l);
  });

  var css = document.createElement('style');
  css.textContent = [
    'nav a.nav-hot{background:#e8f5e9;color:#1b5e20!important;border-radius:999px;padding:6px 10px;font-weight:800}',
    '.hero-picks{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px auto 0;max-width:720px}',
    '.hero-picks a{display:inline-flex;align-items:center;min-height:44px;padding:8px 14px;border-radius:999px;background:#fff;color:#1b5e20;border:1px solid #a5d6a7;font-weight:800;text-decoration:none}',
    '.hero-picks a.pick-main{background:#2e7d32;color:#fff;border-color:#2e7d32}',
    '.section-title a{color:inherit;text-decoration:none}',
    '.section-title a:hover{text-decoration:underline}',
    '.trust-badges a{background:#e8f5e9;color:#1b5e20;border:1px solid #a5d6a7;border-radius:20px;padding:6px 12px;font-size:.85rem;font-weight:700;text-decoration:none;display:inline-block}',
    'details.faq-item{background:#fff;border:1px solid #e0e0e0;border-radius:10px;padding:10px 12px;margin:8px 0}',
    'details.faq-item summary{cursor:pointer;font-weight:800}',
    '.lightbox{z-index:100200!important}',
    '.brand-card.is-opening{outline:2px solid #2e7d32}',
    '.section-flash{animation:secFlash 1s ease}',
    '@keyframes secFlash{50%{background:#f1f8e9}}',
    '#cookieBanner .cookie-inner{max-height:none!important;overflow:visible!important;padding:12px 14px 14px!important}',
    '#cookieBanner .cookie-actions{flex-direction:row!important;flex-wrap:wrap!important}',
    '#cookieBanner .cookie-btn.accept,#cookieBanner .cookie-btn.reject{flex:1 1 42%!important;display:block!important;visibility:visible!important}',
    '#cookieBanner .cookie-btn.prefs{flex:1 1 100%!important;min-height:36px!important;background:transparent!important;border:none!important;text-decoration:underline;color:#ddd!important;font-weight:600!important}',
    'body.cookie-pad{scroll-padding-bottom:220px}'
  ].join('');
  document.head.appendChild(css);

  function absPath(href) {
    try { return new URL(href, location.href).pathname.replace(/\/index\.html$/, '/'); } catch (e) { return ''; }
  }

  function ensureNav() {
    document.querySelectorAll('header nav, .header-main nav').forEach(function (nav) {
      if (!nav.querySelector('a[href*="portabadge-similpelle"]')) {
        var s = document.createElement('a');
        s.href = 'portabadge-similpelle-orizzontale.html';
        s.className = 'nav-hot';
        s.textContent = 'Similpelle';
        var port = nav.querySelector('a[href*="portabadge.html"]');
        if (port && port.nextSibling) nav.insertBefore(s, port.nextSibling);
        else nav.appendChild(s);
      }
      if (!nav.querySelector('a[href*="realizzazioni"]')) {
        var r = document.createElement('a');
        r.href = 'realizzazioni.html';
        r.textContent = 'Realizzazioni';
        nav.appendChild(r);
      }
      nav.querySelectorAll('a').forEach(function (a) {
        var p = absPath(a.getAttribute('href') || '');
        if (p && p === location.pathname) a.setAttribute('aria-current', 'page');
      });
    });
  }

  function heroPicks() {
    if (!/\/ecolanyards\/?$|\/index\.html$/.test(location.pathname) && !/\/(index\.html)?$/.test(location.pathname)) return;
    var hero = document.querySelector('section.hero');
    if (!hero || hero.querySelector('.hero-picks')) return;
    if (/realizzazioni|chi-siamo|laccetti|portabadge/i.test(location.pathname)) return;
    var row = document.createElement('div');
    row.className = 'hero-picks';
    row.innerHTML = '<a class="pick-main" href="portabadge.html">Portabadge</a>' +
      '<a class="pick-main" href="portabadge-similpelle-orizzontale.html">Badge similpelle</a>' +
      '<a href="laccetti.html">Laccetti</a>' +
      '<a href="realizzazioni.html">Realizzazioni</a>';
    hero.appendChild(row);
  }

  function linkHeadings() {
    document.querySelectorAll('h2.section-title').forEach(function (h) {
      if (h.querySelector('a')) return;
      var sub = h.nextElementSibling;
      var a = sub && sub.querySelector ? sub.querySelector('a[href]') : null;
      if (!a) return;
      var link = document.createElement('a');
      link.href = a.getAttribute('href');
      link.textContent = h.textContent;
      h.textContent = '';
      h.appendChild(link);
    });
  }

  function trustLinks() {
    document.querySelectorAll('.trust-badges span').forEach(function (span) {
      var t = span.textContent || '';
      var href = /portabadge/i.test(t) ? 'portabadge.html' : 'laccetti.html';
      if (/simil/i.test(t)) href = 'portabadge-similpelle-orizzontale.html';
      var a = document.createElement('a');
      a.href = href;
      a.textContent = t;
      span.replaceWith(a);
    });
  }

  function faqDetails() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      if (item.tagName === 'DETAILS' || item.closest('details')) return;
      var strong = item.querySelector('strong');
      if (!strong) return;
      var q = strong.textContent;
      strong.remove();
      var rest = item.innerHTML;
      var d = document.createElement('details');
      d.className = 'faq-item';
      d.open = true;
      d.innerHTML = '<summary>' + q + '</summary><div>' + rest + '</div>';
      item.replaceWith(d);
    });
  }

  function promoteSimilpelle() {
    var grid = document.getElementById('badge-grid');
    if (!grid) return;
    var cards = [].slice.call(grid.children);
    cards.sort(function (a, b) {
      var as = /similpelle/i.test(a.textContent) ? 0 : 1;
      var bs = /similpelle/i.test(b.textContent) ? 0 : 1;
      return as - bs;
    });
    cards.forEach(function (c) { grid.appendChild(c); });
  }

  function shortenCookie() {
    var text = document.querySelector('#cookieBanner .cookie-text');
    if (!text || text.dataset.short) return;
    text.dataset.short = '1';
    text.innerHTML = '<strong>Cookie</strong><span class="cookie-reassure">Accetta o Rifiuta: poi puoi vedere i prodotti.</span>';
  }

  function padCookie() {
    var b = document.getElementById('cookieBanner');
    if (!b || !b.classList.contains('show')) {
      document.body.classList.remove('cookie-pad');
      document.body.style.paddingBottom = '';
      return;
    }
    document.body.classList.add('cookie-pad');
    document.body.style.paddingBottom = (b.offsetHeight + 8) + 'px';
  }

  document.addEventListener('click', function (e) {
    var brand = e.target.closest('a.brand-card');
    if (brand && !brand.dataset.label) {
      brand.dataset.label = brand.textContent;
      brand.classList.add('is-opening');
      brand.textContent = 'Apro ' + brand.dataset.label + '\u2026';
    }
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#' && href.length > 1) {
      var el = document.getElementById(href.slice(1));
      if (el) {
        el.classList.remove('section-flash');
        void el.offsetWidth;
        el.classList.add('section-flash');
      }
      return;
    }
    try {
      var u = new URL(a.href, location.href);
      if (u.origin === location.origin && u.pathname === location.pathname && !u.hash && !a.hasAttribute('download')) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {}
  }, true);

  function boot() {
    ensureNav();
    heroPicks();
    linkHeadings();
    trustLinks();
    faqDetails();
    promoteSimilpelle();
    shortenCookie();
    padCookie();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 700);
  setTimeout(promoteSimilpelle, 1600);
  window.addEventListener('resize', padCookie);
})();
