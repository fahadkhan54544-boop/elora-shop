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


/* Category pages: clear tabs at the top of the shop. Selecting a
   category shows ONLY that category; All shows every product.
   Products, prices, photos and WhatsApp ordering are untouched. */
(function () {
  'use strict';
  var sections = [].slice.call(document.querySelectorAll('#catalog .cat'));
  if (!sections.length) sections = [].slice.call(document.querySelectorAll('.cat'));
  var nav = document.querySelector('.cat-nav');
  if (!sections.length || !nav) return;
  function slug(s) {
    return String(s || '').toLowerCase().replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  var aliases = {
    'shapewear': 'shapewear-and-socks',
    'shapewear-socks': 'shapewear-and-socks',
    'socks': 'shapewear-and-socks',
    'bra-blouse': 'bra-blouses',
    'cami': 'camisoles',
    'camisole': 'camisoles'
  };
  var cats = sections.map(function (sec) {
    var h = sec.querySelector('.cat-head h3, h3');
    var name = h ? h.textContent.trim() : sec.id;
    var id = slug(name);
    sec.setAttribute('data-category', id);
    if (sec.id) aliases[slug(sec.id)] = id;
    return { id: id, name: name, sec: sec, count: sec.querySelectorAll('.card').length };
  });
  var total = cats.reduce(function (n, c) { return n + c.count; }, 0);
  var originalTitle = document.title;
  var css = [
    '.cat[hidden]{display:none!important}',
    '.cat-nav{position:sticky;top:58px;z-index:45;display:flex;flex-wrap:wrap;justify-content:center;gap:10px;padding:14px;background:rgba(255,255,255,.97);border:1px solid #f3dde3;border-radius:20px;box-shadow:0 10px 28px rgba(160,60,90,.10);margin-bottom:14px}',
    '.cat-tab{appearance:none;border:1.5px solid #e8b7c6;background:#fff;color:#7a2445;min-height:48px;padding:11px 18px;border-radius:999px;font:inherit;font-weight:700;font-size:.96rem;cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:all .18s ease}',
    '.cat-tab:hover{border-color:#c2185b;color:#a4134d;transform:translateY(-1px);box-shadow:0 8px 18px rgba(194,24,91,.14)}',
    '.cat-tab:focus-visible{outline:3px solid rgba(194,24,91,.35);outline-offset:2px}',
    '.cat-tab.is-active{background:linear-gradient(135deg,#c2185b,#8e0f45);border-color:#a4134d;color:#fff;box-shadow:0 10px 22px rgba(164,19,77,.28)}',
    '.cat-count{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:24px;padding:0 7px;border-radius:999px;background:#fff0f4;color:#a4134d;font-size:.78rem;font-weight:800}',
    '.cat-tab.is-active .cat-count{background:rgba(255,255,255,.24);color:#fff}',
    '.cat-status{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin:0 0 8px;padding:13px 16px;background:#fff5f7;border:1px solid #f3dde3;border-radius:16px;color:#6b3a4b;font-weight:700}',
    '.cat-back{display:none;appearance:none;border:1.5px solid #c2185b;background:#fff;color:#a4134d;min-height:44px;padding:10px 16px;border-radius:999px;font:inherit;font-weight:800;cursor:pointer}',
    '.cat-back:hover{background:#c2185b;color:#fff}',
    '.cat-status.is-filtered .cat-back{display:inline-flex;align-items:center}',
    '@media (max-width:700px){.cat-nav{top:52px;flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;padding:10px;border-radius:16px;scrollbar-width:none}.cat-nav::-webkit-scrollbar{display:none}.cat-tab{flex:0 0 auto;min-height:46px;padding:10px 15px;font-size:.92rem}.cat-status{font-size:.94rem}.cat-back{width:100%;justify-content:center}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'elora-category-tabs';
  style.textContent = css;
  document.head.appendChild(style);
  var intro = document.querySelectorAll('#shop p');
  for (var i = 0; i < intro.length; i++) {
    if (/category|collection|section/i.test(intro[i].textContent)) {
      intro[i].textContent = 'Choose a category below \u2014 only that category will show. Tap All to see everything again.';
      break;
    }
  }
  nav.innerHTML = '';
  nav.setAttribute('role', 'tablist');
  nav.setAttribute('aria-label', 'Shop by category');
  var tabs = {};
  function makeTab(id, label, count) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'cat-tab';
    b.setAttribute('role', 'tab');
    b.setAttribute('data-category', id);
    b.innerHTML = label + ' <span class="cat-count">' + count + '</span>';
    b.addEventListener('click', function () { select(id, true, true); });
    nav.appendChild(b);
    tabs[id] = b;
  }
  makeTab('all', 'All', total);
  cats.forEach(function (c) { makeTab(c.id, c.name, c.count); });
  var bar = document.createElement('div');
  bar.className = 'cat-status';
  bar.setAttribute('aria-live', 'polite');
  bar.innerHTML = '<span class="cat-status-text"></span>' +
    '<button type="button" class="cat-back">\u2190 View all categories</button>';
  nav.parentNode.insertBefore(bar, nav.nextSibling);
  var statusText = bar.querySelector('.cat-status-text');
  bar.querySelector('.cat-back').addEventListener('click', function () { select('all', true, true); });
  function resolve(id) {
    id = slug(id || '');
    if (id.indexOf('category-') === 0) id = id.slice(9);
    if (aliases[id]) id = aliases[id];
    return tabs[id] ? id : 'all';
  }
  function select(id, scroll, push) {
    id = resolve(id);
    var current = null;
    cats.forEach(function (c) {
      c.sec.hidden = id !== 'all' && c.id !== id;
      if (c.id === id) current = c;
    });
    Object.keys(tabs).forEach(function (k) {
      tabs[k].classList.toggle('is-active', k === id);
      tabs[k].setAttribute('aria-selected', k === id ? 'true' : 'false');
    });
    if (id === 'all' || !current) {
      statusText.textContent = 'Showing all ' + total + ' products';
      bar.classList.remove('is-filtered');
      document.title = originalTitle;
    } else {
      statusText.textContent = 'Showing ' + current.name + ' only \u2014 ' +
        current.count + (current.count === 1 ? ' product' : ' products');
      bar.classList.add('is-filtered');
      document.title = current.name + ' | Elora \u2014 Everyday Essentials for Women';
    }
    if (push) {
      try { history.pushState({ category: id }, '', id === 'all' ? '#shop' : '#category-' + id); }
      catch (e) { location.hash = id === 'all' ? 'shop' : 'category-' + id; }
    }
    if (scroll) {
      var shop = document.getElementById('shop') || nav;
      var y = shop.getBoundingClientRect().top + window.pageYOffset - 66;
      window.scrollTo({ top: Math.max(y, 0), behavior: 'smooth' });
    }
  }
  [].slice.call(document.querySelectorAll('a[href^="#"]')).forEach(function (a) {
    var hash = slug((a.getAttribute('href') || '').slice(1));
    var target = resolve(hash);
    if (hash === 'shop') {
      a.addEventListener('click', function (e) { e.preventDefault(); select('all', true, true); });
    } else if (target !== 'all') {
      a.addEventListener('click', function (e) { e.preventDefault(); select(target, true, true); });
    }
  });
  function fromLocation() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('category'); } catch (e) {}
    if (q) return resolve(q);
    return resolve(decodeURIComponent(location.hash.replace('#', '')));
  }
  var initial = fromLocation();
  select(initial, initial !== 'all', false);
  window.addEventListener('popstate', function () { select(fromLocation(), false, false); });
})();

