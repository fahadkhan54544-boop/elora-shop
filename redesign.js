/* Elora redesign: category sections (4 on home), full category views,
   stronger CTAs, compact mobile-first layout. Products, prices, photos
   and the WhatsApp order form in index.html are left untouched. */
(function () {
  'use strict';

  var css = [
    'html,body{overflow-x:clip}',
    'body{font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#3d2c33;background:#fffafb}',
    '.wrap{width:min(1180px,calc(100% - 40px));margin-inline:auto}',
    'img{max-width:100%}',
    /* Remove decorative touches */
    '.petal,.blob,.flourish,.logo-wrap{display:none!important}',
    '.card,.collage figure,.cod-badge{transform:none!important}',
    '.collage figure{border:1px solid #f3dde3;box-shadow:0 10px 28px rgba(160,60,90,.10)}',
    /* Header / hero */
    '.nav{background:rgba(255,255,255,.96);border-bottom:1px solid #f6e3e9}',
    '.hero{padding:64px 0 56px;background:linear-gradient(180deg,#fff5f7,#fffafb)}',
    '.hero h1{line-height:1.12;letter-spacing:-.01em}',
    '.hero .sub{line-height:1.65}',
    '.cta-row{gap:14px;margin-top:28px}',
    '.cta-row .btn{min-height:54px;display:inline-flex;align-items:center;justify-content:center;padding:14px 30px;font-weight:700}',
    /* Category nav */
    '.cat-nav{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:26px 0 6px}',
    '.cat-nav a{min-height:44px;display:inline-flex;align-items:center;padding:10px 20px}',
    /* Sections */
    'section{padding:52px 0}',
    '#shop{padding-top:44px}',
    '.cat{padding:34px 0 10px;scroll-margin-top:88px}',
    '.cat-head h3{font-size:1.85rem;margin-bottom:6px}',
    '.cat-head .blurb{margin-bottom:22px;line-height:1.6}',
    /* Product grid + cards: consistent size, clean white cards */
    '.grid,.grid.few{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;justify-content:start;max-width:none;margin:0}',
    '.card{display:flex;flex-direction:column;height:100%;background:#fff;border:1px solid #f3dde3;border-radius:16px;overflow:hidden;box-shadow:0 6px 20px rgba(160,60,90,.07)}',
    '.card:hover{transform:none!important;box-shadow:0 12px 30px rgba(160,60,90,.13)}',
    '.card .ph{position:relative;aspect-ratio:1/1;padding:0;background:#fff7f9}',
    '.card .ph img{width:100%;height:100%;object-fit:contain;border-radius:0;box-shadow:none;filter:none;background:#fff7f9}',
    '.card .badge{top:10px;left:10px;font-size:.68rem;padding:5px 10px}',
    '.card .body{flex:1;display:flex;flex-direction:column;padding:16px}',
    '.card h3{font-family:Inter,system-ui,sans-serif;font-size:1rem;font-weight:700;line-height:1.35;min-height:2.7em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:6px}',
    '.card .desc{font-size:.88rem;line-height:1.55;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.card .meta{margin-top:10px;gap:8px;flex-wrap:wrap}',
    '.card .price-row{margin-top:12px}',
    '.card .price{font-size:1.18rem;font-weight:800}',
    '.card .actions{display:flex;gap:10px;margin-top:auto;padding-top:16px}',
    '.card .order{flex:1;min-height:50px;border-radius:12px;font-weight:700;font-size:.98rem}',
    '.card .wa-btn{min-height:50px;min-width:50px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;gap:6px}',
    /* Home shows first 4 per category; category view shows all */
    '.cat:not(.show-all) .card.home-extra{display:none}',
    '.view-more-wrap{text-align:center;margin:26px 0 14px}',
    '.view-more{min-height:54px;padding:14px 38px;border:2px solid #c2185b;border-radius:999px;background:#fff;color:#c2185b;font:700 1rem Inter,system-ui,sans-serif;cursor:pointer}',
    '.view-more:hover,.view-more:focus-visible{background:#c2185b;color:#fff}',
    /* Full category view (its own page feel) */
    '.cat-page-head,.cat-page-foot{display:none}',
    'body.cat-view .hero,body.cat-view .trust,body.cat-view .how,body.cat-view #faq,body.cat-view footer,body.cat-view #shop .sec-head,body.cat-view .cat-nav,body.cat-view .shop-note{display:none!important}',
    'body.cat-view #shop{padding-top:26px}',
    'body.cat-view .cat{display:none;padding-top:8px}',
    'body.cat-view .cat.active-cat{display:block}',
    'body.cat-view .cat-page-head{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin:4px 0 24px}',
    'body.cat-view .cat-page-foot{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin:38px 0 10px}',
    '.back-btn{min-height:52px;padding:13px 26px;border:2px solid #c2185b;border-radius:999px;background:#fff;color:#c2185b;font:700 1rem Inter,system-ui,sans-serif;cursor:pointer}',
    '.back-btn:hover,.back-btn:focus-visible{background:#c2185b;color:#fff}',
    '.cat-page-head h2{font-size:2rem;margin:0}',
    '.cat-page-head p{margin:4px 0 0;color:#7a5c66}',
    '.cat-page-foot .btn{min-height:52px;display:inline-flex;align-items:center;padding:13px 28px;font-weight:700}',
    /* Sticky mobile CTA bar */
    '.sticky-cta{display:none}',
    '@media (max-width:1024px){.grid,.grid.few{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media (max-width:768px){',
    '  body{padding-bottom:88px}',
    '  .float-wa{display:none!important}',
    '  .sticky-cta{display:flex;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:70;background:#fff;border-top:1px solid #f3dde3;padding:10px 12px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -8px 24px rgba(160,60,90,.12)}',
    '  .sticky-cta a{flex:1;min-height:54px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1rem;text-decoration:none}',
    '  .sticky-cta .sticky-shop{background:#c2185b;color:#fff}',
    '  .sticky-cta .sticky-wa{background:#1faa55;color:#fff}',
    '}',
    '@media (max-width:700px){',
    '  .wrap{width:calc(100% - 24px)}',
    '  section{padding:38px 0}',
    '  #shop{padding-top:32px}',
    '  .hero{padding:78px 0 38px}',
    '  .hero-grid{gap:28px}',
    '  .hero h1{font-size:2.15rem}',
    '  .hero .sub{font-size:1rem}',
    '  .cta-row{display:flex;gap:10px}',
    '  .cta-row .btn{flex:1;padding:14px 12px}',
    '  .collage{gap:10px}',
    '  .trust{padding:22px 0}',
    '  .cat-nav{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:none}',
    '  .cat-nav::-webkit-scrollbar{display:none}',
    '  .cat-nav a{flex:0 0 auto}',
    '  .cat{padding:26px 0 6px}',
    '  .cat-head h3{font-size:1.45rem}',
    '  .cat-head .blurb{font-size:.94rem;margin-bottom:16px}',
    '  .grid,.grid.few{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}',
    '  .card{border-radius:14px}',
    '  .card .body{padding:12px}',
    '  .card h3{font-size:.94rem}',
    '  .card .desc{display:none}',
    '  .card .size{font-size:.78rem}',
    '  .card .price{font-size:1.05rem}',
    '  .card .actions{gap:8px;padding-top:12px}',
    '  .card .order{min-height:48px;font-size:.92rem;padding:10px 6px}',
    '  .card .wa-btn{min-height:48px;min-width:46px;padding:10px}',
    '  .card .wa-btn::after{content:none}',
    '  .view-more{width:100%;max-width:340px}',
    '  .cat-page-head h2{font-size:1.6rem}',
    '  .back-btn{width:100%}',
    '  .cat-page-foot .back-btn,.cat-page-foot .btn{width:100%;max-width:340px;justify-content:center}',
    '  .sheet{width:100%;max-height:94vh;overflow:auto}',
    '}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'elora-redesign';
  style.textContent = css;
  document.head.appendChild(style);

  var catalog = document.getElementById('catalog');
  if (!catalog) return;
  var cats = Array.prototype.slice.call(catalog.querySelectorAll('.cat'));
  if (!cats.length) return;
  var homeTitle = document.title;
  var floatWa = document.querySelector('.float-wa');
  var waHref = floatWa ? floatWa.href : 'https://wa.me/923234369790?text=Assalam-o-Alaikum!%20I%20want%20to%20order%20from%20Elora.';

  /* Hero CTA wording */
  var heroBtn = document.querySelector('.cta-row .btn-rose');
  if (heroBtn) heroBtn.textContent = 'Shop Now';
  var heroWa = document.querySelector('.cta-row .btn-wa');
  if (heroWa) heroWa.textContent = 'Order on WhatsApp';

  function catName(cat) {
    var h = cat.querySelector('.cat-head h3');
    return h ? h.textContent.trim() : cat.id;
  }

  /* Category page header (Back + title) and footer */
  var head = document.createElement('div');
  head.className = 'cat-page-head';
  head.innerHTML = '<button type="button" class="back-btn">&larr; Back to Home</button>' +
    '<div><h2></h2><p></p></div>';
  catalog.parentNode.insertBefore(head, catalog);

  var foot = document.createElement('div');
  foot.className = 'cat-page-foot';
  foot.innerHTML = '<button type="button" class="back-btn">&larr; Back to Home</button>' +
    '<a class="btn btn-wa" target="_blank" rel="noopener">Order on WhatsApp</a>';
  foot.querySelector('.btn-wa').href = waHref;
  catalog.parentNode.insertBefore(foot, catalog.nextSibling);

  var lastCatId = null;

  function openCategory(id) {
    var target = null;
    cats.forEach(function (cat) {
      var active = cat.id === id;
      cat.classList.toggle('active-cat', active);
      cat.classList.toggle('show-all', active);
      if (active) target = cat;
    });
    if (!target) return;
    lastCatId = id;
    var count = target.querySelectorAll('.card').length;
    head.querySelector('h2').textContent = 'All ' + catName(target);
    head.querySelector('p').textContent = count + (count === 1 ? ' product' : ' products') +
      ' \u00b7 Cash on Delivery all over Pakistan';
    document.body.classList.add('cat-view');
    document.title = catName(target) + ' \u2014 Elora';
    window.scrollTo(0, 0);
  }

  function goHome(scrollBack) {
    document.body.classList.remove('cat-view');
    cats.forEach(function (cat) {
      cat.classList.remove('active-cat');
      cat.classList.remove('show-all');
    });
    document.title = homeTitle;
    if (scrollBack && lastCatId) {
      var el = document.getElementById(lastCatId);
      if (el) window.requestAnimationFrame(function () { el.scrollIntoView(); });
    }
  }

  function route() {
    var hash = window.location.hash.replace('#', '');
    if (hash.indexOf('view-') === 0) {
      openCategory(hash.slice(5));
    } else if (document.body.classList.contains('cat-view')) {
      goHome(hash === 'shop');
    }
  }
  window.addEventListener('hashchange', route);

  function backHome() {
    if (window.location.hash === '#shop') goHome(true);
    else window.location.hash = 'shop';
  }
  head.querySelector('.back-btn').addEventListener('click', backHome);
  foot.querySelector('.back-btn').addEventListener('click', backHome);

  /* Home: first 4 per category + View More button under every section */
  cats.forEach(function (cat) {
    var cards = Array.prototype.slice.call(cat.querySelectorAll('.card'));
    cards.forEach(function (card, i) {
      if (i >= 4) card.classList.add('home-extra');
    });
    var wrap = document.createElement('div');
    wrap.className = 'view-more-wrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'view-more';
    btn.textContent = 'View More ' + catName(cat);
    btn.setAttribute('aria-label', 'View all ' + catName(cat));
    btn.addEventListener('click', function () {
      var target = 'view-' + cat.id;
      if (window.location.hash === '#' + target) openCategory(cat.id);
      else window.location.hash = target;
    });
    wrap.appendChild(btn);
    cat.appendChild(wrap);
  });

  /* Category pills / nav links open the category view instead of scrolling */
  var catIds = cats.map(function (c) { return c.id; });
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function (a) {
    var id = a.getAttribute('href').slice(1);
    if (catIds.indexOf(id) !== -1) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var target = 'view-' + id;
        if (window.location.hash === '#' + target) openCategory(id);
        else window.location.hash = target;
      });
    }
  });

  /* Sticky mobile CTA bar */
  var sticky = document.createElement('div');
  sticky.className = 'sticky-cta';
  sticky.innerHTML = '<a class="sticky-shop" href="#shop">Shop Now</a>' +
    '<a class="sticky-wa" target="_blank" rel="noopener">Order on WhatsApp</a>';
  sticky.querySelector('.sticky-wa').href = waHref;
  document.body.appendChild(sticky);

  route();
})();
