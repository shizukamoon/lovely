// same.js - samakan beberapa nama model jadi SATU orang.
// Cocok untuk nama panggung / ejaan berbeda: video yang ditulis "Model B" di data.js
// otomatis dianggap video "Model A" juga (profil, jumlah video, Data Table, related, dll).
//
// Cara pakai: satu grup = satu array nama. Nama PERTAMA jadi nama utama.
//   - Kalau salah satu nama sudah ada di lovely.js, profil itu yang dipakai sebagai utama
//     (yang paling awal di grup), nama lain jadi altName ("a.k.a.").
//   - Kalau lebih dari satu nama ada di lovely.js, profilnya digabung (Data Table disatukan)
//     dan link lama (#model-slug-b) otomatis diarahkan ke profil utama.
//   - Kalau belum ada di lovely.js, profil otomatis dibuat dengan nama pertama.
//
// Muat file ini SEBELUM component/sync.js.
const modelSame = [
  // ['新城由衣 Yui Shinjyo', 'Haruka Suzuno'],
  // ['Nama Utama', 'Nama Lain', 'Ejaan Lain'],
];
