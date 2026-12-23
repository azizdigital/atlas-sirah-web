/* Lima buku sumber Atlas Sirah. Kandungan app ditulis semula oleh penyusun; setiap topik menyebut buku dan halaman.
   Halaman = nombor halaman bercetak dalam buku (bukan nombor halaman PDF). */
window.BOOKS = [
  { id: 'bio', cover: 'sumber/cover-bio.jpg', t: 'Biografi Muhammad bin Abdullah: Perjalanan Hidup Seorang Nabi',
    a: 'Zulkifli Mohd. Yusoff & Noor Naemah Abd. Rahman', pub: 'PTS Islamika, 2011 (Edisi Kedua)', lang: { bm: 'Bahasa Melayu', en: 'Malay' }, pages: 504,
    use: { bm: 'Sumber utama tab Rasulullah ﷺ: rujukan bab bagi setiap peristiwa garis masa.', en: 'Main source for the Prophet ﷺ tab: chapter reference for every timeline event.' },
    toc: [[1, 'Sejarah Muhammad bin Abdullah'], [39, 'Dakwah pada Zaman Mekah'], [69, 'Hijrah ke Habsyah'], [108, 'Hijrah ke Madinah'], [149, 'Peperangan Badar'], [194, 'Peperangan Khandak'], [226, 'Peperangan Keturunan Quraizah'], [256, 'Perjanjian Hudaibiah'], [287, 'Peperangan Khaibar'], [312, 'Perutusan Muhammad kepada Pemerintah'], [338, 'Pembukaan Kota Mekah'], [369, 'Peperangan Hunain'], [405, 'Peperangan Tabuk'], [438, 'Muhammad Meninggal Dunia']] },
  { id: 'atlas', cover: 'sumber/cover-atlas.jpg', t: 'Atlas Sejarah Perjalanan Nabi dan Rasul',
    a: 'Sami bin Abdullah al-Maghluts', pub: 'Kaysa Media (terjemahan bahasa Indonesia)', lang: { bm: 'Bahasa Indonesia', en: 'Indonesian' }, pages: 320,
    use: { bm: 'Sumber tab Para Nabi dan peta: lokasi, peta asal dan susur galur para Nabi.', en: 'Source for the Prophets tab and maps: places, original maps and lineage.' },
    toc: [[20, 'Di Mana Adam dan Hawa Diturunkan?'], [51, 'Tempat-tempat Para Nabi dan Rasul'], [65, 'Dakwah Nabi Idris'], [70, 'Dakwah Nabi Nuh'], [94, 'Ibrahim al-Khalil'], [107, 'Pembangunan Baitullah'], [115, 'Pembangunan Masjidil Aqsha'], [140, 'Musa dan Harun'], [178, 'Nabi Isa bin Maryam'], [185, 'Situasi Politik Sebelum Pengutusan Rasulullah'], [192, 'Pembangunan Masjid Nabawi']] },
  { id: 'ketika', cover: 'sumber/cover-ketika.jpg', t: 'Ketika Rasulullah Harus Berperang',
    a: 'Dr. Ali Muhammad Ash-Shallabi', pub: 'Terjemahan bahasa Indonesia', lang: { bm: 'Bahasa Indonesia', en: 'Indonesian' }, pages: 642,
    use: { bm: 'Sumber bahagian Peperangan: setiap perang merujuk pasal dan halaman buku ini.', en: 'Source for the Battles section: each battle refers to its chapter and page.' },
    toc: [[43, 'Perang Badar al-Kubra'], [151, 'Perang Bani Qainuqa\''], [159, 'Perang Uhud'], [260, 'Perang Bani an-Nadhir'], [285, 'Perang Dzat ar-Riqa\''], [293, 'Badar yang Ditentukan & Daumatul Jandal'], [302, 'Perang Bani al-Musthaliq'], [337, 'Perang al-Ahzab'], [392, 'Perang Khaibar'], [419, 'Perang Mu\'tah'], [437, 'Fathu Makkah'], [497, 'Perang Hunain dan Thaif'], [541, 'Perang Tabuk']] },
  { id: 'sahabat', cover: 'sumber/cover-sahabat.jpg', t: 'Biografi 60 Sahabat Nabi',
    a: 'Khalid Muhammad Khalid', pub: 'Ummul Qura, 2013 (terjemahan bahasa Indonesia)', lang: { bm: 'Bahasa Indonesia', en: 'Indonesian' }, pages: 610,
    use: { bm: 'Sumber tab Tokoh: senarai 60 Sahabat dan halaman setiap bab.', en: 'Source for the Figures tab: the 60 Companions and the page of each chapter.' },
    toc: [] },
  { id: 'sunnah', cover: 'sumber/cover-sunnah.jpg', t: '354 Sunnah Nabi Sehari-Hari',
    a: 'Dr. Raghib As-Sirjani', pub: 'Pustaka Al-Kautsar, 2019 (terjemahan bahasa Indonesia)', lang: { bm: 'Bahasa Indonesia', en: 'Indonesian' }, pages: 546,
    use: { bm: 'Sumber bahagian Sunnah: senarai sunnah dengan halaman, untuk checklist harian.', en: 'Source for the Sunnah section: list of sunnah with pages, for the daily checklist.' },
    toc: [] }
];
window.BOOK = {}; window.BOOKS.forEach(function (b) { window.BOOK[b.id] = b; });
/* Halaman asal terpilih (gambar halaman buku, untuk rujukan peribadi) */
window.SOURCE_PAGES = [
  { img: 'sumber/atlas-53.jpg', b: 'atlas', p: 53, t: { bm: 'Peta dunia: tempat para Nabi yang disebut dalam al-Quran', en: 'World map: places of the Prophets named in the Quran' } },
  { img: 'sumber/atlas-52.jpg', b: 'atlas', p: 52, t: { bm: 'Diagram masa pengutusan para Nabi dan Rasul', en: 'Chart of the times the Prophets were sent' } },
  { img: 'sumber/atlas-116.jpg', b: 'atlas', p: 116, t: { bm: 'Pelan Kubah Batu dan Masjidil Aqsa', en: 'Plan of the Dome of the Rock and al-Aqsa' } },
  { img: 'sumber/atlas-185.jpg', b: 'atlas', p: 185, t: { bm: 'Situasi politik sebelum pengutusan Rasulullah ﷺ', en: 'The political scene before the Prophet ﷺ was sent' } },
  { img: 'sumber/atlas-186.jpg', b: 'atlas', p: 186, t: { bm: 'Peristiwa tentera bergajah (Tahun Gajah)', en: 'The Year of the Elephant' } },
  { img: 'sumber/atlas-193.jpg', b: 'atlas', p: 193, t: { bm: 'Pelan pembesaran Masjid Nabawi', en: 'Expansion plan of the Prophet\'s Mosque' } }
];
