/* Portfolio category tabs + full Behance design list.
   Keeps the existing cards and design; adds the remaining Behance
   projects, category tabs and a show-more limit so the section
   does not turn into one long scroll. All work is presented the
   same way, grouped only by type: apps, websites, dashboards. */
(function () {
  'use strict';
  var CDN = 'https://mir-s3-cdn-cf.behance.net/projects/808/';
  var GALLERY = 'https://www.behance.net/gallery/';
  var NEW_PROJECTS = [
    ['GlowKart — Beauty App', 'Mobile App', 'app', 'Skincare shopping flow with a shade finder, routine builder and easy re-order.', '260288737/GlowKartBeautyAppUIUXConceptDesign', '764063260288737.Y3JvcCwxMDA3LDc4OCwxOTcsMA.jpg'],
    ['FreshMart — Grocery App', 'Mobile App', 'app', 'Grocery browsing, a smart basket and slot-based delivery checkout.', '260288467/FreshMartGroceryAppUIUXConceptDesign', '203fb9260288467.Y3JvcCwxNDcyLDExNTIsMjg4LDA.jpg'],
    ['SalonStyle — Salon Booking App', 'Mobile App', 'app', 'Service menu, stylist picker and appointment booking in a few taps.', '260243635/SalonStyle-Salon-Booking-App-UI-Design-(Concept)', '67f0da260243635.Y3JvcCwxNDcyLDExNTIsMCww.jpg'],
    ['DriveRent — Car Rental App', 'Mobile App', 'app', 'Car search, price comparison and booking with clear pickup details.', '260243827/DriveRent-Car-Rental-App-UI-Design-(Concept)', '0e2c39260243827.Y3JvcCwxNDcyLDExNTIsMCww.jpg'],
    ['TaskFlow — Productivity App', 'Mobile App', 'app', 'Tasks, priorities and daily planning with a calm, focused home screen.', '260243913/TaskFlow-Productivity-App-UI-Design-(Concept)', '1493c1260243913.Y3JvcCwxNDcyLDExNTIsMCww.jpg'],
    ['AgriFresh — Farm Market App', 'Mobile App', 'app', 'Farm-to-home produce marketplace with farmer stories and seasonal picks.', '260243987/AgriFresh-Farm-Market-App-UI-Design-(Concept)', 'f10cf9260243987.Y3JvcCwxNDcyLDExNTIsMCww.jpg'],
    ['HomeNest — Real Estate Website', 'Website', 'web', 'Property search, filters and detail pages designed to book site visits.', '260288807/HomeNestRealEstateWebsiteUIUXConceptDesign', '52dc9f260288807.Y3JvcCwxNDcyLDExNTIsMjg4LDA.jpg'],
    ['EventBook — Event Tickets Website', 'Website', 'web', 'Event discovery, seat selection and a fast ticket checkout flow.', '260243577/EventBook-Event-Ticket-Website-UI-Design-(Concept)', 'ecff10260243577.Y3JvcCwxNDcyLDExNTIsMCww.jpg'],
    ['RecipeBox — Recipe Website', 'Website', 'web', 'Recipe discovery with ingredients, steps and a cook-mode friendly layout.', '260243871/RecipeBox-Recipe-Website-UI-Design-(Concept)', '74f9a7260243871.Y3JvcCwxNDcyLDExNTIsMCww.jpg'],
    ['CasaDecor — Interior Website', 'Website', 'web', 'Interior collections and room ideas in a warm, editorial layout.', '260244019/CasaDecor-Interior-Website-UI-Design-(Concept)', '8564e0260244019.Y3JvcCwxNDcyLDExNTIsMCww.jpg'],
    ['LogiTrack — Logistics Dashboard', 'Dashboard', 'dashboard', 'Shipment tracking, fleet status and alerts in one operations view.', '260288865/LogiTrackLogisticsDashboardUIUXConceptDesign', '1df91f260288865.Y3JvcCwxNDcyLDExNTIsMjg4LDA.jpg'],
    ['CryptoDash — Crypto Dashboard', 'Dashboard', 'dashboard', 'Portfolio, live prices and market movers in a clear dark dashboard.', '260243945/CryptoDash-Crypto-Dashboard-UI-Design-(Concept)', '5e2a75260243945.Y3JvcCwxNDcyLDExNTIsMCww.jpg']
  ];
  var EXISTING = {'Nexora AI':'web','Forkful':'app','PayWise':'app','CareNest':'app','Wanderly':'app','Pixora':'web','Advance Wallet':'app','Game Dashboard':'dashboard','Multis Cloud':'web'};
  var LABELS = {app:'Mobile App', web:'Website', dashboard:'Dashboard'};
  var TABS = [['all','All designs'],['app','Mobile apps'],['web','Websites'],['dashboard','Dashboards']];
  var PAGE_SIZE = 6;
  function cleanCard(card) {
    var label = LABELS[card.dataset.category] || 'Design';
    Array.prototype.forEach.call(card.querySelectorAll('span'), function (span, idx) {
      if (idx === 0) { span.textContent = label; return; }
      if (/concept|real work/i.test(span.textContent)) span.textContent = 'Case Study';
    });
    var desc = card.querySelector('p');
    if (desc) {
      desc.textContent = desc.textContent
        .replace(/\s+concept\b/gi, '')
        .replace(/\bconcept\s+/gi, '')
        .replace(/\s{2,}/g, ' ');
    }
  }
  function init() {
    var section = document.querySelector('#work, #portfolio, #projects');
    if (!section) {
      var hs = document.querySelectorAll('h2');
      for (var i = 0; i < hs.length; i++) {
        if (/featured|selected work|portfolio/i.test(hs[i].textContent)) { section = hs[i].closest('section') || hs[i].parentElement; break; }
      }
    }
    if (!section || section.dataset.portfolioTabs) return;
    var cards = Array.prototype.filter.call(section.querySelectorAll('a'), function (a) { return a.querySelector('img') && a.querySelector('h3'); });
    if (!cards.length) return;
    section.dataset.portfolioTabs = 'ready';
    var grid = cards[0].parentElement;
    cards.forEach(function (card) {
      var title = card.querySelector('h3').textContent.trim();
      var key = Object.keys(EXISTING).filter(function (n) { return title.indexOf(n) === 0; })[0];
      card.dataset.category = key ? EXISTING[key] : 'app';
      cleanCard(card);
    });
    NEW_PROJECTS.forEach(function (p) {
      var card = cards[0].cloneNode(true);
      card.href = GALLERY + p[4]; card.target = '_blank'; card.rel = 'noopener noreferrer';
      card.dataset.category = p[2]; card.removeAttribute('id');
      card.setAttribute('aria-label', p[0] + ' — view the full case study on Behance');
      var img = card.querySelector('img');
      img.src = CDN + p[5]; img.alt = p[0] + ' UI design cover'; img.loading = 'lazy'; img.removeAttribute('srcset');
      card.querySelector('h3').textContent = p[0];
      var desc = card.querySelector('p'); if (desc) desc.textContent = p[3];
      var tags = ['UI/UX','Figma','Case Study'], ti = 0;
      Array.prototype.forEach.call(card.querySelectorAll('span'), function (span, idx) {
        if (idx === 0) { span.textContent = p[1]; return; }
        if (/view|case study/i.test(span.textContent)) { span.textContent = 'View on Behance \u2197'; return; }
        span.textContent = tags[ti++ % tags.length];
      });
      grid.appendChild(card); cards.push(card);
    });
    var style = document.createElement('style');
    style.textContent =
      '.pf-tabs{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center;margin:0 auto 1.4rem;max-width:56rem}' +
      '.pf-tab{appearance:none;cursor:pointer;font:inherit;font-weight:600;font-size:.95rem;color:inherit;background:rgba(127,127,180,.10);border:1px solid rgba(127,127,180,.35);border-radius:999px;padding:.55rem 1.05rem;display:inline-flex;align-items:center;gap:.5rem;transition:all .2s ease}' +
      '.pf-tab:hover{transform:translateY(-1px);border-color:rgba(139,92,246,.7)}' +
      '.pf-tab:focus-visible{outline:3px solid rgba(139,92,246,.55);outline-offset:2px}' +
      '.pf-tab[aria-selected="true"]{background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;border-color:transparent;box-shadow:0 10px 24px rgba(99,70,246,.35)}' +
      '.pf-count{font-size:.75rem;font-weight:700;line-height:1;padding:.28rem .5rem;border-radius:999px;background:rgba(127,127,180,.22)}' +
      '.pf-tab[aria-selected="true"] .pf-count{background:rgba(255,255,255,.25)}' +
      '.pf-meta{text-align:center;opacity:.75;font-size:.92rem;margin:0 0 1.6rem}' +
      '.pf-actions{display:flex;flex-wrap:wrap;gap:.8rem;justify-content:center;margin-top:2rem}' +
      '.pf-btn{cursor:pointer;font:inherit;font-weight:600;color:inherit;text-decoration:none;background:transparent;border:1px solid rgba(127,127,180,.45);border-radius:999px;padding:.7rem 1.4rem;transition:all .2s ease}' +
      '.pf-btn:hover{border-color:rgba(139,92,246,.8);transform:translateY(-1px)}' +
      '@keyframes pfIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
      '.pf-in{animation:pfIn .45s ease both}' +
      '@media (prefers-reduced-motion:reduce){.pf-in{animation:none}.pf-tab,.pf-btn{transition:none}}';
    document.head.appendChild(style);
    Array.prototype.forEach.call(section.querySelectorAll('p'), function (p) {
      if (/concept explorations|real client/i.test(p.textContent) && !p.closest('a')) {
        p.textContent = cards.length + ' designs across mobile apps, websites and dashboards. Pick a category to explore without endless scrolling; each card opens its full case study.';
      }
    });
    var tabBar = document.createElement('div');
    tabBar.className = 'pf-tabs'; tabBar.setAttribute('role','tablist');
    tabBar.setAttribute('aria-label','Portfolio categories');
    var meta = document.createElement('p');
    meta.className = 'pf-meta'; meta.setAttribute('aria-live','polite');
    var actions = document.createElement('div'); actions.className = 'pf-actions';
    var moreBtn = document.createElement('button');
    moreBtn.type = 'button'; moreBtn.className = 'pf-btn';
    var behanceBtn = document.createElement('a');
    behanceBtn.className = 'pf-btn'; behanceBtn.href = 'https://www.behance.net/lalitraghav1';
    behanceBtn.target = '_blank'; behanceBtn.rel = 'noopener noreferrer';
    behanceBtn.textContent = 'All projects on Behance \u2197';
    actions.appendChild(moreBtn); actions.appendChild(behanceBtn);
    grid.parentNode.insertBefore(tabBar, grid);
    grid.parentNode.insertBefore(meta, grid);
    grid.parentNode.insertBefore(actions, grid.nextSibling);
    var active = 'all', expanded = false, tabButtons = {};
    function countFor(cat) { return cards.filter(function (c) { return cat === 'all' || c.dataset.category === cat; }).length; }
    function render() {
      var matching = cards.filter(function (c) { return active === 'all' || c.dataset.category === active; });
      var visible = expanded ? matching : matching.slice(0, PAGE_SIZE);
      cards.forEach(function (card) {
        var show = visible.indexOf(card) !== -1;
        card.style.display = show ? '' : 'none';
        if (show) { card.style.opacity = '1'; card.classList.remove('pf-in'); void card.offsetWidth; card.classList.add('pf-in'); }
      });
      TABS.forEach(function (t) { tabButtons[t[0]].setAttribute('aria-selected', t[0] === active ? 'true' : 'false'); });
      meta.textContent = 'Showing ' + visible.length + ' of ' + matching.length + ' designs';
      if (matching.length > PAGE_SIZE) {
        moreBtn.style.display = '';
        moreBtn.textContent = expanded ? 'Show less' : 'Show all ' + matching.length + ' designs';
      } else { moreBtn.style.display = 'none'; }
    }
    function select(cat, focus) {
      active = cat; expanded = false; render();
      if (focus) tabButtons[cat].focus();
      try {
        var url = new URL(window.location.href);
        if (cat === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', cat);
        window.history.replaceState(null, '', url);
      } catch (e) {}
    }
    TABS.forEach(function (tab, index) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'pf-tab'; btn.setAttribute('role','tab');
      btn.appendChild(document.createTextNode(tab[1]));
      var count = document.createElement('span');
      count.className = 'pf-count'; count.textContent = countFor(tab[0]);
      btn.appendChild(count);
      btn.addEventListener('click', function () { select(tab[0], false); });
      btn.addEventListener('keydown', function (ev) {
        var next = null;
        if (ev.key === 'ArrowRight') next = TABS[(index + 1) % TABS.length][0];
        if (ev.key === 'ArrowLeft') next = TABS[(index - 1 + TABS.length) % TABS.length][0];
        if (next) { ev.preventDefault(); select(next, true); }
      });
      tabButtons[tab[0]] = btn; tabBar.appendChild(btn);
    });
    moreBtn.addEventListener('click', function () {
      expanded = !expanded; render();
      if (!expanded) section.scrollIntoView({behavior:'smooth'});
    });
    try {
      var wanted = new URL(window.location.href).searchParams.get('category');
      if (wanted && tabButtons[wanted]) active = wanted;
    } catch (e) {}
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