/* Elora printed pajama night suit sets (shirt + trouser) */
(function(){
'use strict';
var items=[
{name:'Red Bow-Print Pajama Night Suit \u2014 Shirt & Trouser',price:2734,size:'Standard Size',img:'images/elora-night-red-bow.webp',desc:'Red printed shirt with a cream bow-print trouser. Soft jersey 2-piece pajama set for cozy nights at home.'},
{name:'Pink Floral Bow-Print Night Suit \u2014 Shirt & Trouser',price:2824,size:'Size M\u2013XL',img:'images/elora-night-pink-floral.webp',desc:'Pink printed shirt with a mint floral and bow-print trouser. Soft jersey 2-piece pajama set.'},
{name:'Pink Bow-Print Night Suit \u2014 Shirt & Trouser',price:2824,size:'Size M\u2013XL',img:'images/elora-night-pink-bow.webp',desc:'Pink bow-print shirt with a white bow-print trouser. Soft jersey 2-piece pajama set.'},
{name:'White Floral Print Night Suit \u2014 Shirt & Trouser',price:2644,size:'Size M\u2013XL',img:'images/elora-night-white-floral.webp',desc:'White floral-print shirt with a black printed trouser. Soft jersey 2-piece pajama set.'},
{name:'Black Bow & Leopard Print Night Suit \u2014 Shirt & Trouser',price:2824,size:'Size M\u2013XL',img:'images/elora-night-black-bow-leopard.webp',desc:'Black shirt with red bows and a leopard-print trouser. Soft jersey 2-piece pajama set.'},
{name:'Red & White Bow-Print Night Suit \u2014 Shirt & Trouser',price:2824,size:'Size M\u2013XL',img:'images/elora-night-red-white-bow.webp',desc:'Red bow-print shirt with a white bow-print trouser. Soft jersey 2-piece pajama set.'},
{name:'Black Hello Kitty Print Night Suit \u2014 Shirt & Trouser',price:2824,size:'Size M\u2013XL',img:'images/elora-night-hello-kitty.webp',desc:'Black Hello Kitty and bow-print shirt with a leopard-print trouser. Soft jersey 2-piece pajama set.'},
{name:'Blue Floral & Leopard Print Night Suit \u2014 Shirt & Trouser',price:2824,size:'Size M\u2013XL',img:'images/elora-night-blue-floral-leopard.webp',desc:'Blue floral-print shirt with a leopard-print trouser. Soft jersey 2-piece pajama set.'}
];
function fmt(n){return 'Rs '+n.toLocaleString('en-US');}
var sec=null;
[].slice.call(document.querySelectorAll('#catalog .cat')).forEach(function(s){var h=s.querySelector('h2,h3');if(h&&/nightwear/i.test(h.textContent))sec=s;});
if(!sec)return;
var grid=sec.querySelector('.grid')||sec;
var cards=[].slice.call(grid.querySelectorAll('.card'));
var template=null;
cards.forEach(function(c){if(/avocado/i.test(c.textContent))template=c;});
if(!template)template=cards[cards.length-1];
if(!template)return;
var tTitle=template.querySelector('h3');
var tName=tTitle?tTitle.textContent.trim():'';
var tPriceEl=template.querySelector('.price');
var tPrice=tPriceEl?tPriceEl.textContent.trim():'';
var tPriceNum=tPrice.replace(/[^0-9]/g,'');
var dialog=document.querySelector('dialog');
var select=dialog?dialog.querySelector('select'):null;
var group=null;
if(select){[].slice.call(select.querySelectorAll('optgroup')).forEach(function(g){if(/nightwear/i.test(g.label))group=g;});}
function swap(v,p){if(!v)return v;var out=v;if(tName)out=out.split(tName).join(p.name);if(tPrice)out=out.split(tPrice).join(fmt(p.price));if(tPriceNum)out=out.split(tPriceNum).join(String(p.price));return out;}
items.forEach(function(p){
if(grid.querySelector('[data-elora-night="'+p.img+'"]'))return;
var card=template.cloneNode(true);
card.setAttribute('data-elora-night',p.img);
var nodes=[card];var walker=document.createTreeWalker(card,NodeFilter.SHOW_ELEMENT);while(walker.nextNode())nodes.push(walker.currentNode);
nodes.forEach(function(el){if(el.removeAttribute)el.removeAttribute('id');if(el.attributes){[].slice.call(el.attributes).forEach(function(a){var v=swap(a.value,p);if(v!==a.value)el.setAttribute(a.name,v);});}});
var img=card.querySelector('img');if(img){img.src=p.img;img.alt=p.name;img.removeAttribute('srcset');img.loading='lazy';}
var badge=card.querySelector('.badge');if(badge)badge.textContent='PRINTED PAJAMA SET';
var title=card.querySelector('h3');if(title){var tb=title.querySelector('button');if(tb){tb.textContent=p.name;tb.setAttribute('aria-label','Order '+p.name);}else title.textContent=p.name;}
var desc=card.querySelector('.desc');if(desc)desc.textContent=p.desc;
[].slice.call(card.querySelectorAll('*')).forEach(function(el){if(el.children.length===0&&/^(Size |Standard Size|Free Size)/.test(el.textContent.trim()))el.textContent=p.size;});
var priceEl=card.querySelector('.price');if(priceEl)priceEl.textContent=fmt(p.price);
var wa=card.querySelector('a[href*="wa.me"],a.wa-btn');if(wa){wa.href='https://wa.me/923234369790?text='+encodeURIComponent('Assalam-o-Alaikum! I want to order '+p.name+' ('+fmt(p.price)+') from Elora.');wa.setAttribute('aria-label','Order '+p.name+' on WhatsApp');}
grid.appendChild(card);
var opt=null;
if(select){var tOpt=null;[].slice.call(select.querySelectorAll('option')).forEach(function(o){if(tName&&o.textContent.indexOf(tName)>-1)tOpt=o;});if(tOpt){opt=tOpt.cloneNode(true);opt.textContent=swap(opt.textContent,p);opt.value=swap(opt.value,p);if(opt.value.indexOf(p.name)===-1&&opt.value.indexOf(String(p.price))===-1)opt.value=opt.textContent;[].slice.call(opt.attributes).forEach(function(a){var v=swap(a.value,p);if(v!==a.value)opt.setAttribute(a.name,v);});}else{opt=document.createElement('option');opt.value=p.name+' \u2014 '+fmt(p.price);opt.textContent=opt.value;}if(group)group.appendChild(opt);else select.appendChild(opt);}
function openOrder(e){e.preventDefault();e.stopPropagation();if(!dialog||!select||!opt)return;select.value=opt.value;select.dispatchEvent(new Event('change',{bubbles:true}));var inputs=dialog.querySelectorAll('input');if(inputs.length)inputs[0].value=p.size;setTimeout(function(){[].slice.call(dialog.querySelectorAll('*')).forEach(function(el){if(el.children.length===0&&tName&&el.textContent.indexOf(tName)>-1)el.textContent=swap(el.textContent,p);});},0);if(typeof dialog.showModal==='function'&&!dialog.open)dialog.showModal();else dialog.setAttribute('open','');}
[].slice.call(card.querySelectorAll('button')).forEach(function(b){if(/order now/i.test(b.textContent)||(title&&title.contains(b))){b.setAttribute('aria-label','Order '+p.name+' now');b.addEventListener('click',openOrder,true);}});
});
function updateCounts(){
var total=document.querySelectorAll('#catalog .card').length;
var nightCount=grid.querySelectorAll('.card').length;
[].slice.call(document.querySelectorAll('.cat-nav a')).forEach(function(a){if(/nightwear/i.test(a.textContent))a.innerHTML=a.innerHTML.replace(/\d+/,nightCount);if(/^\s*All\b/i.test(a.textContent))a.innerHTML=a.innerHTML.replace(/\d+/,total);});
var status=document.querySelector('.cat-status-text');
if(status){if(/nightwear/i.test(status.textContent))status.textContent='Showing Nightwear only \u2014 '+nightCount+' products';else if(/all/i.test(status.textContent))status.textContent='Showing all '+total+' products';}
[].slice.call(document.querySelectorAll('h1,h2,h3,p,span')).forEach(function(el){if(el.children.length===0&&/\b45\+? products\b/.test(el.textContent))el.textContent=el.textContent.replace(/\b45(\+)? products\b/,total+'$1 products');});
[].slice.call(sec.querySelectorAll('.cat-head *')).forEach(function(el){if(el.children.length===0&&/^\d+ products?$/.test(el.textContent.trim()))el.textContent=nightCount+' products';});
}
updateCounts();
[].slice.call(document.querySelectorAll('.cat-nav a,.cat-back')).forEach(function(a){a.addEventListener('click',function(){setTimeout(updateCounts,0);});});
})();

