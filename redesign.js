/* Elora redesign: separate category sections on the home page, each
   showing ALL of that category's products, category chips to jump
   between sections, stronger CTAs, compact mobile-first layout.
   Products, prices, photos and the WhatsApp order form in
   index.html are left untouched. */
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
    /* Category chips: jump between sections, stay reachable while scrolling */
    '.cat-nav{position:sticky;top:58px;z-index:40;display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:22px 0 4px;padding:10px 6px;background:rgba(255,250,251,.94);backdrop-filter:blur(8px);border-radius:16px}',
    '.cat-nav a{min-height:44px;display:inline-flex;align-items:center;padding:10px 20px;font-weight:600}',
    /* Sections: every category complete on the home page */
    'section{padding:52px 0}',
    '#shop{padding-top:40px}',
    '.cat{padding:36px 0 14px;scroll-margin-top:150px;border-top:1px solid #f6e3e9}',
    '.cat:first-child{border-top:none}',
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
    /* Help / order CTA after the catalog */
    '.shop-cta{text-align:center;background:#fff5f7;border:1px solid #f3dde3;border-radius:20px;padding:34px 24px;margin:42px 0 6px}',
    '.shop-cta h3{font-size:1.5rem;margin:0 0 8px}',
    '.shop-cta p{color:#7a5c66;margin:0 0 20px;line-height:1.6}',
    '.shop-cta .btn{min-height:54px;display:inline-flex;align-items:center;padding:14px 34px;font-weight:700}',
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
    '  #shop{padding-top:28px}',
    '  .hero{padding:78px 0 38px}',
    '  .hero-grid{gap:28px}',
    '  .hero h1{font-size:2.15rem}',
    '  .hero .sub{font-size:1rem}',
    '  .cta-row{display:flex;gap:10px}',
    '  .cta-row .btn{flex:1;padding:14px 12px}',
    '  .collage{gap:10px}',
    '  .trust{padding:22px 0}',
    '  .cat-nav{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;padding:8px 4px;scrollbar-width:none;border-radius:12px}',
    '  .cat-nav::-webkit-scrollbar{display:none}',
    '  .cat-nav a{flex:0 0 auto}',
    '  .cat{padding:28px 0 8px;scroll-margin-top:138px}',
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
    '  .shop-cta{padding:28px 18px}',
    '  .shop-cta .btn{width:100%;justify-content:center}',
    '  .sheet{width:100%;max-height:94vh;overflow:auto}',
    '}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'elora-redesign';
  style.textContent = css;
  document.head.appendChild(style);

  var floatWa = document.querySelector('.float-wa');
  var waHref = floatWa ? floatWa.href : 'https://wa.me/923234369790?text=Assalam-o-Alaikum!%20I%20want%20to%20order%20from%20Elora.';

  /* Hero CTA wording */
  var heroBtn = document.querySelector('.cta-row .btn-rose');
  if (heroBtn) heroBtn.textContent = 'Shop Now';
  var heroWa = document.querySelector('.cta-row .btn-wa');
  if (heroWa) heroWa.textContent = 'Order on WhatsApp';

  /* Order CTA after the full catalog */
  var catalog = document.getElementById('catalog');
  if (catalog) {
    var cta = document.createElement('div');
    cta.className = 'shop-cta';
    cta.innerHTML = '<h3>Need help choosing your size?</h3>' +
      '<p>Message us on WhatsApp and we will help you pick the right fit. Cash on Delivery all over Pakistan \u2014 delivery charges are confirmed on WhatsApp.</p>' +
      '<a class="btn btn-wa" target="_blank" rel="noopener">Order on WhatsApp</a>';
    cta.querySelector('.btn-wa').href = waHref;
    catalog.parentNode.insertBefore(cta, catalog.nextSibling);
  }

  /* Sticky mobile CTA bar */
  var sticky = document.createElement('div');
  sticky.className = 'sticky-cta';
  sticky.innerHTML = '<a class="sticky-shop" href="#shop">Shop Now</a>' +
    '<a class="sticky-wa" target="_blank" rel="noopener">Order on WhatsApp</a>';
  sticky.querySelector('.sticky-wa').href = waHref;
  document.body.appendChild(sticky);
})();
