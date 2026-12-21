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
    slug: 'adult-games-wishlist',
    title: 'Adult Games Wishlist',
    date: '2026-12-21',
    img: '../img/japan/games/adult-games-wishlist.webp',
    summary: 'A quick tour of how the collection is organized: models, videos, categories, and the player page.',
    author: 'Admin',
    content: [
      'Always chasing that "first-time playthrough" feeling.',
      { h: 'Alien Tenant Wants Horny Energy' },
      'A repair-shop owner takes in an alien who needs energy to fix her technology and return home.',
      { img: '../img/japan/games/Alien-Tenant-Wants-Horny-Energy.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/alien-tenant-wants-horny-energy-free-download/' },
      { quote: 'https://gogunlocked.com/alien-tenant-wants-horny-energy-free-download/' },
	  { h: 'IdolDays' },
      'A rookie producer discovers a rebellious aspiring idol with a talent for singing.',
      { img: '../img/japan/games/IdolDays.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/idoldays-free-download/' },
      { quote: 'https://gogunlocked.com/idoldays-free-download/' },
	  { h: 'Super Idol' },
      'Guide siblings through three years in the entertainment industry, shaping Luna’s rise through consequential choices.',
      { img: '../img/japan/games/Super-Idol.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/super-idol-free-download/' },
      { quote: 'https://gogunlocked.com/super-idol-free-download/' },
	  { h: 'Love X Crotch X GYM' },
      'Run a women-only gym while balancing its daily routines and a developing romance.',
      { img: '../img/japan/games/Love-X-Crotch-X-GYM.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/love-x-crotch-x-gym-free-download/' },
      { quote: 'https://gogunlocked.com/love-x-crotch-x-gym-free-download/' },
	  { h: 'A Dazzling Affair: Forbidden Trysts with a Coworker' },
      'Build project progress through mini-games as choices shape workplace relationships during the team’s final month.',
      { img: '../img/japan/games/A-Dazzling-Affair-Forbidden-Trysts-With-A-Coworker.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/a-dazzling-affair-forbidden-trysts-with-a-coworker-free-download/' },
      { quote: 'https://gogunlocked.com/a-dazzling-affair-forbidden-trysts-with-a-coworker-free-download/' },
	  { h: 'Whispered Promises ~ 14 Days of Love with Anna' },
      'Spend a spring break reconnecting with Anna, where each interaction can steer the relationship toward a different ending.',
      { img: '../img/japan/games/Whispered-Promises-14-Days-Of-Love-With-Anna.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/whispered-promises-14-days-of-love-with-anna-free-download/' },
      { quote: 'https://gogunlocked.com/whispered-promises-14-days-of-love-with-anna-free-download/' },
	  { h: 'Lust Island Village : Horny Waifus' },
      'Cook each woman’s favorite fish to advance her quests, then upgrade your gear to pursue rarer catches.',
      { img: '../img/japan/games/Lust-Island-Village-Horny-Waifus.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/lust-island-village-horny-waifus-free-download/' },
      { quote: 'https://gogunlocked.com/lust-island-village-horny-waifus-free-download/' },
	  { h: 'Ninki Seiyuu: How To Make A Pop Voice Actress' },
      'Follow two heroine routes through the work and relationships of voice actresses.',
      { img: '../img/japan/games/Ninki-Seiyuu-How-To-Make-A-Pop-Voice-Actress.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/ninki-seiyuu-how-to-make-a-pop-voice-actress-free-download/' },
      { quote: 'https://gogunlocked.com/ninki-seiyuu-how-to-make-a-pop-voice-actress-free-download/' },
	  { h: 'VillageRhapsody' },
      'Build a rural village through crop work, fishing, quests, and growing ties with its inhabitants.',
      { img: '../img/japan/games/VillageRhapsody.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/villagerhapsody-free-download/' },
      { h: 'Walkthrough' },
      { list: ['Illusion Bloom farming', 'Gold ore mining', 'Bulk potato scaling'] },
      { quote: 'https://gogunlocked.com/villagerhapsody-free-download/' },
	  { h: 'Condo Desires' },
      'Condo Desires is a casual RPG-simulation game developed by Naughty Narratives.',
      { img: '../img/japan/games/Condo-Desires.webp', caption: 'Click the image to open its link', href: 'https://rgmechanics.com/condo-desires-free-download/' },
      { quote: 'https://rgmechanics.com/condo-desires-free-download/' },
	  { h: 'Love in Login' },
      'Love in Login is a simulation game developed by Metacraft and Cometsoft.',
      { img: '../img/japan/games/Love-in-Login.webp', caption: 'Click the image to open its link', href: 'https://repacklab.com/love-in-login-free-download/' },
      { quote: 'https://repacklab.com/love-in-login-free-download/' },
	  { h: 'Slow living with Princess' },
      'Slow living with Princess is an indie simulation game developed by KADOKAWA and TSUKURITE.',
      { img: '../img/japan/games/Slow-living-with-Princess.webp', caption: 'Click the image to open its link', href: 'https://www.ryuugames.com/eng-slow-living-with-princess-early-access/' },
      { quote: 'https://www.ryuugames.com/eng-slow-living-with-princess-early-access/' },
	  { h: 'Cao Cao’s Ambition--A Harem of MILFs' },
      'Spend one of each month’s four actions on courtship, and you have less time to govern or wage war.',
      { img: '../img/japan/games/Cao-Caos-Ambition-A-Harem-Of-MILFs.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/cao-caos-ambition-a-harem-of-milfs-free-download/' },
      { quote: 'https://gogunlocked.com/cao-caos-ambition-a-harem-of-milfs-free-download/' },
	  { h: 'Succumate' },
      'A human returns home to find Lilim, a demon who wants food and enjoyable experiences.',
      { img: '../img/japan/games/Succumate.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/succumate-free-download/' },
      { quote: 'https://gogunlocked.com/succumate-free-download/' },
	  { h: 'FALLENMAGE Received: Hypnosis’s Curse' },
      'Use a short window of free time to find marked townspeople before Aira’s spell further alters Fia’s judgment.',
      { img: '../img/japan/games/FALLENMAGE-Received-Hypnosiss-Curse.webp', caption: 'Click the image to open its link', href: 'https://gogunlocked.com/fallenmage-received-hypnosiss-curse-free-download/' },
      { quote: 'https://gogunlocked.com/fallenmage-received-hypnosiss-curse-free-download/' }
    ]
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
