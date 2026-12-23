/* Atlas Sirah 1.6.0 - Peta & tempat bersejarah: drawn maps, place groups and the approximate position of every place.
   Maps:  img = picture in foto/ (Teman Umrah parchment maps, or drawn by the compiler in the same style for 1.6.0:
          peta-taif.jpg, peta-taif-bandar.jpg, plan-haram.svg, plan-nabawi.svg). 'nabi' = the vector map of the Prophets (atlas.js).
          areas = [bm, en, x, y, rotate, class, font-size]   ctx = small context labels [x, y, bm, en]
   PLACE_XY: id -> { m: map, p: [[x, y], ...], r: circle radius (map px), z: zoom window width (map px, 0 = whole map) }
   Every position is an APPROXIMATE location for study only - not a survey. Places of the Prophets use their lon/lat (nabi_places.js). */
(function (W) {
  W.PLACE_MAPS = {
    'mk-bandar': { img: 'peta-makkah.jpg', W: 1200, H: 1150, t: { bm: 'Bandar Makkah', en: 'Makkah city' },
      areas: [['Kota Makkah', 'Makkah city', 610, 815, 0, 'reg', 30], ['Lembah Mina', 'Mina valley', 905, 610, 32, 'reg', 28], ['Arafah', 'Arafah', 1105, 1050, 0, 'reg', 30]],
      ctx: [[538, 466, 'Tan\'im', 'Tan\'im']] },
    'mk-haram': { img: 'plan-haram.svg', W: 1110, H: 1200, t: { bm: 'Masjidil Haram (pelan)', en: 'Masjid al-Haram (plan)' }, plan: 1,
      areas: [['Mataf', 'Mataf', 470, 905, 0, 'reg', 22], ['Mas\'a', 'Mas\'a', 846, 470, -86, 'reg', 26], ['Safa', 'Safa', 760, 930, 0, 'reg', 20], ['Marwah', 'Marwah', 780, 60, 0, 'reg', 20],
        ['Bukit Abi Qubais', 'Mount Abu Qubays', 1030, 1040, 0, 'reg', 20], ['Menara Jam', 'Clock Tower', 520, 1112, 0, 'reg', 20], ['Perluasan Raja Abdullah', 'King Abdullah expansion', 420, 320, 0, 'reg', 22], ['Bahagian Uthmaniyah', 'Ottoman section', 380, 690, 0, 'reg', 17]] },
    'tf-kawasan': { img: 'peta-taif.jpg', W: 1200, H: 1290, t: { bm: 'Kawasan Taif', en: 'Taif region' },
      areas: [['Bandar Taif', 'Taif city', 735, 1040, 0, 'reg', 28], ['Al-Hada', 'Al-Hada', 470, 645, 0, 'reg', 26], ['Al-Kar', 'Al-Kar', 300, 630, 0, 'reg', 22], ['As-Sail al-Kabir', 'As-Sail al-Kabir', 740, 95, 0, 'reg', 24],
        ['Banjaran Sarawat', 'Sarawat mountains', 430, 330, 86, 'reg', 26], ['Tihamah', 'Tihamah', 170, 470, 0, 'reg', 24], ['← ke Makkah (±90 km)', '← to Makkah (±90 km)', 150, 575, 0, 'reg', 20],
        ['Al-Shafa ↓', 'Al-Shafa ↓', 560, 1262, 0, 'reg', 20], ['Wadi Wajj', 'Wadi Wajj', 880, 640, 78, 'sea', 20]] },
    'tf-bandar': { img: 'peta-taif-bandar.jpg', W: 1200, H: 1100, t: { bm: 'Bandar Taif', en: 'Taif city' },
      areas: [['Bandar lama Taif', 'Old Taif', 660, 300, 0, 'reg', 26], ['Al-Mathnah', 'Al-Mathnah', 400, 930, 0, 'reg', 26], ['Wadi Wajj', 'Wadi Wajj', 905, 640, 84, 'sea', 20], ['← Al-Hada', '← Al-Hada', 95, 140, 0, 'reg', 20]] },
    'md-bandar': { img: 'peta-madinah.jpg', W: 1200, H: 1300, t: { bm: 'Bandar Madinah', en: 'Madinah city' },
      areas: [['Bukit Uhud', 'Mount Uhud', 783, 331, 0, 'reg', 36], ['Jabal Sal\'', 'Mount Sal\'', 566, 567, 0, 'reg', 30], ['Kota Madinah', 'Madinah city', 640, 960, 0, 'reg', 26]] },
    'md-nabawi': { img: 'plan-nabawi.svg', W: 1200, H: 1050, t: { bm: 'Dalam Masjid Nabawi (pelan)', en: 'Inside the Prophet\'s Mosque (plan)' }, plan: 1,
      areas: [['Raudhah', 'Rawdah', 682, 833, 0, 'reg', 15], ['Hujrah', 'Hujrah', 930, 872, 0, 'reg', 15], ['Kiblat (selatan)', 'Qibla (south)', 337, 1030, 0, 'reg', 18],
        ['Bab as-Salam', 'Bab al-Salam', 130, 960, -90, 'reg', 16], ['Bab ar-Rahmah', 'Bab al-Rahmah', 130, 705, -90, 'reg', 16], ['Bab Jibril', 'Bab Jibril', 1084, 810, 90, 'reg', 16], ['Bab an-Nisa\'', 'Bab al-Nisa\'', 1084, 610, 90, 'reg', 16],
        ['Kawasan masjid asal', 'Original mosque area', 560, 690, 0, 'reg', 17], ['Bahagian Uthmaniyah', 'Ottoman section', 300, 600, 0, 'reg', 18], ['Dataran berpayung', 'Courtyards with umbrellas', 420, 140, 0, 'reg', 18]] },
    'saudi': { img: 'peta-saudi.jpg', W: 1200, H: 1122, t: { bm: 'Arab Saudi', en: 'Saudi Arabia' },
      ctx: [[298, 807, 'Makkah', 'Makkah'], [297, 502, 'Madinah', 'Madinah'], [200, 773, 'Jeddah', 'Jeddah'], [402, 815, 'Taif', 'Taif'], [268, 407, 'Khaibar', 'Khaibar'], [116, 280, 'Tabuk', 'Tabuk'], [134, 538, 'Yanbu', 'Yanbu']] },
    'nabi': { vec: 1, W: 800, H: 650, t: { bm: 'Peta para Nabi', en: 'Map of the Prophets' } }
  };
  W.PLACE_GROUPS = [
    { id: 'makkah', e: '🕋', t: { bm: 'Makkah', en: 'Makkah' }, maps: ['mk-bandar', 'mk-haram'], grps: ['mk-haram', 'mk-luar1', 'mk-luar2'] },
    { id: 'taif', e: '🌹', t: { bm: 'Taif', en: 'Taif' }, maps: ['tf-kawasan', 'tf-bandar'], grps: ['tf'] },
    { id: 'madinah', e: '🌴', t: { bm: 'Madinah', en: 'Madinah' }, maps: ['md-bandar', 'md-nabawi'], grps: ['md-dalam1', 'md-dalam2', 'md-luar', 'md-tambah', 'md-perang'] },
    { id: 'lain', e: '⚔️', t: { bm: 'Lain', en: 'Others' }, maps: ['saudi'], grps: ['lain'] },
    { id: 'nabi', e: '📜', t: { bm: 'Para Nabi', en: 'Prophets' }, maps: ['nabi'], np: 1 }
  ];
  function P(m, x, y, r, z) { return { m: m, p: [[x, y]], r: r || 0, z: z == null ? -1 : z }; }
  function PP(m, pts, r, z) { return { m: m, p: pts, r: r || 0, z: z == null ? -1 : z }; }
  W.PLACE_XY = {
    /* Makkah city (Teman Umrah map; existing pins re-used) */
    'makkah-intro': P('mk-bandar', 611, 651, 120, 0),
    'thur': P('mk-bandar', 722, 928), 'hira': P('mk-bandar', 763, 468), 'masjid-jin': P('mk-bandar', 634, 566),
    'arafah': P('mk-bandar', 1110, 985, 70), 'namirah': P('mk-bandar', 1045, 986), 'jabal-rahmah': P('mk-bandar', 1117, 944, 22),
    'muzdalifah': P('mk-bandar', 1041, 868, 40), 'muhassir': P('mk-bandar', 983, 808), 'mina': P('mk-bandar', 904, 697, 55),
    'khaif': P('mk-bandar', 878, 686, 18, 420), 'baiah-aqabah': P('mk-bandar', 810, 630, 18, 420), 'jamrah': P('mk-bandar', 830, 650, 20, 420),
    'jiranah': P('mk-bandar', 1024, 145), 'ladang-unta': P('mk-bandar', 235, 640, 40), 'muzium-makkah': P('mk-bandar', 405, 528, 20, 480),
    'kiswah': P('mk-bandar', 432, 550, 20, 480), 'hudaibiah': P('mk-bandar', 96, 602),
    /* Masjidil Haram plan (drawn by the compiler, schematic) */
    'kaabah': P('mk-haram', 552, 792, 13, 150), 'multazam': P('mk-haram', 570, 790.6, 4.5, 90), 'hajar-aswad': P('mk-haram', 571.7, 793.4, 4.5, 90),
    'maqam-ibrahim': P('mk-haram', 582.5, 768.2, 5.5, 110), 'hijr-ismail': P('mk-haram', 534.2, 774.2, 9, 110), 'mizab': P('mk-haram', 540.8, 780.8, 4.5, 90),
    'kunci-kaabah': P('mk-haram', 567.1, 788.1, 4.5, 90), 'zamzam': P('mk-haram', 595.2, 794.4, 6, 130),
    'safa-marwah': PP('mk-haram', [[792, 888], [835.2, 72]], 34, 0), 'abi-qubais': P('mk-haram', 1044, 964.8, 55, 640),
    'dar-arqam': P('mk-haram', 859.2, 844.8, 22, 560), 'rumah-lahir': P('mk-haram', 979.2, 300, 26, 640), 'dar-khadijah': P('mk-haram', 948, 115.2, 26, 640),
    'rumah-abubakar': P('mk-haram', 283.2, 1132.8, 34, 640),
    /* Taif */
    'taif-intro': P('tf-kawasan', 730, 926, 110, 0), 'ros-taif': P('tf-kawasan', 520, 793, 50), 'pasar-hada': P('tf-kawasan', 480, 729, 26),
    'kereta-kabel': PP('tf-kawasan', [[474, 716], [340, 664]], 22), 'qarnul-manazil': P('tf-kawasan', 740, 150, 40),
    'ibn-abbas': P('tf-bandar', 660, 397, 30), 'addas': P('tf-bandar', 403, 809, 22, 520), 'khu': P('tf-bandar', 406, 781, 20, 520), 'qantara': P('tf-bandar', 436, 736, 22, 520),
    /* Madinah city (Teman Umrah map; existing pins re-used) */
    'madinah-intro': P('md-bandar', 643, 808, 150, 0),
    'saqifah': P('md-bandar', 591, 736, 18, 480), 'manakhah': P('md-bandar', 590, 796, 18, 480), 'ghamamah': P('md-bandar', 572, 862, 18, 480),
    'm-abubakar': P('md-bandar', 585, 843, 15, 420), 'm-umar': P('md-bandar', 565, 884, 15, 420), 'm-ali': P('md-bandar', 601, 857, 15, 420),
    'm-uthman-bilal': P('md-bandar', 642, 880, 26, 480), 'abu-ayub': P('md-bandar', 668, 822, 16, 420), 'kubah-hijau': P('md-nabawi', 825, 862.5, 70, 700),
    'baqi': P('md-bandar', 765, 828, 30, 520),
    'jabal-fath': P('md-bandar', 397, 632, 26), 'quba': P('md-bandar', 721, 1224, 30), 'jumuah': P('md-bandar', 512, 1036, 22), 'kurma': P('md-bandar', 610, 1165, 45),
    'qiblatain': P('md-bandar', 264, 612, 24), 'uhud': P('md-bandar', 656, 393, 60), 'khandak': P('md-bandar', 505, 580, 65),
    'ghazwah': P('saudi', 297, 502, 80, 0),
    'maharis': P('md-bandar', 690, 372, 24), 'mustarah': P('md-bandar', 585, 602, 22), 'dira': P('md-bandar', 640, 640, 22), 'quraizah': P('md-bandar', 860, 1000, 50),
    'ghars': P('md-bandar', 790, 1120, 22), 'musabbih': P('md-bandar', 688, 1192, 20), 'iziq': P('md-bandar', 750, 1196, 20), 'telaga-uthman': P('md-bandar', 300, 520, 26),
    'bani-haram': P('md-bandar', 498, 612, 24),
    /* Inside Masjid Nabawi (plan drawn by the compiler, schematic) */
    'pintu-abubakar': P('md-nabawi', 142.5, 900, 18, 520), 'masjid-asal': P('md-nabawi', 633.8, 787.5, 120, 0),
    'tiang-wangi': P('md-nabawi', 667.5, 936, 12, 360), 'tiang-aisyah': P('md-nabawi', 684, 892.5, 12, 360), 'tiang-taubah': P('md-nabawi', 721.5, 892.5, 12, 360),
    'tiang-sarir': P('md-nabawi', 752.2, 918, 12, 360), 'tiang-pengawal': P('md-nabawi', 721.5, 862.5, 12, 360), 'tiang-wufud': P('md-nabawi', 721.5, 832.5, 12, 360),
    'tiang-tahajjud': P('md-nabawi', 821.2, 754.5, 12, 420), 'mihrab': P('md-nabawi', 652.5, 949.5, 14, 360), 'raudhah': P('md-nabawi', 682.5, 900, 80, 520),
    'mimbar': P('md-nabawi', 589.5, 907.5, 14, 360), 'suffah': P('md-nabawi', 840, 720, 30, 460), 'makam': P('md-nabawi', 826.5, 891, 26, 420),
    /* Others (Saudi map) */
    'badar': P('saudi', 221, 566, 30), 'ula': P('saudi', 175, 382, 30)
  };
})(window);
