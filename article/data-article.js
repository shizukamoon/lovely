/* =====================================================================
   DATA ARTICLE (diatur manual oleh admin di file ini)
   Dipakai oleh article/article.html

   articleSettings.latestLimit : jumlah article terbaru yang tampil di halaman awal
                                 (article lama tetap bisa dibuka lewat link langsung)

   Field tiap article:
     slug     : id unik tanpa spasi, dipakai di link article.html#read=SLUG
     title    : judul
     date     : YYYY-MM-DD (dipakai untuk mengurutkan: terbaru di atas)
     img      : gambar cover (path / URL). Kosongkan kalau belum ada
     summary  : penjelasan singkat, tampil di halaman awal
     imgHref  : link saat gambar cover diklik (opsional)
     author   : nama penulis (opsional)
     content  : isi article, array blok:
                  "teks biasa"                    -> paragraf
                  { h: "Sub judul" }              -> heading
                  { img: "url", caption: "...", href: "https://..." }
                                                  -> gambar (caption & href opsional;
                                                     kalau href diisi, gambar bisa diklik)
                  { quote: "kutipan" }            -> kutipan
                  { list: ["a", "b", "c"] }       -> daftar poin
   ===================================================================== */
const articleSettings = { latestLimit: 6 };

const articleDatabase = [
  {
    slug: 'getting-started-with-lovely',
    title: 'Getting Started with lovely',
    date: '2026-12-10',
    img: '',
    summary: 'A quick tour of how the collection is organized: models, videos, categories, and the player page.',
    author: 'Admin',
    content: [
      'Welcome to lovely. This site is a personal collection built for learning and entertainment, kept neatly in one place.',
      { h: 'Models and videos' },
      'Every video is linked to one or more models. Click a model on the player page to see all of their videos, or open the profile for the full details.',
      { quote: 'A good collection is one you actually come back to.' },
      { h: 'Where to start' },
      { img: 'https://example.com/photo.jpg', caption: 'Click the image to open its link', href: 'https://example.com' },
      { list: ['Browse the featured models on the home page', 'Open Categories to explore by tag', 'Use the search bar to find anything quickly'] }
    ]
  },
  {
    slug: 'how-categories-work',
    title: 'How Categories Work',
    date: '2026-12-05',
    img: '',
    summary: 'Categories are built from the tags of each video. The most used tags appear first.',
    author: 'Admin',
    content: [
      'Categories are generated automatically from the tags you add to each video in the data file.',
      'The four most used tags appear in the Categories menu, and "See all" opens the complete list.'
    ]
  },
  {
    slug: 'tips-for-better-notes',
    title: 'Tips for Writing Better Video Notes',
    date: '2026-11-28',
    img: '',
    summary: 'Short, consistent notes make a collection far easier to search and revisit later.',
    author: 'Admin',
    content: [
      'Keep each note short and specific. One or two sentences about what stood out is enough.',
      { h: 'A simple checklist' },
      { list: ['Write what it is about', 'Add two or three useful tags', 'Rate it right away while it is fresh'] }
    ]
  },
  {
    slug: 'learning-languages-with-video',
    title: 'Learning Languages with Video',
    date: '2026-11-20',
    img: '',
    summary: 'Watching in the original language with subtitles is one of the most enjoyable ways to learn.',
    author: 'Admin',
    content: ['Start with subtitles in your own language, then switch to the original language subtitles, and finally try without any.']
  },
  {
    slug: 'building-a-watch-routine',
    title: 'Building a Watch Routine',
    date: '2026-11-12',
    img: '',
    summary: 'A small daily habit beats a long weekend binge when you want to actually remember what you watched.',
    author: 'Admin',
    content: ['Pick a fixed time, watch one video, and write one note. Consistency matters more than volume.']
  },
  {
    slug: 'why-ratings-matter',
    title: 'Why Ratings Matter',
    date: '2026-11-03',
    img: '',
    summary: 'A simple five-star rating helps you quickly find what was truly worth watching again.',
    author: 'Admin',
    content: ['Ratings turn a long list into a ranked shortlist. Be honest and keep the scale consistent.']
  },
  {
    slug: 'older-article-example',
    title: 'An Older Article (Not Shown on the Landing Page)',
    date: '2026-10-15',
    img: '',
    summary: 'Only the newest articles are listed, but older ones can still be opened by their direct link.',
    author: 'Admin',
    content: ['This article is older than the latest six, so it is hidden from the list but available at article.html#read=older-article-example.']
  }
];
