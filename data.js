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
    bio: 'Ringkasan singkat video. Ganti dengan catatan kamu tentang isi video ini supaya gampang diingat.',
    model: ['Contoh 1'],
    region: 'Japan',
    genre: ['Drama', 'Romance'],
    tag: ['favorit', 'hd', 'sub-indo'],
    date: '2026-12-10',
    duration: '45:12',
    rate: 4.5,
    views: 1,
    recommended: true,
    src: '',
    buttons: [
      { text: 'Sumber', img: '', bg: '#e94560', url: 'https://example.com' },
      { text: 'Subtitle', img: '', bg: '#0f3460', url: 'https://example.com/sub' }
    ],
    comments: [
      { author: 'Admin', date: '2026-12-10', text: 'Alur ceritanya enak, kualitas gambar bagus.' }
    ]
  },
  {
    slug: 'contoh-video-2',
    title: 'Contoh Video Kedua dengan Judul yang Cukup Panjang Sekali',
    img: '',
    bio: 'Catatan untuk video kedua. Teks panjang akan dipotong otomatis di kartu, lengkapnya ada di halaman player.',
    model: ['Contoh 2', 'Contoh 3'],
    region: 'Korea',
    genre: 'Comedy',
    tag: ['baru'],
    date: '2026-12-05',
    duration: '1:02:30',
    rate: 4,
    views: 128,
    recommended: false,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-3',
    title: 'Contoh Video Ketiga',
    img: '',
    bio: 'Video belajar bahasa asing.',
    model: ['Contoh 3'],
    region: 'Thailand',
    genre: ['Education'],
    tag: ['belajar'],
    date: '2026-11-28',
    duration: '18:40',
    rate: 3.5,
    views: 2450,
    recommended: true,
    src: '',
    buttons: [{ text: 'Catatan', img: '', bg: '#f5a623', url: 'https://example.com/notes' }],
    comments: [
      { author: 'Admin', date: '2026-11-29', text: 'Bagus buat latihan listening.' },
      { author: 'Admin', date: '2026-12-01', text: 'Sudah ditonton ulang, masih relevan.' }
    ]
  }
  ,
  {
    slug: 'contoh-video-4',
    title: 'Contoh Video Keempat',
    img: '',
    bio: 'Model sama dengan video pertama, jadi muncul paling atas di video terkait.',
    model: ['Contoh 1'],
    region: 'Japan',
    genre: ['Drama'],
    tag: ['baru'],
    date: '2026-11-20',
    duration: '32:05',
    rate: 4.2,
    views: 56,
    src: '',
    buttons: [],
    comments: []
  },
  {
    slug: 'contoh-video-5',
    title: 'Contoh Video Kelima',
    img: '',
    bio: 'Model beda, tapi punya tag yang sama dengan video pertama.',
    model: ['Contoh 4'],
    region: 'China',
    genre: ['Action'],
    tag: ['hd', 'favorit'],
    date: '2026-11-15',
    duration: '58:00',
    rate: 3.8,
    views: 9,
    src: '',
    buttons: [],
    comments: []
  }
];
