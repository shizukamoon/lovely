// Sinkron model: setiap nama model yang ditulis di data.js otomatis
// masuk ke modelDatabase (lovely.js) kalau belum ada, jadi muncul di lovely.html.
// Muat SETELAH lovely.js dan data.js, SEBELUM script komponen lain.
(function () {
  if (typeof modelDatabase === 'undefined' || typeof videoDatabase === 'undefined') return;

  const list = v => (v === undefined || v === null || v === '') ? [] : [].concat(v);
  const key = s => String(s).trim().toLowerCase();
  const xml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Cari model berdasarkan slug, nama, atau altName
  function findModel(ref) {
    const k = key(ref);
    return modelDatabase.find(m =>
      m.slug === ref || m.slug === k || key(m.name) === k || list(m.altName).some(a => key(a) === k)
    ) || null;
  }
  window.findModel = findModel;

  function makeSlug(name) {
    let base = String(name).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (!base) { // nama non-latin
      let h = 0; for (const c of String(name)) h = (h * 31 + c.codePointAt(0)) >>> 0;
      base = 'model-' + h.toString(36);
    }
    let slug = base, n = 2;
    while (modelDatabase.some(m => m.slug === slug)) slug = base + '-' + n++;
    return slug;
  }

  function placeholder(name) {
    const ini = name.trim().split(/\s+/).slice(0, 2).map(w => [...w][0] || '').join('').toUpperCase();
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#1a1a2e"/><stop offset="1" stop-color="#e94560"/></linearGradient></defs>' +
      '<rect width="300" height="400" fill="url(#g)"/><text x="150" y="225" text-anchor="middle" font-family="Arial,sans-serif" ' +
      'font-weight="700" font-size="110" fill="#fff">' + xml(ini) + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // Kumpulkan model yang belum ada
  const missing = new Map();
  videoDatabase.forEach(v => list(v.model).forEach(ref => {
    const name = String(ref).trim();
    if (!name || findModel(name)) return;
    const k = key(name);
    if (!missing.has(k)) missing.set(k, { name, videos: [] });
    missing.get(k).videos.push(v);
  }));

  missing.forEach(({ name, videos }) => {
    const count = (arr) => {
      const c = {}; arr.forEach(x => { c[x] = (c[x] || 0) + 1; });
      return Object.keys(c).sort((a, b) => c[b] - c[a]);
    };
    const regions = count(videos.map(v => v.region).filter(Boolean));
    const genres = [...new Set(videos.flatMap(v => list(v.genre)))];

    modelDatabase.push({
      slug: makeSlug(name),
      name,
      auto: true,                       // dibuat otomatis dari data.js
      favorite: false,
      altName: [],
      badge: '',
      studioBadge: '',
      region: regions[0] || '-',
      city: '-',
      studio: '-',
      age: '-',
      birthday: '-',
      height: '-',
      weight: '-',
      measurements: '-',
      cupSize: '-',
      bloodType: '-',
      languages: [],
      debutYear: '-',
      tags: genres,
      bio: 'Profile created automatically from video data. Complete the details in lovely.js.',
      social: { instagram: '-', twitter: '-' },
      photo: [placeholder(name)],
      // Tabel diisi otomatis dari video yang memuat model ini
      dataTable: videos.map(v => ({
        code: v.slug,
        date: v.date || '',
        deskripsi: v.title || '',
        ket: list(v.genre).join(', '),
        img: v.img || '',
        link: 'player.html?id=' + encodeURIComponent(v.slug)
      }))
    });
  });
})();