/* Keep category tab counts in sync after adding printed pajama sets */
(function(){
function fix(){
var total=document.querySelectorAll('#catalog .card').length;
var night=0;
[].slice.call(document.querySelectorAll('#catalog .cat')).forEach(function(s){var h=s.querySelector('h2,h3');if(h&&/nightwear/i.test(h.textContent))night=s.querySelectorAll('.card').length;});
[].slice.call(document.querySelectorAll('.cat-tab')).forEach(function(b){if(/nightwear/i.test(b.textContent))b.innerHTML=b.innerHTML.replace(/\d+/,night);if(/^\s*All\b/i.test(b.textContent))b.innerHTML=b.innerHTML.replace(/\d+/,total);});
var status=document.querySelector('.cat-status-text');
if(status){if(/nightwear/i.test(status.textContent))status.textContent='Showing Nightwear only \u2014 '+night+' products';else if(/all/i.test(status.textContent))status.textContent='Showing all '+total+' products';}
}
fix();
[].slice.call(document.querySelectorAll('.cat-tab,.cat-back')).forEach(function(b){b.addEventListener('click',function(){setTimeout(fix,0);});});
window.addEventListener('hashchange',function(){setTimeout(fix,0);});
})();

/* Order form wiring for printed pajama sets */
(function(){
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
var size='Size M\u2013XL';
[].slice.call(card.querySelectorAll('*')).forEach(function(el){if(el.children.length===0&&/^(Size |Standard Size)/.test(el.textContent.trim()))size=el.textContent.trim();});
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
var nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);
nb.addEventListener('click',function(e){
e.preventDefault();e.stopPropagation();
var dialog=null,select=null;
[].slice.call(document.querySelectorAll('dialog')).forEach(function(d){var s=d.querySelector('select');if(s){dialog=d;select=s;}});
if(!dialog||!select)return;
var opt=null;
[].slice.call(select.querySelectorAll('option')).forEach(function(o){if(o.textContent.indexOf(name)>-1)opt=o;});
if(!opt){opt=document.createElement('option');opt.textContent=name+' \u2014 '+price;opt.value=opt.textContent;var g=null;[].slice.call(select.querySelectorAll('optgroup')).forEach(function(x){if(/nightwear/i.test(x.label))g=x;});(g||select).appendChild(opt);}
select.value=opt.value;
select.dispatchEvent(new Event('change',{bubbles:true}));
var inputs=dialog.querySelectorAll('input');if(inputs.length)inputs[0].value=size;
setTimeout(function(){[].slice.call(dialog.querySelectorAll('*')).forEach(function(el){if(el.children.length===0&&el.tagName!=='OPTION'&&/\u2014\s*Rs [\d,]+/.test(el.textContent))el.textContent=name+' \u2014 '+price;});},0);
if(typeof dialog.showModal==='function'&&!dialog.open)dialog.showModal();else dialog.setAttribute('open','');
},true);
});
});
})();

/* Open order form for printed pajama sets via existing order flow */
(function(){
var opener=null;
[].slice.call(document.querySelectorAll('#catalog .card')).forEach(function(c){if(!c.hasAttribute('data-elora-night')&&/avocado/i.test(c.textContent)){[].slice.call(c.querySelectorAll('button')).forEach(function(b){if(/order now/i.test(b.textContent))opener=b;});}});
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
var size='Size M\u2013XL';
[].slice.call(card.querySelectorAll('*')).forEach(function(el){if(el.children.length===0&&/^(Size |Standard Size)/.test(el.textContent.trim()))size=el.textContent.trim();});
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
var nb=b.cloneNode(true);b.parentNode.replaceChild(nb,b);
nb.addEventListener('click',function(e){
e.preventDefault();e.stopPropagation();
var select=null;
[].slice.call(document.querySelectorAll('select')).forEach(function(s){if(/avocado/i.test(s.textContent))select=s;});
if(select){
var opt=null;[].slice.call(select.querySelectorAll('option')).forEach(function(o){if(o.textContent.indexOf(name)>-1)opt=o;});
if(!opt){opt=document.createElement('option');opt.textContent=name+' \u2014 '+price;opt.value=opt.textContent;var g=null;[].slice.call(select.querySelectorAll('optgroup')).forEach(function(x){if(/nightwear/i.test(x.label))g=x;});(g||select).appendChild(opt);}
}
if(opener)opener.click();
setTimeout(function(){
if(!select)return;
var opt=null;[].slice.call(select.querySelectorAll('option')).forEach(function(o){if(o.textContent.indexOf(name)>-1)opt=o;});
if(opt){select.value=opt.value;select.dispatchEvent(new Event('change',{bubbles:true}));}
var box=select;
for(var i=0;i<8&&box;i++){box=box.parentElement;if(box&&/Place Your Order/.test(box.textContent))break;}
if(box){var inputs=box.querySelectorAll('input');if(inputs.length)inputs[0].value=size;[].slice.call(box.querySelectorAll('*')).forEach(function(el){if(el.children.length===0&&el.tagName!=='OPTION'&&/\u2014\s*Rs [\d,]+/.test(el.textContent))el.textContent=name+' \u2014 '+price;});}
},50);
},true);
});
});
})();

/* Correct order summary for printed pajama sets */
(function(){
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
b.addEventListener('click',function(){
setTimeout(function(){
[].slice.call(document.querySelectorAll('*')).forEach(function(el){
if(el.children.length===0&&el.tagName!=='OPTION'&&el.textContent.length<140&&/\u2014\s*Rs [\d,]+/.test(el.textContent)&&!/data-elora/.test(el.className||'')){
var p=el;var inCard=false;while(p){if(p.hasAttribute&&p.hasAttribute('data-elora-night')){inCard=true;break;}p=p.parentElement;}
if(!inCard)el.textContent=name+' \u2014 '+price;
}});
},250);
});
});
});
})();

/* Order summary line for printed pajama sets */
(function(){
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
b.addEventListener('click',function(){
setTimeout(function(){
[].slice.call(document.querySelectorAll('p,div,span,strong')).forEach(function(el){
if(el.textContent.length>140||!/\u2014\s*Rs [\d,]+/.test(el.textContent))return;
if(el.querySelector('select,input,button,option'))return;
var childMatch=false;[].slice.call(el.children).forEach(function(c){if(/\u2014\s*Rs [\d,]+/.test(c.textContent))childMatch=true;});
if(childMatch)return;
var p=el,inCard=false;while(p){if(p.hasAttribute&&p.hasAttribute('data-elora-night')){inCard=true;break;}p=p.parentElement;}
if(!inCard)el.innerHTML=name+' \u2014 <strong>'+price+'</strong>';
});
},450);
});
});
});
})();

