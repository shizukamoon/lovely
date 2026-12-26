// Komponen Navbar. Pakai: <div id="navbar"></div>
(function () {
  // Folder root situs (dihitung dari lokasi navbar.js), supaya link benar dari folder mana pun (mis. article/)
  const SCRIPT = document.currentScript;
  const BASE = SCRIPT && SCRIPT.src ? new URL('../', SCRIPT.src).href : '';
  const root = document.getElementById('navbar');
  if (!root) return;

  root.outerHTML = `
  <nav class="navbar">
    <a class="nav-brand" href="${BASE}index.html">lovely<span>.com</span></a>
    <div class="nav-right">
      <div class="nav-links" id="navLinks">
        <a href="${BASE}index.html" data-nav="home">Home</a>
        <div class="nav-cat" id="navCat" data-nav="categories">
          <button type="button" class="nav-cat-btn" id="navCatBtn" aria-haspopup="true" aria-expanded="false">Categories <i class="fa-solid fa-chevron-down"></i></button>
          <div class="cat-menu"><div class="cat-menu-inner" id="catMenu"></div></div>
        </div>
        <div class="nav-cat" id="navStudio" data-nav="studios">
          <button type="button" class="nav-cat-btn" id="navStudioBtn" aria-haspopup="true" aria-expanded="false">Studio <i class="fa-solid fa-chevron-down"></i></button>
          <div class="cat-menu"><div class="cat-menu-inner" id="studioMenu"></div></div>
        </div>
        <a href="${BASE}lovely.html#home" data-nav="all">All Models</a>
        <a href="${BASE}index.html#favorites" data-nav="fav"><i class="fa-solid fa-heart"></i> Favorites</a>
        <a href="${BASE}index.html#collections" data-nav="collections"><i class="fa-solid fa-layer-group"></i> Collections</a>
        <a href="${BASE}article/article.html" data-nav="article"><i class="fa-regular fa-newspaper"></i> Article</a>
      </div>
      <button type="button" class="nav-icon nav-search" id="searchToggle" aria-label="Search" title="Search"><i class="fa-solid fa-magnifying-glass"></i></button>
      <div class="nav-auth" id="navAuth"></div>
      <button type="button" class="nav-icon nav-burger" id="navBurger" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
    </div>
        <div id="searchDropdown" class="search-dropdown" role="dialog" aria-label="Search">
            <div class="search-box">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input id="searchInput" type="text" placeholder="Search models, videos, genre, tag..." autocomplete="off">
                <button type="button" id="searchClear" class="search-clear" aria-label="Clear"><i class="fa-solid fa-xmark"></i></button>
                <button type="button" id="searchGo" class="search-go">Search</button>
            </div>
            <div class="search-results" id="searchResults"></div>
        </div>
  </nav>`;

  const links = document.getElementById('navLinks');
  document.getElementById('navBurger').addEventListener('click', () => {
    document.getElementById('searchDropdown').classList.remove('open');
    document.getElementById('searchToggle').classList.remove('active');
    links.classList.toggle('open');
  });
  links.addEventListener('click', e => { if (e.target.closest('a')) links.classList.remove('open'); });

  const searchToggle = document.getElementById('searchToggle');
  const searchDropdown = document.getElementById('searchDropdown');
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  const searchResults = document.getElementById('searchResults');


  // =====================================================================
  // Mesin pencarian bersama (dropdown navbar + halaman hasil di index)
  // =====================================================================
  const list = v => (v === undefined || v === null || v === '') ? [] : [].concat(v);
  const normText = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const has = v => v !== undefined && v !== null && String(v).trim() !== '' && String(v).trim() !== '-';

  const MODEL_LABELS = {
    name: 'Name', region: 'Region', city: 'City', studio: 'Studio', bio: 'Bio',
    tags: 'Genre', languages: 'Languages', instagram: 'Instagram', twitter: 'X (Twitter)',
    birthday: 'Birthday', bloodType: 'Blood type', debutYear: 'Debut year',
    age: 'Age', height: 'Height', weight: 'Weight', badge: 'Badge',
    altName: 'Alt name', code: 'Code', date: 'Date', deskripsi: 'Description', ket: 'Note',
    measurements: 'Measurements', cupSize: 'Cup size', studioBadge: 'Studio badge'
  };
  const VIDEO_LABELS = {
    title: 'Title', bio: 'Bio', model: 'Model', studio: 'Studio', region: 'Region', genre: 'Genre',
    tag: 'Tag', date: 'Date', duration: 'Duration', comments: 'Comments'
  };

  function flatten(value, key, out) {
    if (value === null || value === undefined) return;
    if (Array.isArray(value)) { value.forEach(v => flatten(v, key, out)); return; }
    if (typeof value === 'object') {
      Object.keys(value).forEach(k => { if (k !== 'photo') flatten(value[k], k, out); });
      return;
    }
    out.push({ key, text: String(value) });
  }
  const finish = (entries, item) => {
    entries.forEach(e => { e.norm = normText(e.text); });
    return Object.assign(item, { entries, blob: entries.map(e => e.norm).join(' | ') });
  };

  let modelIdx = null, videoIdx = null;
  function buildModelIdx() {
    modelIdx = modelDatabase.map(m => {
      const entries = [];
      Object.keys(m).forEach(k => {
        if (k === 'photo' || k === 'favorite' || k === 'auto') return;
        const value = k === 'dataTable' && Array.isArray(m[k])
          ? m[k].map(({ code, date, deskripsi, ket }) => ({ code, date, deskripsi, ket }))
          : m[k];
        flatten(value, k, entries);
      });
      return finish(entries, { m });
    });
  }
  function buildVideoIdx() {
    videoIdx = videoDatabase.map(v => {
      const entries = [];
      ['title', 'bio', 'model', 'studio', 'region', 'genre', 'tag', 'date', 'duration'].forEach(k =>
        list(v[k]).forEach(x => entries.push({ key: k, text: String(x) })));
      list(v.comments).forEach(c => c && c.text && entries.push({ key: 'comments', text: String(c.text) }));
      return finish(entries, { v });
    });
  }

  function labelsFor(item, tokens, labelMap, skip) {
    const out = [];
    item.entries.forEach(e => {
      if (skip.includes(e.key)) return;
      if (tokens.some(t => e.norm.includes(t))) {
        const l = labelMap[e.key] || e.key;
        if (!out.includes(l)) out.push(l);
      }
    });
    return out;
  }
  const nameScore = (text, tokens) => { const n = normText(text || ''); return tokens.reduce((s, t) => s + (n.includes(t) ? 2 : 0), 0); };

  // query -> { tokens, models: [{m, labels}], videos: [{v, labels}] }
  function query(raw) {
    const tokens = normText(raw).split(/\s+/).filter(Boolean);
    const res = { tokens, models: [], videos: [] };
    if (!tokens.length) return res;

    if (typeof modelDatabase !== 'undefined') {
      if (!modelIdx) buildModelIdx();
      res.models = modelIdx
        .filter(i => tokens.every(t => i.blob.includes(t)))
        .map(i => ({ m: i.m, labels: labelsFor(i, tokens, MODEL_LABELS, ['name', 'slug']), score: nameScore(i.m.name, tokens) }))
        .sort((a, b) => b.score - a.score);
    }
    if (typeof videoDatabase !== 'undefined') {
      if (!videoIdx) buildVideoIdx();
      res.videos = videoIdx
        .filter(i => tokens.every(t => i.blob.includes(t)))
        .map(i => ({ v: i.v, labels: labelsFor(i, tokens, VIDEO_LABELS, ['title']), score: nameScore(i.v.title, tokens) }))
        .sort((a, b) => b.score - a.score || String(b.v.date || '').localeCompare(String(a.v.date || '')));
    }
    return res;
  }

  function highlight(text, tokens) {
    const n = normText(text);
    if (n.length !== text.length) return esc(text);
    const marks = new Array(text.length).fill(false);
    tokens.forEach(t => {
      let p = n.indexOf(t);
      while (p !== -1) {
        for (let k = p; k < p + t.length; k++) marks[k] = true;
        p = n.indexOf(t, p + t.length);
      }
    });
    let out = '', open = false;
    for (let k = 0; k < text.length; k++) {
      if (marks[k] && !open) { out += '<mark>'; open = true; }
      if (!marks[k] && open) { out += '</mark>'; open = false; }
      out += esc(text[k]);
    }
    if (open) out += '</mark>';
    return out;
  }

  // =====================================================================
  // Dropdown: klik hasil = langsung ke link. Enter / tombol Search = halaman hasil
  // =====================================================================
  const PREVIEW = 5;
  let activeIdx = -1;

  const modelHref = m => BASE + 'lovely.html#model-' + encodeURIComponent(m.slug);
  const videoHref = v => BASE + 'player.html?id=' + encodeURIComponent(v.slug);
  // path gambar relatif (mis. img/a.png) dihitung dari root situs, supaya jalan juga dari folder article/
  const absUrl = u => !u || /^([a-z][a-z0-9+.-]*:|\/)/i.test(u) ? u : BASE + u;
  const firstPhoto = m => absUrl((m && m.photo ? [m.photo].flat()[0] : '') || '');

  function modelItem(r, tokens) {
    const m = r.m, thumb = firstPhoto(m);
    const sub = [m.region, m.studio, m.city].filter(has).map(esc).join(' • ');
    return `<a class="search-item" href="${esc(modelHref(m))}">
      ${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy">` : '<span class="search-ph"></span>'}
      <div class="search-item-text">
        <div class="search-item-name">${highlight(m.name || '', tokens)}<span class="search-type">Model</span></div>
        ${sub ? `<div class="search-item-sub">${sub}</div>` : ''}
        ${r.labels.length ? `<div class="search-item-match">Matched in: ${esc(r.labels.join(', '))}</div>` : ''}
      </div></a>`;
  }
  function videoItem(r, tokens) {
    const v = r.v;
    const sub = [list(v.region).join(', '), list(v.genre).join(', '), v.date].filter(has).map(esc).join(' • ');
    return `<a class="search-item video" href="${esc(videoHref(v))}">
      ${v.img ? `<img src="${esc(absUrl(v.img))}" alt="" loading="lazy">` : '<span class="search-ph"></span>'}
      <div class="search-item-text">
        <div class="search-item-name">${highlight(v.title || '', tokens)}<span class="search-type video">Video</span></div>
        ${sub ? `<div class="search-item-sub">${sub}</div>` : ''}
        ${r.labels.length ? `<div class="search-item-match">Matched in: ${esc(r.labels.join(', '))}</div>` : ''}
      </div></a>`;
  }

  function renderDropdown() {
    const raw = searchInput.value;
    searchClear.classList.toggle('show', raw.length > 0);
    activeIdx = -1;
    const q = query(raw);

    if (!q.tokens.length) {
      searchResults.innerHTML = '<div class="search-msg">Type a keyword: model, title, region, genre, tag, etc.</div>';
      return;
    }
    const total = q.models.length + q.videos.length;
    if (!total) {
      searchResults.innerHTML = `<div class="search-msg">No results for "${esc(raw)}"</div>`;
      return;
    }
    let html = '';
    if (q.models.length) {
      html += `<div class="search-count">Models (${q.models.length})</div>` +
        q.models.slice(0, PREVIEW).map(r => modelItem(r, q.tokens)).join('');
    }
    if (q.videos.length) {
      html += `<div class="search-count">Videos (${q.videos.length})</div>` +
        q.videos.slice(0, PREVIEW).map(r => videoItem(r, q.tokens)).join('');
    }
    html += `<button type="button" class="search-all" id="searchAll">See all ${total} ${total === 1 ? 'result' : 'results'} <span>Enter</span></button>`;
    searchResults.innerHTML = html;
  }

  function setActive(idx) {
    const els = searchResults.querySelectorAll('.search-item');
    if (!els.length) return;
    activeIdx = (idx + els.length) % els.length;
    els.forEach((el, k) => el.classList.toggle('active', k === activeIdx));
    els[activeIdx].scrollIntoView({ block: 'nearest' });
  }

  function openSearch() {
    links.classList.remove('open');
    document.querySelectorAll('.nav-cat').forEach(n => n.classList.remove('open'));
    searchDropdown.classList.add('open');
    searchToggle.classList.add('active');
    renderDropdown();
    searchInput.focus();
  }
  function closeSearch() {
    searchDropdown.classList.remove('open');
    searchToggle.classList.remove('active');
  }

  // Enter / tombol Search: di index tampilkan hasil (SPA), di halaman lain pindah ke index
  function submitSearch() {
    const q = searchInput.value.trim();
    if (!q) { searchInput.focus(); return; }
    closeSearch();
    if (typeof window.onSearchSubmit === 'function') window.onSearchSubmit(q);
    else location.href = BASE + 'index.html#search=' + encodeURIComponent(q);
  }

  searchToggle.addEventListener('click', () => searchDropdown.classList.contains('open') ? closeSearch() : openSearch());
  searchInput.addEventListener('input', renderDropdown);
  searchClear.addEventListener('click', () => { searchInput.value = ''; renderDropdown(); searchInput.focus(); });
  document.getElementById('searchGo').addEventListener('click', submitSearch);
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIdx + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIdx - 1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      const items = searchResults.querySelectorAll('.search-item');
      if (activeIdx >= 0 && items[activeIdx]) items[activeIdx].click();  // dipilih dengan panah -> langsung ke link
      else submitSearch();
    }
  });
  searchResults.addEventListener('click', e => {
    if (e.target.closest('#searchAll')) submitSearch();
    else if (e.target.closest('.search-item')) closeSearch();   // link jalan seperti biasa
  });
  document.addEventListener('click', e => {
    if (!searchDropdown.contains(e.target) && !searchToggle.contains(e.target)) closeSearch();
    if (!e.target.closest('.navbar')) links.classList.remove('open');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });


  // =====================================================================
  // Categories: tag dari data.js, 4 terbanyak di dropdown + See all
  // =====================================================================
  // Taksonomi generik dari field video (tag / studio): hitung, urutkan, filter
  function makeTaxonomy(field, hashName, listHash) {
    const key = t => String(t).trim().toLowerCase();
    function all() {
      if (typeof videoDatabase === 'undefined') return [];
      const map = new Map();
      videoDatabase.forEach(v => {
        const seen = new Set();
        list(v[field]).forEach(t => {
          const name = String(t).trim(), k = key(name);
          if (!k || seen.has(k)) return;          // satu video dihitung sekali per nilai
          seen.add(k);
          const e = map.get(k) || { tag: name, count: 0 };
          e.count++; map.set(k, e);
        });
      });
      return [...map.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
    }
    const videosFor = tag => (typeof videoDatabase === 'undefined' ? [] : videoDatabase)
      .filter(v => list(v[field]).some(t => key(t) === key(tag)))
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const find = tag => all().find(x => key(x.tag) === key(tag)) || null;
    const href = tag => BASE + 'index.html#' + hashName + '=' + encodeURIComponent(tag);
    return { all, top: n => all().slice(0, n), videosFor, find, href, categoriesHref: BASE + 'index.html#' + listHash };
  }
  const SiteTags = makeTaxonomy('tag', 'tag', 'categories');
  const SiteStudios = makeTaxonomy('studio', 'studio', 'studios');

  // Dropdown navbar: 4 teratas + See all
  function buildMenu(tax, ids, prefix, emptyText) {
    const navEl = document.getElementById(ids.nav);
    const btn = document.getElementById(ids.btn);
    const menu = document.getElementById(ids.menu);
    if (typeof videoDatabase === 'undefined') { navEl.hidden = true; return; }

    const top = tax.top(4);
    if (!top.length) {
      const p = document.createElement('div'); p.className = 'cat-empty'; p.textContent = emptyText;
      menu.append(p);
    }
    top.forEach(({ tag, count }) => {
      const a = document.createElement('a');
      a.className = 'cat-item'; a.href = tax.href(tag);
      const name = document.createElement('span'); name.textContent = prefix + tag;
      const c = document.createElement('b'); c.textContent = count;
      a.append(name, c);
      menu.append(a);
    });
    const all = document.createElement('a');
    all.className = 'cat-all'; all.href = tax.categoriesHref;
    all.append('See all ');
    const arrow = document.createElement('i'); arrow.className = 'fa-solid fa-arrow-right';
    all.append(arrow);
    menu.append(all);

    const setOpen = open => { navEl.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = !navEl.classList.contains('open');
      document.querySelectorAll('.nav-cat.open').forEach(n => { if (n !== navEl) n.classList.remove('open'); });
      setOpen(willOpen); closeSearch();
    });
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', e => { if (!navEl.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }
  buildMenu(SiteTags, { nav: 'navCat', btn: 'navCatBtn', menu: 'catMenu' }, '#', 'No categories yet');
  buildMenu(SiteStudios, { nav: 'navStudio', btn: 'navStudioBtn', menu: 'studioMenu' }, '', 'No studios yet');

  window.Navbar = {
    setActive(name) {
      links.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === name));
    },
    setSearchValue(q) { searchInput.value = q; searchClear.classList.toggle('show', !!q); },
    closeSearch,
    base: BASE
  };
  window.SiteSearch = { query, highlight };
  window.SiteTags = SiteTags;
  window.SiteStudios = SiteStudios;
})();
