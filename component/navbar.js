// Komponen Navbar. Pakai: <div id="navbar"></div>
(function () {
  const root = document.getElementById('navbar');
  if (!root) return;

  root.outerHTML = `
  <nav class="navbar">
    <a class="nav-brand" href="index.html">lovely<span>.com</span></a>
    <div class="nav-right">
      <div class="nav-links" id="navLinks">
        <a href="index.html" data-nav="home">Home</a>
        <a href="lovely.html#home" data-nav="all">All Models</a>
        <a href="lovely.html#favorite" data-nav="fav"><i class="fa-solid fa-heart"></i> Favorites</a>
      </div>
      <button type="button" class="nav-icon nav-search" id="searchToggle" aria-label="Cari" title="Cari"><i class="fa-solid fa-magnifying-glass"></i></button>
      <div class="nav-auth" id="navAuth"></div>
      <button type="button" class="nav-icon nav-burger" id="navBurger" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
    </div>
        <div id="searchDropdown" class="search-dropdown" role="dialog" aria-label="Pencarian">
            <div class="search-box">
                <i class="fa-solid fa-magnifying-glass"></i>
                <input id="searchInput" type="text" placeholder="Cari nama, kota, studio, genre, bio..." autocomplete="off">
                <button type="button" id="searchClear" class="search-clear" aria-label="Hapus"><i class="fa-solid fa-xmark"></i></button>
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

  window.Navbar = {
    setActive(name) {
      links.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.dataset.nav === name));
    }
  };

        const getPhotoList = m => (m && m.photo ? [m.photo].flat() : []);
        let searchIndex = null;
        let searchHits = [];
        let searchActive = -1;

        const FIELD_LABELS = {
            name: 'Nama', region: 'Region', city: 'Kota', studio: 'Studio', bio: 'Bio',
            tags: 'Genre', languages: 'Bahasa', instagram: 'Instagram', twitter: 'X (Twitter)',
            birthday: 'Ulang tahun', bloodType: 'Gol. darah', debutYear: 'Tahun debut',
            age: 'Umur', height: 'Tinggi', weight: 'Berat', badge: 'Badge',
            altName: 'Nama alternatif', code: 'Code', date: 'Date', deskripsi: 'Deskripsi', ket: 'Ket', measurements: 'Ukuran', cupSize: 'Cup size', studioBadge: 'Badge studio'
        };
        const fieldLabel = k => FIELD_LABELS[k] || k;
        const normText = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

        function flattenEntries(value, key, out) {
            if (value === null || value === undefined) return;
            if (Array.isArray(value)) { value.forEach(v => flattenEntries(v, key, out)); return; }
            if (typeof value === 'object') {
                Object.keys(value).forEach(k => { if (k !== 'photo') flattenEntries(value[k], k, out); });
                return;
            }
            out.push({ key, text: String(value) });
        }

        function buildSearchIndex() {
            searchIndex = modelDatabase.map(m => {
                const entries = [];
                Object.keys(m).forEach(k => {
                    if (k === 'photo' || k === 'favorite') return;
                    // Dari tabel, hanya code, date, deskripsi, dan ket yang ikut dicari (URL tidak)
                    const value = k === 'dataTable' && Array.isArray(m[k])
                        ? m[k].map(({ code, date, deskripsi, ket }) => ({ code, date, deskripsi, ket }))
                        : m[k];
                    flattenEntries(value, k, entries);
                });
                entries.forEach(e => { e.norm = normText(e.text); });
                return { m, entries, blob: entries.map(e => e.norm).join(' | ') };
            });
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

        function runSearch() {
            const raw = searchInput.value;
            searchClear.classList.toggle('show', raw.length > 0);
            const tokens = normText(raw).split(/\s+/).filter(Boolean);
            searchActive = -1;

            if (!tokens.length) {
                searchHits = [];
                searchResults.innerHTML = '<div class="search-msg">Ketik kata kunci: nama, kota, studio, genre, bahasa, bio, dll.</div>';
                return;
            }
            if (typeof modelDatabase === 'undefined') { searchResults.innerHTML = '<div class="search-msg">Data (lovely.js) belum ditemukan.</div>'; return; }
            if (!searchIndex) buildSearchIndex();

            const hits = searchIndex
                .filter(i => tokens.every(t => i.blob.includes(t)))
                .map(i => {
                    const nameNorm = normText(i.m.name || '');
                    return { i, score: tokens.reduce((s, t) => s + (nameNorm.includes(t) ? 2 : 0), 0) };
                })
                .sort((a, b) => b.score - a.score);
            searchHits = hits.map(h => h.i);

            if (!searchHits.length) {
                searchResults.innerHTML = `<div class="search-msg">Tidak ada hasil untuk "${esc(raw)}"</div>`;
                return;
            }

            const LIMIT = 30;
            const items = searchHits.slice(0, LIMIT).map((i, idx) => {
                const m = i.m;
                const labels = [];
                i.entries.forEach(e => {
                    if (e.key === 'name' || e.key === 'slug') return;
                    if (tokens.some(t => e.norm.includes(t))) {
                        const l = fieldLabel(e.key);
                        if (!labels.includes(l)) labels.push(l);
                    }
                });
                const thumb = getPhotoList(m)[0] || '';
                const sub = [m.region, m.studio, m.city].filter(Boolean).map(esc).join(' • ');
                return `
                    <button type="button" class="search-item" data-idx="${idx}" data-slug="${esc(m.slug)}">
                        <img src="${esc(thumb)}" alt="" loading="lazy">
                        <div class="search-item-text">
                            <div class="search-item-name">${highlight(m.name || '', tokens)}</div>
                            <div class="search-item-sub">${sub}</div>
                            ${labels.length ? `<div class="search-item-match">Cocok di: ${esc(labels.join(', '))}</div>` : ''}
                        </div>
                    </button>`;
            }).join('');

            searchResults.innerHTML =
                `<div class="search-count">${searchHits.length} hasil${searchHits.length > LIMIT ? ` (menampilkan ${LIMIT} teratas)` : ''}</div>` + items;
        }

        function setSearchActive(idx) {
            const els = searchResults.querySelectorAll('.search-item');
            if (!els.length) return;
            searchActive = (idx + els.length) % els.length;
            els.forEach((el, k) => el.classList.toggle('active', k === searchActive));
            els[searchActive].scrollIntoView({ block: 'nearest' });
        }

        function openSearch() {
            links.classList.remove('open');
            searchDropdown.classList.add('open');
            searchToggle.classList.add('active');
            runSearch();
            searchInput.focus();
        }

        function closeSearch() {
            searchDropdown.classList.remove('open');
            searchToggle.classList.remove('active');
        }

        function selectSearchResult(slug) {
            closeSearch();
            location.href = 'lovely.html#model-' + slug;
        }

        searchToggle.addEventListener('click', () => {
            searchDropdown.classList.contains('open') ? closeSearch() : openSearch();
        });
        searchInput.addEventListener('input', runSearch);
        searchClear.addEventListener('click', () => { searchInput.value = ''; runSearch(); searchInput.focus(); });
        searchInput.addEventListener('keydown', e => {
            if (e.key === 'Escape') { closeSearch(); }
            else if (e.key === 'ArrowDown') { e.preventDefault(); setSearchActive(searchActive + 1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); setSearchActive(searchActive - 1); }
            else if (e.key === 'Enter') {
                const target = searchHits[searchActive >= 0 ? searchActive : 0];
                if (target) selectSearchResult(target.m.slug);
            }
        });
        searchResults.addEventListener('click', e => {
            const btn = e.target.closest('.search-item');
            if (btn) selectSearchResult(btn.dataset.slug);
        });
        document.addEventListener('click', e => {
            if (!searchDropdown.contains(e.target) && !searchToggle.contains(e.target)) closeSearch();
            if (!e.target.closest('.navbar')) links.classList.remove('open');
        });
})();