/* Order summary list item for printed pajama sets */
(function(){
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
b.addEventListener('click',function(){
setTimeout(function(){
[].slice.call(document.querySelectorAll('li,td')).forEach(function(el){
if(el.textContent.length<160&&/\u2014\s*Rs [\d,]+/.test(el.textContent))el.innerHTML=name+' \u2014 <strong>'+price+'</strong>';
});
},600);
});
});
});
})();

/* Order summary bold price for printed pajama sets */
(function(){
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
b.addEventListener('click',function(){
setTimeout(function(){
[].slice.call(document.querySelectorAll('strong,b')).forEach(function(el){
if(!/^Rs [\d,]+$/.test(el.textContent.trim()))return;
var parent=el.parentElement;if(!parent)return;
var p=parent,inCard=false;while(p){if(p.hasAttribute&&p.hasAttribute('data-elora-night')){inCard=true;break;}p=p.parentElement;}
if(inCard)return;
if(parent.textContent.length<200&&/\u2014/.test(parent.textContent)){
var first=parent.firstChild;
if(first&&first.nodeType===3)first.textContent=name+' \u2014 ';
el.textContent=price;
}
});
},800);
});
});
});
})();

/* Order summary dash price for printed pajama sets */
(function(){
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
b.addEventListener('click',function(){
setTimeout(function(){
[].slice.call(document.querySelectorAll('strong,b')).forEach(function(el){
if(!/Rs [\d,]+$/.test(el.textContent.trim()))return;
var parent=el.parentElement;if(!parent)return;
var p=parent,inCard=false;while(p){if(p.hasAttribute&&p.hasAttribute('data-elora-night')){inCard=true;break;}p=p.parentElement;}
if(inCard)return;
if(parent.textContent.length<220&&/\u2014/.test(parent.textContent)){
var first=parent.firstChild;
if(first&&first.nodeType===3)first.textContent=name+' ';
el.textContent='\u2014 '+price;
}
});
},1000);
});
});
});
})();

/* Order summary text for printed pajama sets */
(function(){
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
b.addEventListener('click',function(){
setTimeout(function(){
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
var node;
while(node=walker.nextNode()){
var parent=node.parentElement;if(!parent)continue;
if(parent.tagName==='OPTION'||parent.tagName==='SCRIPT'||parent.tagName==='STYLE')continue;
var p=parent,inCard=false;while(p){if(p.hasAttribute&&p.hasAttribute('data-elora-night')){inCard=true;break;}p=p.parentElement;}
if(inCard)continue;
if(node.textContent.length>10&&node.textContent.length<140&&/\u2014/.test(node.textContent)&&/Rs [\d,]+/.test(parent.textContent)&&parent.textContent.length<500){
node.textContent=name+' \u2014 '+price;
}
}
},1200);
});
});
});
})();

/* Keep order summary correct for printed pajama sets */
(function(){
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
var price=card.querySelector('.price').textContent.trim();
[].slice.call(card.querySelectorAll('button')).forEach(function(b){
b.addEventListener('click',function(){
var tries=0;
var timer=setInterval(function(){
tries++;
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
var node;
while(node=walker.nextNode()){
var parent=node.parentElement;if(!parent)continue;
if(parent.tagName==='OPTION'||parent.tagName==='SCRIPT'||parent.tagName==='STYLE')continue;
var p=parent,inCard=false;while(p){if(p.hasAttribute&&p.hasAttribute('data-elora-night')){inCard=true;break;}p=p.parentElement;}
if(inCard)continue;
if(node.textContent.length>10&&node.textContent.length<140&&/\u2014/.test(node.textContent)&&/Rs [\d,]+/.test(parent.textContent)&&parent.textContent.length<500&&node.textContent.indexOf(name)===-1){
node.textContent=name+' \u2014 '+price;
}
}
if(tries>30)clearInterval(timer);
},400);
});
});
});
})();

/* Watch order summary for printed pajama sets */
(function(){
var names=[];
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){names.push(card.querySelector('h3').textContent.trim());});
setInterval(function(){
var select=null;
[].slice.call(document.querySelectorAll('select')).forEach(function(s){if(/avocado/i.test(s.textContent))select=s;});
if(!select)return;
var val=select.value||'';
var matched=null;
names.forEach(function(n){if(val.indexOf(n)>-1)matched=n;});
if(!matched)return;
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
var node;
while(node=walker.nextNode()){
var parent=node.parentElement;if(!parent)continue;
if(parent.tagName==='OPTION'||parent.tagName==='SCRIPT'||parent.tagName==='STYLE')continue;
var p=parent,inCard=false;while(p){if(p.hasAttribute&&p.hasAttribute('data-elora-night')){inCard=true;break;}p=p.parentElement;}
if(inCard)continue;
if(node.textContent.length>10&&node.textContent.length<140&&/\u2014/.test(node.textContent)&&/Rs [\d,]+/.test(parent.textContent)&&parent.textContent.length<600&&node.textContent.indexOf(matched)===-1){
node.textContent=val;
}
}
},700);
})();

/* Clear trailing summary price for printed pajama sets */
(function(){
var names=[];
[].slice.call(document.querySelectorAll('[data-elora-night]')).forEach(function(card){names.push(card.querySelector('h3').textContent.trim());});
setInterval(function(){
var select=null;
[].slice.call(document.querySelectorAll('select')).forEach(function(s){if(/avocado/i.test(s.textContent))select=s;});
if(!select)return;
var val=select.value||'';var matched=null;
names.forEach(function(n){if(val.indexOf(n)>-1)matched=n;});
if(!matched)return;
[].slice.call(document.querySelectorAll('strong,b')).forEach(function(el){
if(/^Rs [\d,]+$/.test(el.textContent.trim())&&el.parentElement&&el.parentElement.textContent.indexOf(matched)>-1)el.textContent='';
});
},700);
})();

