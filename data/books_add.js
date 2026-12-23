/* 1.5.0 - two more source books + a Malay / English translation of the Indonesian book titles.
   Loaded after books.js and book_pages.js. Halaman = nombor halaman bercetak (bukan nombor halaman PDF):
   Kisah Para Nabi PDF - 4, Wasiat Akhir PDF - 2. */
(function () {
  var B = window.BOOKS = window.BOOKS || [];
  var tr = {
    ketika: { bm: 'Ketika Rasulullah ﷺ Terpaksa Berperang', en: 'When the Messenger ﷺ Had to Go to War' },
    sunnah: { bm: '354 Sunnah Nabi dalam Kehidupan Seharian', en: '354 Everyday Sunnahs of the Prophet' },
    atlas: { bm: 'Atlas Sejarah Perjalanan Para Nabi dan Rasul', en: 'Historical Atlas of the Journeys of the Prophets and Messengers' },
    sahabat: { bm: 'Biografi 60 Sahabat Nabi', en: 'Biographies of 60 Companions of the Prophet' },
    bio: { bm: '', en: 'Biography of Muhammad son of Abdullah: The Life Journey of a Prophet' }
  };
  B.forEach(function (b) { if (tr[b.id] && !b.tr) b.tr = tr[b.id]; });
  if (!B.some(function (b) { return b.id === 'qashash'; })) B.push({
    id: 'qashash', cover: 'sumber/cover-qashash.jpg', t: 'Kisah Para Nabi: Kisah 31 Nabi dari Adam hingga Isa',
    tr: { bm: 'Kisah Para Nabi: 31 Nabi dari Adam hingga Isa a.s. (Qasas al-Anbiya\')', en: 'Stories of the Prophets: 31 Prophets from Adam to Jesus (Qasas al-Anbiya\')' },
    a: 'Ibnu Katsir (tahqiq: Prof. Dr. Abdul Hayy al-Farmawi)', pub: 'Ummul Qura, Jakarta, 2013 (terjemahan Umar Mujtahid)', lang: { bm: 'Bahasa Indonesia', en: 'Indonesian' }, pages: 968,
    use: { bm: 'Sumber tab Para Nabi: nota buku untuk setiap Nabi, kajian mendalam Nabi-Nabi yang kurang dikenali, dan senarai "Tokoh lain dalam kisah para Nabi".', en: 'Source for the Prophets tab: book notes for every Prophet, in-depth studies of the lesser-known Prophets, and the list of "Other figures in the stories of the Prophets".' },
    toc: [[23, 'Pendahuluan: Ibnu Katsir dan kitab ini'], [31, 'Nabi Adam a.s.'], [111, 'Nabi Idris a.s.'], [115, 'Nabi Nuh a.s.'], [165, 'Nabi Hud a.s.'], [193, 'Nabi Saleh a.s.'], [217, 'Nabi Ibrahim a.s. (Ismail, Ishak, Kaabah)'], [307, 'Nabi Luth a.s.'], [329, 'Nabi Syuaib a.s.'], [349, 'Keturunan Ibrahim: Ismail, Ishak, Yaakub & Yusuf a.s.'], [424, 'Nabi Ayub a.s.'], [434, 'Nabi Zulkifli a.s.'], [439, 'Kaum yang dibinasakan (penduduk Rass, kaum Yasin)'], [451, 'Nabi Yunus a.s.'], [465, 'Nabi Musa & Harun a.s.'], [673, 'Yusya\' bin Nun'], [689, 'Khidir & Nabi Ilyas a.s.'], [723, 'Para Nabi Bani Israil selepas Musa'], [741, 'Nabi Daud a.s.'], [761, 'Nabi Sulaiman a.s.'], [797, 'Sya\'ya, Armia, Daniel & Uzair'], [831, 'Nabi Zakaria & Yahya a.s.'], [853, 'Nabi Isa a.s. & Maryam']]
  });
  if (!B.some(function (b) { return b.id === 'wasiat'; })) B.push({
    id: 'wasiat', cover: 'sumber/cover-wasiat.jpg', t: 'Wasiat Akhir Nabi Terakhir',
    tr: { bm: 'Wasiat Terakhir Nabi Akhir Zaman (Wada\' ar-Rasul ila Ummatihi)', en: 'The Last Counsel of the Final Prophet (Wada\' ar-Rasul ila Ummatihi)' },
    a: 'Dr. Sa\'id bin Wahf al-Qahthani', pub: 'Kiswah Media, 2012', lang: { bm: 'Bahasa Indonesia', en: 'Indonesian' }, pages: 168,
    use: { bm: 'Sumber bulan-bulan terakhir Rasulullah ﷺ: Haji Wada\', khutbah-khutbah perpisahan, sakit, wasiat terakhir dan kewafatan baginda.', en: 'Source for the last months of the Prophet ﷺ: the Farewell Pilgrimage, the farewell sermons, his illness, last counsel and passing.' },
    toc: [[9, 'Mukadimah'], [11, 'Ringkasan nasab dan pekerjaan Nabi ﷺ'], [16, 'Ibadah, jihad dan akhlak Nabi ﷺ'], [37, 'Amalan terbaik Nabi ﷺ dan penutupnya'], [41, 'Pesan perpisahan pada Haji Wada\''], [59, 'Perpisahan dengan yang hidup dan yang telah mati'], [64, 'Permulaan sakit dan perintah kepada Abu Bakar RA mengimami solat'], [77, 'Khutbah agung dan wasiat Nabi ﷺ'], [81, 'Sakit semakin berat dan wasiat baginda'], [93, 'Wasiat-wasiat menjelang kewafatan'], [100, 'Memilih ar-Rafiq al-A\'la'], [107, 'Wafat sebagai syahid'], [115, '"Sesiapa menyembah Allah, Allah Maha Hidup"'], [131, 'Musibah kewafatan Rasulullah ﷺ'], [137, 'Harta peninggalan Nabi ﷺ'], [143, 'Hak-hak Nabi ﷺ ke atas umatnya']]
  });
  window.BOOK = window.BOOK || {}; B.forEach(function (b) { window.BOOK[b.id] = b; });
  var BP = window.BOOK_PAGES = window.BOOK_PAGES || {};
  if (!BP.qashash) BP.qashash = { r: [23, 963], skip: [110, 164, 192, 306, 328, 364, 722, 796, 852, 963] };
  if (!BP.wasiat) BP.wasiat = { r: [9, 165], skip: [] } /* p. 166 = publisher's catalogue */;
})();
