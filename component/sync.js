// Sinkron model: setiap nama model yang ditulis di data.js otomatis
// masuk ke modelDatabase (lovely.js) kalau belum ada, jadi muncul di lovely.html.
// Muat SETELAH lovely.js dan data.js, SEBELUM script komponen lain.
(function () {
  const SCRIPT = document.currentScript;
  const BASE = SCRIPT && SCRIPT.src ? new URL('../', SCRIPT.src).href : '';
  // Foto untuk model yang tidak ada di lovely.js (file milik kamu sendiri di folder img/)
  const UNKNOWN_IMG = BASE + 'img/unknown.webp';

  // Kalau unknown.webp tidak ketemu, coba ejaan lain: img/uknown.webp
  document.addEventListener('error', e => {
    const im = e.target;
    if (im && im.tagName === 'IMG' && /\/unknown\.webp(\?.*)?$/.test(im.src) && !im.dataset.unkTried) {
      im.dataset.unkTried = '1';
      im.src = im.src.replace('/unknown.webp', '/uknown.webp');
    }
  }, true);

  if (typeof modelDatabase === 'undefined' || typeof videoDatabase === 'undefined') return;

  const list = v => (v === undefined || v === null || v === '') ? [] : [].concat(v);
  const key = s => String(s).trim().toLowerCase();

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
    const regions = count(videos.flatMap(v => list(v.region)).filter(Boolean));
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
      photo: [UNKNOWN_IMG],
      dataTable: []   // diisi otomatis di bawah dari video yang memuat model ini
    });
  });

  // ---------------------------------------------------------------------
  // Data Table otomatis: semua video yang memuat model ini masuk ke tabelnya.
  // Kalau di lovely.js sudah ada baris dengan judul (deskripsi) yang sama,
  // baris buatanmu di lovely.js yang dipakai, baris otomatis dilewati.
  // ---------------------------------------------------------------------
  const norm = x => String(x || '').trim().toLowerCase();
  modelDatabase.forEach(m => {
    if (!Array.isArray(m.dataTable)) m.dataTable = [];
    const titles = new Set(m.dataTable.map(r => norm(r.deskripsi)).filter(Boolean));
    const codes = new Set(m.dataTable.map(r => norm(r.code)).filter(Boolean));
    videoDatabase.forEach(v => {
      if (!list(v.model).some(ref => findModel(ref) === m)) return;
      if (titles.has(norm(v.title)) || codes.has(norm(v.slug))) return;   // sudah kamu atur di lovely.js
      m.dataTable.push({
        code: v.slug,
        date: v.date || '',
        deskripsi: v.title || '',
        ket: list(v.genre).join(', '),
        img: v.img || '',
        link: 'player.html?id=' + encodeURIComponent(v.slug),
        auto: true
      });
    });
  });
})();