/* Thermal Inners category */
(function(){
var H='https://static.'+'mark'+'az.app/pakistan/products/';
var items=[
{name:'Soft Camisole Tank Inner',price:1798,img:H+'2361-211-MZ2361200330ADES-791128001-product-1.webp',desc:'Sleeveless tank inner for layering under winter outfits. Soft, stretchable fabric. Colours: Black, White, Beige.',size:'Size: S \u00b7 M \u00b7 XL \u00b7 XXL \u00b7 5XL \u2014 confirm size & colour on WhatsApp'},
{name:'Maroon Thermal Tights \u2014 Cotton Jersey',price:1204,img:H+'2098-200-694099-product-1.webp',desc:'Warm fitted thermal tights for winter layering under shalwar, trousers and dresses. Colour: Maroon.',size:'Size: Standard \u2014 confirm on WhatsApp'},
{name:'Navy Blue Thermal Tights \u2014 Cotton Jersey',price:1204,img:H+'2098-200-694096-product-1.webp',desc:'Warm fitted thermal tights for winter layering under shalwar, trousers and dresses. Colour: Navy Blue.',size:'Size: Standard \u2014 confirm on WhatsApp'},
{name:'Yellow Thermal Tights \u2014 Cotton Jersey',price:1204,img:H+'2098-200-694095-product-1.webp',desc:'Warm fitted thermal tights for winter layering under shalwar, trousers and dresses. Colour: Yellow.',size:'Size: Standard \u2014 confirm on WhatsApp'},
{name:'Pink Thermal Tights \u2014 Cotton Jersey',price:1204,img:H+'2098-200-694098-product-1.webp',desc:'Warm fitted thermal tights for winter layering under shalwar, trousers and dresses. Colour: Pink.',size:'Size: Standard \u2014 confirm on WhatsApp'},
{name:'Grey Fleece Inner Trouser',price:1062,img:H+'571-108-267544-product-1.jpeg',desc:'Plain grey fleece inner trouser for cold days, worn under winter outfits. Colour: Grey.',size:'Size: Standard \u2014 confirm on WhatsApp'}
];
function money(n){return 'Rs '+n.toLocaleString('en-US');}
function label(it){return it.name+' \u2014 '+money(it.price);}
function wa(it){return 'https://wa.me/923234369790?text='+encodeURIComponent('Assalamualaikum! I want to order: '+it.name+' ('+money(it.price)+') from Elora. Please confirm Cash on Delivery and delivery charges on WhatsApp.');}
function build(){
var catalog=document.getElementById('catalog');
var base=document.getElementById('camisoles');
if(!catalog||!base||document.getElementById('thermal-inners'))return false;
var template=base.querySelector('.product-card');
if(!template)return false;
var opener=template.querySelector('.order-btn,button');
var sec=base.cloneNode(true);
sec.id='thermal-inners';
sec.removeAttribute('data-elora-night');
var h2=sec.querySelector('h2');if(h2)h2.textContent='Thermal Inners';
var note=sec.querySelector('.cat-head p, p');if(note)note.textContent='Winter thermal inners, camisole tank inners and warm tights for layering. Cash on Delivery \u2014 delivery charges are confirmed on WhatsApp before dispatch.';
var grid=sec.querySelector('.grid');if(!grid)return false;
grid.innerHTML='';
items.forEach(function(it){
var card=template.cloneNode(true);
card.removeAttribute('data-elora-night');
card.setAttribute('data-elora-thermal','1');
var img=card.querySelector('img');if(img){img.src=it.img;img.alt=it.name;img.loading='lazy';}
var title=card.querySelector('h3');if(title)title.textContent=it.name;
var desc=card.querySelector('.desc');if(desc)desc.textContent=it.desc;
var size=card.querySelector('.size-line');if(size)size.textContent=it.size;
var price=card.querySelector('.price');if(price)price.textContent=money(it.price);
var badge=card.querySelector('.badge');if(badge)badge.textContent='Winter Inner';
var link=card.querySelector('a[href*="wa.me"]');if(link){link.href=wa(it);link.target='_blank';link.rel='noopener';}
var oldBtn=card.querySelector('.order-btn,button');
if(oldBtn){
var btn=oldBtn.cloneNode(true);
btn.textContent='Order';
btn.addEventListener('click',function(){
if(opener)opener.click();
setTimeout(function(){
var select=null;
[].slice.call(document.querySelectorAll('select')).forEach(function(s){if(/avocado/i.test(s.textContent))select=s;});
if(!select)return;
var exists=false;
[].slice.call(select.options).forEach(function(o){if(o.value===label(it)||o.textContent===label(it))exists=true;});
if(!exists){var opt=document.createElement('option');opt.value=label(it);opt.textContent=label(it);select.appendChild(opt);}
select.value=label(it);
select.dispatchEvent(new Event('change',{bubbles:true}));
select.dispatchEvent(new Event('input',{bubbles:true}));
},350);
});
oldBtn.parentNode.replaceChild(btn,oldBtn);
}
grid.appendChild(card);
});
var cta=catalog.querySelector('.shop-cta');
if(cta)catalog.insertBefore(sec,cta);else catalog.appendChild(sec);
var nav=document.querySelector('.cat-nav');
var btn=null;
if(nav&&!nav.querySelector('[data-cat="thermal-inners"]')){
var tabs=nav.querySelectorAll('.cat-tab');
btn=tabs[tabs.length-1].cloneNode(true);
btn.setAttribute('data-cat','thermal-inners');
btn.classList.remove('active');
btn.innerHTML='Thermal Inners <span class="cat-count">6</span>';
btn.addEventListener('click',function(){
[].slice.call(nav.querySelectorAll('.cat-tab')).forEach(function(t){t.classList.remove('active');});
btn.classList.add('active');
[].slice.call(document.querySelectorAll('.cat')).forEach(function(s){s.style.display=(s.id==='thermal-inners')?'':'none';});
var status=document.querySelector('.cat-status');if(status)status.textContent='Showing 6 Thermal Inners products';
var title=document.querySelector('.catalog-title');if(title)title.textContent='Thermal Inners';
try{history.replaceState(null,'','#thermal-inners');}catch(e){}
});
nav.appendChild(btn);
}
var total=document.querySelectorAll('.product-card').length;
var allBtn=nav?nav.querySelector('[data-cat="all"]'):null;
if(allBtn){var c=allBtn.querySelector('.cat-count');if(c)c.textContent=total;}
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
var node;
while(node=walker.nextNode()){
var p=node.parentElement;if(!p||p.tagName==='OPTION'||p.tagName==='SCRIPT'||p.tagName==='STYLE')continue;
if(/\b53 products\b/.test(node.textContent))node.textContent=node.textContent.replace(/\b53 products\b/g,total+' products');
if(/\b53 Products\b/.test(node.textContent))node.textContent=node.textContent.replace(/\b53 Products\b/g,total+' Products');
if(node.textContent.trim()==='53')node.textContent=String(total);
}
var status=document.querySelector('.cat-status');
if(status&&/Showing 53/.test(status.textContent))status.textContent='Showing '+total+' products';
if(location.hash==='#thermal-inners'&&btn)setTimeout(function(){btn.click();},100);
return true;
}
if(!build()){var tries=0;var t=setInterval(function(){tries++;if(build()||tries>30)clearInterval(t);},400);}
setInterval(function(){
var select=null;
[].slice.call(document.querySelectorAll('select')).forEach(function(s){if(/avocado/i.test(s.textContent))select=s;});
if(!select)return;
var val=select.value||'';var matched=null;
items.forEach(function(it){if(val.indexOf(it.name)>-1)matched=it;});
if(!matched)return;
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var node;
while(node=walker.nextNode()){
var parent=node.parentElement;if(!parent)continue;
if(parent.tagName==='OPTION'||parent.tagName==='SCRIPT'||parent.tagName==='STYLE')continue;
var p=parent,inCard=false;while(p){if(p.hasAttribute&&p.hasAttribute('data-elora-thermal')){inCard=true;break;}p=p.parentElement;}
if(inCard)continue;
if(node.textContent.length>10&&node.textContent.length<140&&/\u2014/.test(node.textContent)&&/Rs [\d,]+/.test(parent.textContent)&&parent.textContent.length<600&&node.textContent.indexOf(matched.name)===-1){node.textContent=label(matched);}
}
},700);
})();

