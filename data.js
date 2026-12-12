/* =====================================================================
   DATA VIDEO (diatur manual oleh admin di file ini)
   Dipakai oleh index.html (kartu) dan player.html (halaman putar).

   Field tiap video:
     slug      : id unik tanpa spasi, dipakai di link player.html?id=SLUG
     title     : judul
     img       : gambar cover (path / URL). Kosongkan kalau belum ada
     bio       : ringkasan singkat
     model     : nama model, atau slug dari lovely.js (boleh array)  -> hanya di player,
                 juga jadi acuan video terkait (prioritas 1)
     region    : negara / wilayah
     genre     : string atau array
     tag       : array tag                                           -> hanya di player,
                 juga jadi acuan video terkait (prioritas 2, setelah model)
     date      : YYYY-MM-DD
     duration  : mis. "45:12"
     rate      : angka 0 - 5 (boleh desimal, mis. 4.5)
     favorite  : true / false -> kalau true, video masuk halaman Favorites + ikon hati di kartu
     recommended: true / false -> kalau true, kartu dapat ribbon hitam "Recommended"
     views     : jumlah view (angka, mis. 1) -> ikon mata di kartu & player
     src       : link video (mp4 / webm / YouTube / embed https). Boleh kosong
     buttons   : tombol custom [{ text, img, bg, url }]
                   img = ikon kecil (boleh kosong), bg = warna hex, url = tujuan
     comments  : komentar admin [{ author, date, text }]

   MODEL OTOMATIS: nama model yang kamu tulis di field `model` dan belum ada
   di lovely.js akan otomatis dibuat di lovely.html (lihat component/sync.js).
   Kalau mau datanya lengkap (foto, umur, dll), tambahkan di lovely.js dengan
   nama yang sama persis, maka yang di lovely.js yang dipakai.
   ===================================================================== */
const videoDatabase = [
  {
    slug: 'contoh-video-1',
    title: 'Contoh Video Pertama',
    img: '',
    bio: 'Short video summary. Replace this with your own notes about the video so it is easy to remember.',
    model: ['Contoh 1'],
    region: 'Japan',
    genre: ['Drama', 'Romance'],
    tag: ['favorit', 'hd', 'sub-indo'],
    date: '2026-12-10',
    duration: '45:12',
    rate: 4.5,
    views: 1,
    favorite: true,
    recommended: true,
    src: '',
    buttons: [
      { text: 'Source', img: '', bg: '#e94560', url: 'https://example.com' },
      { text: 'Subtitle', img: '', bg: '#0f3460', url: 'https://example.com/sub' }
    ],
    comments: [
      { author: 'Admin', date: '2026-12-10', text: 'Great storyline and the picture quality is excellent.' }
    ]
  },
  {
    slug: 'contoh-video-2',
    title: 'Contoh Video Kedua dengan Judul yang Cukup Panjang Sekali',
    img: '',
    bio: 'Notes for the second video. Long text is trimmed automatically on the card; the full text is on the player page.',
    model: ['Contoh 2', 'Contoh 3'],
    region: 'Korea',
    genre: 'Comedy',
    tag: ['new'],
    date: '2026-12-05',
    duration: '1:02:30',
    rate: 4,
    views: 128,
    favorite: false,
    recommended: false,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-3',
    title: 'Contoh Video Ketiga',
    img: '',
    bio: 'A foreign language learning video.',
    model: ['Contoh 3'],
    region: 'Thailand',
    genre: ['Education'],
    tag: ['learning'],
    date: '2026-11-28',
    duration: '18:40',
    rate: 3.5,
    views: 2450,
    favorite: true,
    recommended: true,
    src: '',
    buttons: [{ text: 'Notes', img: '', bg: '#f5a623', url: 'https://example.com/notes' }],
    comments: [
      { author: 'Admin', date: '2026-11-29', text: 'Good for listening practice.' },
      { author: 'Admin', date: '2026-12-01', text: 'Watched it again, still relevant.' }
    ]
  }
  ,
  {
    slug: 'contoh-video-4',
    title: 'Contoh Video Keempat',
    img: '',
    bio: 'Same model as the first video, so it appears at the top of related videos.',
    model: ['Contoh 1'],
    region: 'Japan',
    genre: ['Drama'],
    tag: ['new'],
    date: '2026-11-20',
    duration: '32:05',
    rate: 4.2,
    views: 56,
    favorite: false,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-5',
    title: 'Contoh Video Kelima',
    img: '',
    bio: 'Different model, but shares tags with the first video.',
    model: ['Contoh 4'],
    region: 'China',
    genre: ['Action'],
    tag: ['hd', 'favorit'],
    date: '2026-11-15',
    duration: '58:00',
    rate: 3.8,
    views: 9,
    favorite: false,
    src: '',
    buttons: [],
    comments: []
  }
];