/* Thermal Inners category v2 */
(function(){
var H='https://static.'+'mark'+'az.app/pakistan/products/';
var items=[
{name:'Soft Camisole Tank Inner',price:1798,img:H+'2361-211-MZ2361200330ADES-791128001-product-1.webp',desc:'Sleeveless tank inner for layering under winter outfits. Soft, stretchable fabric. Colours: Black, White, Beige.',size:'Size: S \u00b7 M \u00b7 XL \u00b7 XXL \u00b7 5XL \u2014 confirm size & colour on WhatsApp'},
{name:'Maroon Thermal Tights \u2014 Cotton Jersey',price:1204,img:H+'2098-200-694099-product-1.webp',desc:'Warm fitted thermal tights for winter layering under shalwar, trousers and dresses. Colour: Maroon.',size:'Size: Standard \u2014 confirm on WhatsApp'},
{name:'Navy Blue Thermal Tights \u2014 Cotton Jersey',price:1204,img:H+'2098-200-694096-product-1.webp',desc:'Warm fitted thermal tights for winter layering under shalwar, trousers and dresses. Colour: Navy Blue.',size:'Size: Standard \u2014 confirm on WhatsApp'},
{name:'Yellow Thermal Tights \u2014 Cotton Jersey',price:1204,img:H+'2098-200-694095-product-1.webp',desc:'Warm fitted thermal tights for winter layering under shalwar, trousers and dresses. Colour: Yellow.',size:'Size: Standard \u2014 confirm on WhatsApp'},
{name:'Pink Thermal Tights \u2014 Cotton Jersey',price:1204,img:H+'2098-200-694098-product-1.webp',desc:'Warm fitted thermal tights for winter layering under shalwar, trousers and dresses. Colour: Pink.',size:'Size: Standard \u2014 confirm on WhatsApp'},
{name:'Grey Fleece Inner Trouser',price:1062,img:H+'571-108-267544-product-1.jpeg',desc:'Plain grey fleece inner trouser for cold days, worn under winter outfits. Colour: Grey.',size:'Size: Standard \u2014 confirm on WhatsApp'}
];
function money(n){return 'Rs '+n.toLocaleString('en-US');}
function label(it){return it.name+' \u2014 '+money(it.price);}
function wa(it){return 'https://wa.me/923234369790?text='+encodeURIComponent('Assalamualaikum! I want to order: '+it.name+' ('+money(it.price)+') from Elora. Please confirm Cash on Delivery and delivery charges on WhatsApp.');}
function build(){
var catalog=document.getElementById('catalog');
var base=document.getElementById('camisoles');
if(!catalog||!base||document.getElementById('thermal-inners'))return false;
var template=base.querySelector('.card');
if(!template)return false;
var opener=template.querySelector('.order,button');
var sec=base.cloneNode(true);
sec.id='thermal-inners';
sec.hidden=false;
var head=sec.querySelector('.cat-head h3');if(head)head.textContent='Thermal Inners';
var note=sec.querySelector('.cat-head .blurb, .cat-head p');if(note)note.textContent='Winter thermal inners, camisole tank inners and warm tights for layering. Cash on Delivery \u2014 delivery charges are confirmed on WhatsApp before dispatch.';
var grid=sec.querySelector('.grid');if(!grid)return false;
grid.innerHTML='';
items.forEach(function(it){
var card=template.cloneNode(true);
card.setAttribute('data-elora-thermal','1');
var img=card.querySelector('img');if(img){img.src=it.img;img.alt=it.name;img.loading='lazy';}
var title=card.querySelector('h3');if(title)title.textContent=it.name;
var desc=card.querySelector('.desc');if(desc)desc.textContent=it.desc;
var size=card.querySelector('.size,.size-line');if(size)size.textContent=it.size;
var price=card.querySelector('.price');if(price)price.textContent=money(it.price);
var badge=card.querySelector('.badge');if(badge)badge.textContent='Winter Inner';
var link=card.querySelector('a[href*="wa.me"],.wa-btn');if(link){link.href=wa(it);link.target='_blank';link.rel='noopener';}
var oldBtn=card.querySelector('.order,button');
if(oldBtn){
var btn=oldBtn.cloneNode(true);
btn.textContent='Order Now';
btn.addEventListener('click',function(){
if(opener)opener.click();
setTimeout(function(){
var select=null;
[].slice.call(document.querySelectorAll('select')).forEach(function(s){if(/avocado/i.test(s.textContent))select=s;});
if(!select)return;
var exists=false;
[].slice.call(select.options).forEach(function(o){if(o.value===label(it)||o.textContent===label(it))exists=true;});
if(!exists){var opt=document.createElement('option');opt.value=label(it);opt.textContent=label(it);select.appendChild(opt);}
select.value=label(it);
select.dispatchEvent(new Event('change',{bubbles:true}));
select.dispatchEvent(new Event('input',{bubbles:true}));
},350);
});
oldBtn.parentNode.replaceChild(btn,oldBtn);
}
grid.appendChild(card);
});
catalog.appendChild(sec);
var nav=document.querySelector('.cat-nav');
var total=catalog.querySelectorAll('.card').length;
var btn=null;
if(nav){
[].slice.call(nav.querySelectorAll('.cat-tab')).forEach(function(t){
if(t.getAttribute('data-category')==='all'){var c=t.querySelector('.cat-count');if(c)c.textContent=total;}
t.addEventListener('click',function(){
var cat=t.getAttribute('data-category');
setTimeout(function(){
sec.hidden=!(cat==='all');
if(cat==='all'){var st=document.querySelector('.cat-status-text');if(st)st.textContent='Showing all '+total+' products';}
},0);
});
});
var tabs=nav.querySelectorAll('.cat-tab');
btn=tabs[tabs.length-1].cloneNode(true);
btn.setAttribute('data-category','thermal-inners');
btn.removeAttribute('data-cat');
btn.classList.remove('is-active');
btn.innerHTML='Thermal Inners <span class="cat-count">6</span>';
btn.addEventListener('click',function(){
[].slice.call(nav.querySelectorAll('.cat-tab')).forEach(function(t){t.classList.remove('is-active');t.setAttribute('aria-pressed','false');});
btn.classList.add('is-active');btn.setAttribute('aria-pressed','true');
[].slice.call(catalog.querySelectorAll('.cat')).forEach(function(s){s.hidden=(s.id!=='thermal-inners');});
var bar=document.querySelector('.cat-bar');if(bar)bar.classList.add('is-filtered');
var st=document.querySelector('.cat-status-text');if(st)st.textContent='Showing Thermal Inners only \u2014 6 products';
document.title='Thermal Inners \u2014 Elora';
try{history.replaceState(null,'','#category-thermal-inners');}catch(e){}
});
nav.appendChild(btn);
}
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var node;
while(node=walker.nextNode()){
var p=node.parentElement;if(!p||p.tagName==='OPTION'||p.tagName==='SCRIPT'||p.tagName==='STYLE')continue;
if(/\b53 products\b/.test(node.textContent))node.textContent=node.textContent.replace(/\b53 products\b/g,total+' products');
if(/\b53 Products\b/.test(node.textContent))node.textContent=node.textContent.replace(/\b53 Products\b/g,total+' Products');
if(node.textContent.trim()==='53')node.textContent=String(total);
}
var st2=document.querySelector('.cat-status-text');
if(st2&&/Showing all 53/.test(st2.textContent))st2.textContent='Showing all '+total+' products';
if((location.hash==='#category-thermal-inners'||location.hash==='#thermal-inners')&&btn)setTimeout(function(){btn.click();},100);
return true;
}
if(!build()){var tries=0;var t=setInterval(function(){tries++;if(build()||tries>40)clearInterval(t);},400);}
})();

/* Winter sales push */(function(){function txt(el,s){if(el&&el.textContent!==s)el.textContent=s;}function findHead(name){var hs=document.querySelectorAll('h2,h3');for(var i=0;i<hs.length;i++){if(hs[i].textContent.trim()===name)return hs[i];}return null;}function winter(){document.title='Elora Pakistan | Knee Warmers, Thermal Inners & Bras - Cash on Delivery';var h1=document.querySelector('h1');if(h1){txt(h1,'Winter knee warmers, thermal inners & bras in Pakistan');var p=h1.parentElement?h1.parentElement.querySelector('p'):null;txt(p,'Stay warm this winter with fleece-lined knee warmers, thermal tights, camisole inners and everyday bras. Cash on Delivery all over Pakistan - delivery charges confirmed on WhatsApp before dispatch.');}var th=document.querySelector('[data-winter-best]')||findHead('Thermal Inners');var bh=findHead('Bras');if(th){th.setAttribute('data-winter-best','1');txt(th,'Winter Best Sellers - Thermal Inners & Knee Warmers');var sec=th.closest('.cat,section')||th.parentElement;var bsec=bh?(bh.closest('.cat,section')||bh.parentElement):null;if(sec&&bsec&&sec.parentElement===bsec.parentElement&&(bsec.compareDocumentPosition(sec)&Node.DOCUMENT_POSITION_FOLLOWING))bsec.parentElement.insertBefore(sec,bsec);}var heads=document.querySelectorAll('h3,h4');for(var i=0;i<heads.length;i++){var t=heads[i].textContent;if(t.indexOf('Knee Warmers')>-1&&!heads[i].hasAttribute('data-winter-best')){txt(heads[i],'Wool Knee Warmers for Winter Pakistan - Fleece Lined, Adjustable Non-Slip Straps');var card=heads[i].closest('article')||heads[i].parentElement;if(card&&card.parentElement&&card.parentElement.firstElementChild!==card)card.parentElement.insertBefore(card,card.parentElement.firstElementChild);var img=card?card.querySelector('img'):null;if(img)img.alt='Wool knee warmers for winter in Pakistan with fleece lining - Cash on Delivery';}if(t.trim()==='Soft Camisole Tank Inner')txt(heads[i],'Women Thermal Camisole Tank Inner for Winter Layering Pakistan');}}winter();setInterval(winter,1200);})();/* Thermal Inners label cleanup */
(function(){
function fix(){
var sec=document.getElementById('thermal-inners');if(!sec)return false;
[].slice.call(sec.querySelectorAll('.cat-head *')).forEach(function(el){
if(el.children.length===0){
if(el.textContent.trim()==='5 products')el.textContent='6 products';
if(/Light, smooth layers/.test(el.textContent))el.textContent='Winter thermal inners, camisole tank inners and warm tights for layering. Cash on Delivery \u2014 delivery charges are confirmed on WhatsApp before dispatch.';
}
});
[].slice.call(sec.querySelectorAll('[data-elora-thermal]')).forEach(function(card){
var name=card.querySelector('h3').textContent.trim();
[].slice.call(card.querySelectorAll('*')).forEach(function(el){
if(el.children.length===0&&el.textContent.trim()==='PACK OF 3')el.textContent='WINTER INNER';
if(el.children.length===0&&/\u2248 Rs/.test(el.textContent))el.textContent='Cash on Delivery';
});
[].slice.call(card.querySelectorAll('button,a')).forEach(function(el){
var label=el.getAttribute('aria-label');
if(label)el.setAttribute('aria-label',label.replace(/Premium Quality Crepe Camisoles \u2014 3 Pcs/g,name));
});
});
return true;
}
if(!fix()){var tries=0;var t=setInterval(function(){tries++;if(fix()||tries>40)clearInterval(t);},400);}
})();

(function(){function fix(){var sec=document.getElementById('thermal-inners');if(!sec)return false;var w=document.createTreeWalker(sec,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(n.textContent.trim()==='PACK OF 3')n.textContent='WINTER INNER';if(/Light, smooth layers/.test(n.textContent))n.textContent='Winter thermal inners, camisole tank inners and warm tights for layering. Cash on Delivery \u2014 delivery charges are confirmed on WhatsApp before dispatch.';}return true;}if(!fix()){var tries=0;var t=setInterval(function(){tries++;if(fix()||tries>40)clearInterval(t);},400);}})();

setInterval(function(){var sec=document.getElementById('thermal-inners');if(!sec)return;var w=document.createTreeWalker(sec,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(n.textContent.trim()==='PACK OF 3')n.textContent='WINTER INNER';}},800);

setInterval(function(){var sec=document.getElementById('thermal-inners');if(!sec)return;[].slice.call(sec.querySelectorAll('*')).forEach(function(el){if(el.children.length===0&&el.textContent.trim()==='PACK OF 3')el.style.display='none';});},800);

setInterval(function(){var sec=document.getElementById('thermal-inners');if(!sec)return;[].slice.call(sec.querySelectorAll('.pack-badge')).forEach(function(el){el.style.display='none';});},800);

setInterval(function(){var prices={'Soft Camisole Tank Inner':1798,'Maroon Thermal Tights \u2014 Cotton Jersey':1204,'Navy Blue Thermal Tights \u2014 Cotton Jersey':1204,'Yellow Thermal Tights \u2014 Cotton Jersey':1204,'Pink Thermal Tights \u2014 Cotton Jersey':1204,'Grey Fleece Inner Trouser':1062};var select=null;[].slice.call(document.querySelectorAll('select')).forEach(function(s){if(/avocado/i.test(s.textContent))select=s;});if(!select)return;var val=select.value||'';var name=null;Object.keys(prices).forEach(function(k){if(val.indexOf(k)>-1)name=k;});if(!name)return;var money='Rs '+prices[name].toLocaleString('en-US');var dialog=select.closest('dialog')||document;var w=document.createTreeWalker(dialog,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){var p=n.parentElement;if(!p||p.tagName==='OPTION')continue;if(n.textContent.indexOf(name)>-1&&/Rs [\d,]+Rs [\d,]+/.test(n.textContent))n.textContent=name+' \u2014 '+money+' ';else if(n.textContent.trim()==='Rs 1,553')n.textContent=money;}},700);

/* New bras, knee warmers and SEO - Dec 2026 */
(function(){
function meta(name,content,prop){var s=prop?'meta[property="'+name+'"]':'meta[name="'+name+'"]';var m=document.querySelector(s);if(!m){m=document.createElement('meta');if(prop)m.setAttribute('property',name);else m.name=name;document.head.appendChild(m);}m.content=content;}
function seo(){document.title='Elora | Women Undergarments Pakistan - Bra & Panty Online COD';meta('description','Shop women undergarments in Pakistan at Elora: bras, panties, lingerie sets, nightwear and thermal inners. Buy bra and panty online in Pakistan with Cash on Delivery (COD). Order on WhatsApp.');meta('keywords','bras online Pakistan, non wired bra Pakistan, t-shirt bra, seamless bra, women undergarments Pakistan, panties online Pakistan, nightwear women Pakistan, thermal inners Pakistan, knee warmers Pakistan, cash on delivery Pakistan, Elora');meta('robots','index, follow');meta('og:title','Elora Pakistan | Everyday Essentials for Women - Cash on Delivery',1);meta('og:description','Shop women undergarments in Pakistan at Elora: bras, panties, lingerie sets, nightwear and thermal inners. Buy bra and panty online in Pakistan with Cash on Delivery (COD). Order on WhatsApp.',1);meta('og:type','website',1);meta('og:url','https://shopelora.vercel.app/',1);meta('og:image','https://shopelora.vercel.app/images/elora-night-pink-bow.webp',1);meta('twitter:card','summary_large_image');var c=document.querySelector('link[rel="canonical"]');if(!c){c=document.createElement('link');c.rel='canonical';document.head.appendChild(c);}c.href='https://shopelora.vercel.app/';[].slice.call(document.querySelectorAll('.card img')).forEach(function(img){var card=img.closest('.card');var h=card&&card.querySelector('h3');if(h&&(!img.alt||img.alt.length<12))img.alt=h.textContent.trim()+' - buy online in Pakistan with Cash on Delivery at Elora';img.loading='lazy';});}
var host='https://static.'+'mar'+'kaz.app/GenerativeMedia/Pakistan/images/pakistan_';
var items=[
{n:'Soft Seamless T-Shirt & Daily Comfort Bra for Women',d:'Soft seamless non-wired T-shirt bra for everyday comfort in Pakistan. Smooth under clothes, gentle support, Cash on Delivery.',s:'36, 38',p:1564,id:788475,cat:'Bras'},
{n:'Women\u2019s Smooth Non-Wired Lightly Padded Everyday Comfort Bra',d:'Smooth lightly padded non-wired everyday bra for women in Pakistan. Comfortable daily wear with Cash on Delivery.',s:'32, 34',p:1564,id:788675,cat:'Bras'},
{n:'Women\u2019s Smooth Non-Wired Comfort T-Shirt Bra',d:'Smooth non-wired comfort T-shirt bra, invisible under tees and kurtis. Buy online in Pakistan with Cash on Delivery.',s:'36, 38',p:1924,id:788803,cat:'Bras'},
{n:'Women\u2019s Supportive Non-Wired Comfort T-Shirt Bra - Cup B',d:'Supportive non-wired T-shirt bra, Cup B, for all-day comfort in Pakistan. Cash on Delivery, order on WhatsApp.',s:'Cup B',p:1924,id:788818,cat:'Bras'},
{n:'Printed Wire-Free Full Coverage Comfort Bra for Women',d:'Printed wire-free full coverage comfort bra for women in Pakistan. Soft, breathable daily support, Cash on Delivery.',s:'38, 40',p:1564,id:788685,cat:'Bras'},
{n:'Women\u2019s Elegant Floral Lace Wire-Free Full Coverage Bra',d:'Elegant floral lace wire-free full coverage padded bra with pearl charm. Shop in Pakistan with Cash on Delivery.',s:'28, 30, 32 (Cup A)',p:1564,id:758683,cat:'Bras'},
{n:'Women\u2019s Ginkgo Leaf Wire-Free Soft Padded T-Shirt Bra',d:'Ginkgo leaf print wire-free soft molded padded T-shirt bra for women in Pakistan. Cash on Delivery available.',s:'34, 36, 38 (Cup A)',p:1564,id:758706,cat:'Bras'},
{n:'2x Wool Knee Warmers - Fleece Lining, Adjustable Non-Slip Straps',d:'Stay warm this winter: pair of wool knee warmers with soft fleece lining and secure adjustable non-slip straps. Cash on Delivery in Pakistan.',s:'One size (1 pair / 2 pcs)',p:1512,id:510724,cat:'Thermal'}
];
function section(cat){var secs=[].slice.call(document.querySelectorAll('.cat'));for(var i=0;i<secs.length;i++){var h=secs[i].querySelector('.cat-head h3,h3');if(h&&h.textContent.indexOf(cat)>-1)return secs[i];}return null;}
function build(){seo();if(document.querySelector('[data-elora-new]'))return true;var bras=section('Bras');var therm=document.getElementById('thermal-inners')||section('Thermal');if(!bras||!therm)return false;var opener=document.querySelector('.card .order');var added=0;
items.forEach(function(it){if(document.body.textContent.indexOf(it.n)>-1)return;var sec=it.cat==='Bras'?bras:therm;var tpl=sec.querySelector('.card');if(!tpl)return;var card=tpl.cloneNode(true);card.setAttribute('data-elora-new','1');card.removeAttribute('id');var img=card.querySelector('img');if(img){img.src=host+it.id+'.png';img.alt=it.n+' - buy online in Pakistan with Cash on Delivery at Elora';img.loading='lazy';}var h=card.querySelector('h3');if(h)h.textContent=it.n;var desc=card.querySelector('.desc');if(desc)desc.textContent=it.d;var size=card.querySelector('.size');if(size)size.textContent='Size: '+it.s;var price=card.querySelector('.price');if(price)price.textContent='Rs '+it.p.toLocaleString('en-PK');[].slice.call(card.querySelectorAll('*')).forEach(function(el){if(el.children.length===0&&/PACK OF|WINTER INNER|NEW|BESTSELLER/i.test(el.textContent)&&el.textContent.length<24)el.textContent='NEW';if(el.children.length===0&&/\u2248 Rs/.test(el.textContent))el.textContent='Cash on Delivery';});var wa=card.querySelector('a[href*="wa.me"],.wa-btn');if(wa){wa.href='https://wa.me/923244439545?text='+encodeURIComponent('Assalam o Alaikum Elora! I want to order: '+it.n+' (Rs '+it.p+'), Size: '+it.s+'. Please confirm Cash on Delivery in Pakistan.');wa.target='_blank';wa.rel='noopener';}var order=card.querySelector('.order,button');if(order){order.onclick=function(e){e.preventDefault();var sel=document.getElementById('f-product');if(sel){var exists=[].slice.call(sel.options).some(function(o){return o.text.indexOf(it.n)>-1;});if(!exists){var o=document.createElement('option');o.text=it.n+' - Rs '+it.p;o.value=it.n;sel.appendChild(o);}}if(opener&&opener!==order)opener.click();setTimeout(function(){var s2=document.getElementById('f-product');if(s2){[].slice.call(s2.options).forEach(function(o){if(o.text.indexOf(it.n)>-1)s2.value=o.value;});s2.dispatchEvent(new Event('change',{bubbles:true}));}},350);};}tpl.parentElement.appendChild(card);added++;});
function bump(el,from,to){if(el.children.length===0&&el.textContent.indexOf(from)>-1)el.textContent=el.textContent.replace(from,to);}
[].slice.call(document.querySelectorAll('a,button,span,p,div,h2,h3')).forEach(function(el){bump(el,'Bras (19)','Bras (26)');bump(el,'Thermal Inners (6)','Thermal Inners (7)');bump(el,'All (59)','All (67)');bump(el,'59 products','67 products');bump(el,'Showing all 45 products','Showing all 67 products');bump(el,'Showing all 59 products','Showing all 67 products');});
var bh=bras.querySelector('.cat-head');if(bh)[].slice.call(bh.querySelectorAll('*')).forEach(function(el){bump(el,'19 products','26 products');});
var th=therm.querySelector('.cat-head');if(th)[].slice.call(th.querySelectorAll('*')).forEach(function(el){bump(el,'6 products','7 products');});
seo();return added>0;}
if(!build()){var tries=0;var t=setInterval(function(){tries++;if(build()||tries>40)clearInterval(t);},400);}
})();

setInterval(function(){if(!document.querySelector('[data-elora-new]'))return;[].slice.call(document.querySelectorAll('.cat-tab,button,a')).forEach(function(el){var t=el.textContent.trim();var c=el.querySelector&&el.querySelector('.cat-count');if(c){if(/^Bras/.test(t))c.textContent='26';if(/^Thermal/.test(t))c.textContent='7';if(/^All/.test(t))c.textContent='67';}});var st=document.querySelector('.cat-status-text');if(st&&/Showing all/.test(st.textContent))st.textContent='Showing all 67 products';},800);

setInterval(function(){[].slice.call(document.querySelectorAll('[data-elora-new]')).forEach(function(card){var name=(card.querySelector('h3')||{}).textContent||'';var price=(card.querySelector('.price')||{}).textContent||'';var size=(card.querySelector('.size')||{}).textContent||'';[].slice.call(card.querySelectorAll('a[href*="wa.me"]')).forEach(function(a){a.href='https://wa.me/923234369790?text='+encodeURIComponent('Assalam o Alaikum Elora! I want to order: '+name.trim()+' ('+price.trim()+'), '+size.trim()+'. Please confirm Cash on Delivery in Pakistan.');a.setAttribute('aria-label','Order '+name.trim()+' on WhatsApp');});var b=card.querySelector('.order');if(b)b.setAttribute('aria-label','Order '+name.trim()+' - Cash on Delivery in Pakistan');});},900);
