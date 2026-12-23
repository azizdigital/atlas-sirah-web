/* Atlas Sirah 1.3.0 - Salasilah (family tree).
   Source A: "Salasilah 25 Nabi & Rasul (Versi Dibetulkan)", disusun 11 Disember 2026 (dokumen pengguna) - SAHIH / KHILAF.
   Source B: Biografi Muhammad (Bab 1), Atlas hlm. 50, 186-188, dan tema Keluarga (untuk keluarga Nabi ﷺ).
   k: 's' = SAHIH, 'k' = KHILAF. */
window.SALASILAH = (function () {
  var N = {
    an: ['k', 'Adam ⇒ Syits ⇒ Anusy ⇒ Qinan ⇒ Mihlail ⇒ Yarid ⇒ Akhnukh / Idris ⇒ Matusyalih ⇒ Lamak ⇒ Nuh',
      'Nama-nama Adam hingga Nuh dari Taurat (Kejadian 5), dinukil Ibn Ishaq, al-Tabari dan Ibn Kathir; tiada hadis sahih. Nama Idris di sini hanya jika Idris = Akhnukh (khilaf). Yang SAHIH hanyalah Nuh dari zuriat Adam (an-Nisa\' 4:1; Maryam 19:58).',
      'The names from Adam to Nuh come from the Torah (Genesis 5), quoted by Ibn Ishaq, al-Tabari and Ibn Kathir; there is no authentic hadith. Idris appears here only if Idris = Enoch (disputed). What is AUTHENTIC is only that Nuh is a descendant of Adam (an-Nisa\' 4:1; Maryam 19:58).', ['R1', 'R10']],
    ni: ['k', 'Nuh ⇒ Sam ⇒ Arfakhsyad ⇒ Syalikh ⇒ \'Abir ⇒ Falij ⇒ Ra\'u ⇒ Saruj ⇒ Nahur ⇒ Tarakh (Azar) ⇒ Ibrahim',
      'Nama-nama dari Taurat (Kejadian 11:10–26) dan diterima ahli nasab; tiada hadis sahih. Yang SAHIH: Ibrahim dari keturunan orang yang dibawa bersama Nuh (Maryam 19:58). Nama bapa Ibrahim: al-Quran menyebut Azar (al-An\'am 6:74); sama ada Azar = Tarakh adalah khilaf.',
      'Names from the Torah (Genesis 11:10–26), accepted by the genealogists; there is no authentic hadith. What is AUTHENTIC: Ibrahim descends from those carried with Nuh (Maryam 19:58). Ibrahim\'s father: the Quran names him Azar (al-An\'am 6:74); whether Azar = Terah is disputed.', ['R1', 'R19', 'R20', 'R51']],
    iiy: ['s', 'Ibrahim ⇒ Ishaq ⇒ Ya\'qub',
      'Al-Quran: Hud 11:71 (khabar gembira tentang Ishaq, dan selepasnya Ya\'qub); Ibrahim 14:39; al-Baqarah 2:133; Yusuf 12:38.',
      'Quran: Hud 11:71 (the glad tidings of Ishaq, and after him Ya\'qub); Ibrahim 14:39; al-Baqarah 2:133; Yusuf 12:38.', []],
    bi: ['s', '… dari zuriat Ya\'qub (Israil) / Bani Israil',
      'Maryam 19:58: tafsir as-Suddi dan Ibn Jarir menyebut Musa, Harun, Zakariya, Yahya dan Isa dari zuriat Israil.',
      'Maryam 19:58: the tafsir of as-Suddi and Ibn Jarir names Musa, Harun, Zakariya, Yahya and Isa as descendants of Israel.', ['R51']],
    lawi: ['k', 'Ya\'qub ⇒ Lawi ⇒ \'Azir ⇒ Qahats ⇒ Imran',
      'Versi ahli sejarah Muslim. Taurat (Keluaran 6:16–20) hanya: Lewi ⇒ Kehat ⇒ Amram ⇒ Musa (tanpa \'Azir). Al-Quran tidak menyebut nama bapa Musa.',
      'The Muslim historians\' version. The Torah (Exodus 6:16–20) has only Levi ⇒ Kohath ⇒ Amram ⇒ Musa (without \'Azir). The Quran does not name Musa\'s father.', []],
    yahudza: ['k', 'Ya\'qub ⇒ Yahudza ⇒ Farish ⇒ Hashrun ⇒ Aram ⇒ Aminadab ⇒ Nahsyun ⇒ Salmun ⇒ Bu\'az ⇒ \'Ubaid ⇒ Isya ⇒ Daud',
      'Sama dengan Taurat (Rut 4:18–22) dan dinukil Ibn \'Asakir. Senarai asal tertinggal Ya\'qub; sudah dibetulkan.',
      'Matches the Torah (Ruth 4:18–22) and is quoted by Ibn \'Asakir. The original list had left out Ya\'qub; corrected.', ['R38']]
  };
  function P(id, s, k, src) { return { k: k, c: s, bm: src[0], en: src[1], r: src[2] || [] }; }
  function S(key) { var n = N[key]; return { k: n[0], c: n[1], bm: n[2], en: n[3], r: n[4] }; }
  var PROPHETS = {
    adam: { line: 'Adam a.s. (manusia pertama; tiada salasilah di atasnya)', line_en: 'Adam (a.s.), the first human; no lineage above him',
      parts: [P(0, 'Adam a.s.', 's', ['Manusia pertama dan bapa seluruh manusia: al-Baqarah 2:30–38; an-Nisa\' 4:1; al-A\'raf 7:11–25.', 'The first human and father of all mankind: al-Baqarah 2:30–38; an-Nisa\' 4:1; al-A\'raf 7:11–25.'])] },
    idris: { line: 'Adam ⇒ Syits ⇒ Anusy ⇒ Qinan ⇒ Mihlail ⇒ Yarid ⇒ Idris (Akhnukh)',
      parts: [
        P(0, 'Adam ⇒ Syits ⇒ Anusy ⇒ Qinan ⇒ Mihlail ⇒ Yarid ⇒ Idris', 'k', ['Dari Taurat (Kejadian 5:18–24, Henokh), dinukil Ibn Ishaq; tajuk bab Sahih al-Bukhari menyebut Idris moyang Nuh. Tiada hadis sahih tentang nama-nama ini.', 'From the Torah (Genesis 5:18–24, Enoch), quoted by Ibn Ishaq; a chapter heading in Sahih al-Bukhari calls Idris an ancestor of Nuh. There is no authentic hadith about these names.', ['R9']]),
        P(0, 'Idris dari zuriat Adam', 's', ['Maryam 19:56–58 menurut tafsir as-Suddi dan Ibn Jarir; Ibn Jarir menyebut Idris bukan dari keturunan penumpang bahtera Nuh kerana beliau datuk Nuh.', 'Maryam 19:56–58 per the tafsir of as-Suddi and Ibn Jarir; Ibn Jarir says Idris is not among the descendants of those on Nuh\'s ark because he was Nuh\'s forefather.', ['R51']]),
        P(0, 'Pendapat lain: Idris selepas Nuh / Idris = Ilyas', 'k', ['Dalam hadis Isra\', Idris memanggil Nabi ﷺ "saudara yang soleh" (bukan "anak"); Ibn Mas\'ud dan Ibn \'Abbas diriwayatkan berkata Ilyas ialah Idris.', 'In the Isra\' hadith Idris calls the Prophet ﷺ "the righteous brother" (not "son"); Ibn Mas\'ud and Ibn \'Abbas are reported to have said Ilyas is Idris.', ['R10', 'R13']])] },
    nuh: { line: 'Adam ⇒ Syits ⇒ Anusy ⇒ Qinan ⇒ Mihlail ⇒ Yarid ⇒ Akhnukh / Idris ⇒ Matusyalih ⇒ Lamak ⇒ Nuh',
      parts: [S('an'), P(0, 'Nuh a.s. rasul pertama kepada penduduk bumi', 's', ['Hadis syafaat, Sahih al-Bukhari.', 'The hadith of intercession, Sahih al-Bukhari.'])] },
    hud: { line: '… Nuh ⇒ Sam ⇒ Iram ⇒ \'Aush ⇒ \'Ad ⇒ al-Khulud ⇒ Rabah ⇒ Abdullah ⇒ Hud',
      parts: [S('an'),
        P(0, 'Nuh ⇒ … ⇒ Hud (Hud zuriat Nuh, dari kaum \'Ad)', 's', ['Semua manusia selepas banjir zuriat Nuh (as-Saffat 37:77). Hud "saudara" kaum \'Ad (al-A\'raf 7:65); kaum \'Ad pengganti selepas kaum Nuh (7:69).', 'All people after the flood are Nuh\'s descendants (as-Saffat 37:77). Hud is the "brother" of \'Ad (al-A\'raf 7:65); \'Ad succeeded the people of Nuh (7:69).', ['R55']]),
        P(0, 'Sam ⇒ Iram ⇒ \'Aush ⇒ \'Ad ⇒ al-Khulud ⇒ Rabah ⇒ Abdullah ⇒ Hud', 'k', ['Satu daripada tiga versi. Versi lain: Hud bin Syalikh bin Arfakhsyad bin Sam; atau Hud = \'Abir bin Syalikh. Al-Quran tidak menyebut salasilahnya.', 'One of three versions. Others: Hud son of Syalikh son of Arfakhsyad son of Sam; or Hud = \'Abir son of Syalikh. The Quran does not give his lineage.', ['R46']])] },
    saleh: { line: '… Nuh ⇒ Sam ⇒ Iram ⇒ \'Abir (\'Amir) ⇒ Tsamud ⇒ Hadzir ⇒ \'Ubaid ⇒ Masah ⇒ \'Asif ⇒ \'Ubaid ⇒ Shalih',
      parts: [S('an'),
        P(0, 'Shalih dari kaum Tsamud (zuriat Nuh)', 's', ['Shalih "saudara" kaum Tsamud (al-A\'raf 7:73); Tsamud pengganti selepas \'Ad (7:74); manusia selepas banjir zuriat Nuh (37:77).', 'Shalih is the "brother" of Thamud (al-A\'raf 7:73); Thamud succeeded \'Ad (7:74); people after the flood are Nuh\'s descendants (37:77).', ['R55']]),
        P(0, 'Sam ⇒ Iram ⇒ \'Abir ⇒ Tsamud ⇒ … ⇒ Shalih', 'k', ['Riwayat ahli sejarah; nama-nama di antara Tsamud dan Shalih berbeza antara kitab.', 'Historians\' reports; the names between Thamud and Shalih differ from book to book.'])] },
    ibrahim: { line: '… Nuh ⇒ Sam ⇒ Arfakhsyad ⇒ Syalikh ⇒ \'Abir ⇒ Falij ⇒ Ra\'u ⇒ Saruj ⇒ Nahur ⇒ Tarakh (Azar) ⇒ Ibrahim',
      parts: [S('an'), S('ni')] },
    luth: { line: '… Nahur ⇒ Tarakh (Azar) ⇒ Haran ⇒ Luth (anak saudara Ibrahim)', line_en: '… Nahur ⇒ Terah (Azar) ⇒ Haran ⇒ Luth (Ibrahim\'s nephew)',
      parts: [S('an'), S('ni'),
        P(0, 'Tarakh ⇒ Haran ⇒ Luth (anak saudara Ibrahim)', 'k', ['Taurat (Kejadian 11:27). Ibn Kathir dalam tafsir al-\'Ankabut 29:26 menukilnya dengan lafaz "dikatakan" (Luth bin Haran bin Azar).', 'The Torah (Genesis 11:27). Ibn Kathir, on al-\'Ankabut 29:26, quotes it with "it is said" (Luth son of Haran son of Azar).', ['R57']]),
        P(0, 'Luth beriman kepada Ibrahim dan berhijrah bersamanya', 's', ['Al-\'Ankabut 29:26; al-Anbiya\' 21:71.', 'Al-\'Ankabut 29:26; al-Anbiya\' 21:71.'])] },
    ismail: { line: '… Tarakh (Azar) ⇒ Ibrahim ⇒ Ismail',
      parts: [S('an'), S('ni'), P(0, 'Ibrahim ⇒ Ismail', 's', ['Ibrahim 14:39; al-Baqarah 2:127; as-Saffat 37:100–107; Tirmizi 3605 (Allah memilih Ismail dari anak-anak Ibrahim).', 'Ibrahim 14:39; al-Baqarah 2:127; as-Saffat 37:100–107; Tirmidhi 3605 (Allah chose Ismail from the sons of Ibrahim).', ['R53']])] },
    ishak: { line: '… Tarakh (Azar) ⇒ Ibrahim ⇒ Ishaq',
      parts: [S('an'), S('ni'), P(0, 'Ibrahim ⇒ Ishaq', 's', ['Hud 11:71; Ibrahim 14:39; as-Saffat 37:112.', 'Hud 11:71; Ibrahim 14:39; as-Saffat 37:112.'])] },
    yaakub: { line: '… Ibrahim ⇒ Ishaq ⇒ Ya\'qub', parts: [S('an'), S('ni'), S('iiy')] },
    yusuf: { line: '… Ibrahim ⇒ Ishaq ⇒ Ya\'qub ⇒ Yusuf',
      parts: [S('an'), S('ni'), P(0, 'Ibrahim ⇒ Ishaq ⇒ Ya\'qub ⇒ Yusuf', 's', ['Yusuf 12:4–6 (Ya\'qub bapanya); 12:38 (Yusuf menyebut agama bapa-bapanya Ibrahim, Ishaq dan Ya\'qub).', 'Yusuf 12:4–6 (Ya\'qub is his father); 12:38 (Yusuf names the religion of his fathers Ibrahim, Ishaq and Ya\'qub).'])] },
    ayub: { line: '… Ibrahim ⇒ Ishaq ⇒ al-\'Ish ⇒ Razih (Rum) ⇒ Mush (Amush) ⇒ Ayyub',
      parts: [S('an'), S('ni'),
        P(0, 'Ayyub dari zuriat Nuh / Ibrahim', 's', ['Al-An\'am 6:84 menyebut Ayyub "dari zuriatnya" (khilaf sama ada merujuk Nuh atau Ibrahim).', 'Al-An\'am 6:84 names Ayyub "of his descendants" (disputed whether "his" means Nuh or Ibrahim).', ['R56']]),
        P(0, 'Ishaq ⇒ al-\'Ish ⇒ Razih / Rum ⇒ Mush / Amush ⇒ Ayyub', 'k', ['Ibn Ishaq (dinukil Ibn Kathir): Ayyub bin Mush bin Razih bin al-\'Ish bin Ishaq. Senarai asal menambah Tawakh. Riwayat ahli sejarah, tiada sanad sahih.', 'Ibn Ishaq (quoted by Ibn Kathir): Ayyub son of Mush son of Razih son of al-\'Ish son of Ishaq. The original list adds Tawakh. Historians\' report, no authentic chain.'])] },
    syuaib: { line: '… Tarakh (Azar) ⇒ Ibrahim ⇒ Madyan ⇒ Yasyjur ⇒ Mikail (Mikyal) ⇒ Syu\'aib',
      parts: [S('an'), S('ni'),
        P(0, 'Syu\'aib dari kaum Madyan; nabi selepas Ibrahim dari zuriatnya', 's', ['Syu\'aib "saudara" penduduk Madyan (al-A\'raf 7:85; Hud 11:84). Selepas Ibrahim, para nabi dari zuriatnya (29:27; 57:26). Syu\'aib antara empat nabi Arab (Sahih Ibn Hibban).', 'Syu\'aib is the "brother" of the people of Madyan (al-A\'raf 7:85; Hud 11:84). After Ibrahim, the prophets came from his descendants (29:27; 57:26). Syu\'aib is one of the four Arab prophets (Sahih Ibn Hibban).', ['R56', 'R47']]),
        P(0, 'Ibrahim ⇒ Madyan ⇒ Yasyjur ⇒ Mikail ⇒ Syu\'aib', 'k', ['Versi paling masyhur; ada khilaf sama ada nasabnya benar-benar sampai kepada Ibrahim dan pada nama-nama di dalamnya. Madyan dikatakan anak Ibrahim dari Qathurah (Keturah).', 'The best-known version; it is disputed whether his lineage really reaches Ibrahim, and the names in it. Madyan is said to be Ibrahim\'s son by Qathurah (Keturah).', ['R33', 'R30']])] },
    musa: { line: '… Ibrahim ⇒ Ishaq ⇒ Ya\'qub ⇒ Lawi ⇒ \'Azir ⇒ Qahats ⇒ Imran ⇒ Musa',
      parts: [S('an'), S('ni'), S('iiy'), S('bi'), S('lawi')] },
    harun: { line: '… Ibrahim ⇒ Ishaq ⇒ Ya\'qub ⇒ Lawi ⇒ \'Azir ⇒ Qahats ⇒ Imran ⇒ Harun',
      parts: [S('an'), S('ni'), S('iiy'), S('bi'), S('lawi'), P(0, 'Harun saudara kandung Musa', 's', ['Taha 20:29–30 dan 20:94 ("wahai anak ibuku"); Maryam 19:53.', 'Taha 20:29–30 and 20:94 ("O son of my mother"); Maryam 19:53.'])] },
    zulkifli: { line: 'Tidak diketahui secara sahih. (Senarai asal: … Ishaq ⇒ al-\'Ish ⇒ … ⇒ Ayyub ⇒ Dzulkifli)', line_en: 'Not authentically known. (Original list: … Ishaq ⇒ al-\'Ish ⇒ … ⇒ Ayyub ⇒ Dhul-Kifl)',
      parts: [P(0, '… ⇒ Ayyub ⇒ Dzulkifli (Bisyr bin Ayyub)', 'k', ['Lemah. Ibn Kathir menamakan babnya "Dzulkifli yang didakwa sesetengah orang sebagai anak Ayyub". Ada juga pendapat beliau Hizqil (Yehezkiel), tanpa bukti kukuh. Al-Quran (21:85; 38:48) tidak menyebut salasilahnya, dan status kenabiannya sendiri khilaf.', 'Weak. Ibn Kathir titles his chapter "Dhul-Kifl, whom some claim was the son of Ayyub". Another view says he is Ezekiel, without firm proof. The Quran (21:85; 38:48) gives no lineage, and even his prophethood is disputed.', ['R35', 'R50', 'R34']])] },
    daud: { line: '… Ya\'qub ⇒ Yahudza ⇒ Farish ⇒ Hashrun ⇒ Aram ⇒ Aminadab ⇒ Nahsyun ⇒ Salmun ⇒ Bu\'az ⇒ \'Ubaid ⇒ Isya ⇒ Daud',
      parts: [S('an'), S('ni'), S('iiy'), P(0, 'Daud dari Bani Israil', 's', ['Al-Baqarah 2:246–251 (kisah Bani Israil; Daud membunuh Jalut); al-An\'am 6:84.', 'Al-Baqarah 2:246–251 (the Children of Israel; Daud kills Jalut); al-An\'am 6:84.']), S('yahudza')] },
    sulaiman: { line: '… Ya\'qub ⇒ Yahudza ⇒ … ⇒ Isya ⇒ Daud ⇒ Sulaiman',
      parts: [S('an'), S('ni'), S('iiy'), S('yahudza'), P(0, 'Daud ⇒ Sulaiman', 's', ['An-Naml 27:16; Sad 38:30.', 'An-Naml 27:16; Sad 38:30.'])] },
    ilyas: { line: '… Ya\'qub ⇒ Lawi ⇒ … ⇒ Harun ⇒ al-\'Aizar ⇒ Finhas ⇒ Yasin ⇒ Ilyas',
      parts: [S('an'), S('ni'), S('iiy'), P(0, 'Ilyas dari zuriat Nuh / Ibrahim', 's', ['Al-An\'am 6:85.', 'Al-An\'am 6:85.', ['R56']]),
        P(0, 'Ya\'qub ⇒ Lawi ⇒ … ⇒ Harun ⇒ al-\'Aizar ⇒ Finhas ⇒ Yasin ⇒ Ilyas', 'k', ['Pendapat pertama dalam Ibn Kathir. Pendapat lain: Ilyas ialah Idris (Ibn Mas\'ud, Ibn \'Abbas).', 'The first view in Ibn Kathir. Another view: Ilyas is Idris (Ibn Mas\'ud, Ibn \'Abbas).', ['R39', 'R13']])] },
    ilyasa: { line: '… Ya\'qub ⇒ Yusuf ⇒ Ifrayim ⇒ Syutlim ⇒ Akhthub ⇒ Ilyasa\'',
      parts: [S('an'), S('ni'), S('iiy'), P(0, 'Ilyasa\' dari zuriat Nuh / Ibrahim', 's', ['Al-An\'am 6:86.', 'Al-An\'am 6:86.', ['R56']]),
        P(0, 'Ya\'qub ⇒ Yusuf ⇒ Ifrayim ⇒ Syutlim ⇒ Akhthub ⇒ Ilyasa\'', 'k', ['Riwayat ahli sejarah (Ibn Ishaq: Ilyasa\' bin Akhthub; Ibn \'Asakir menyebut versi lain dari keturunan Ifrayim). Tiada sanad sahih.', 'Historians\' reports (Ibn Ishaq: Ilyasa\' son of Akhthub; Ibn \'Asakir gives another version through Ephraim). No authentic chain.'])] },
    yunus: { line: '… Ya\'qub ⇒ Bunyamin ⇒ … (beberapa generasi tidak diketahui) ⇒ Matta ⇒ Yunus', line_en: '… Ya\'qub ⇒ Bunyamin ⇒ … (several unknown generations) ⇒ Matta ⇒ Yunus',
      parts: [S('an'), S('ni'), S('iiy'),
        P(0, 'Ya\'qub ⇒ Bunyamin ⇒ … ⇒ Matta', 'k', ['Tradisi Muslim menyebut Yunus dari suku Bunyamin; nama-nama perantaraan tidak diketahui. Senarai asal tersilap ("Yusuf ⇒ Bunyamin"; Bunyamin adik Yusuf).', 'Muslim tradition places Yunus in the tribe of Benjamin; the names in between are unknown. The original list was wrong ("Yusuf ⇒ Bunyamin"; Bunyamin is Yusuf\'s younger brother).', ['R42']]),
        P(0, 'Matta ⇒ Yunus (Matta ialah BAPANYA)', 's', ['Sahih Muslim (Kitab al-Fadha\'il) dan Sahih al-Bukhari 3413; Ibn Hajar menolak pendapat Matta nama ibunya.', 'Sahih Muslim (Book of Virtues) and Sahih al-Bukhari 3413; Ibn Hajar rejects the view that Matta was his mother\'s name.', ['R24', 'R26', 'R25']])] },
    zakaria: { line: '… Daud ⇒ Sulaiman ⇒ Rahab\'am ⇒ Aynaman ⇒ Yahfayath ⇒ Syalum ⇒ Nahur ⇒ Bal\'athah ⇒ Barkhiya ⇒ Shiddiqah ⇒ Muslim ⇒ Sulaiman ⇒ Daud ⇒ Hasyban ⇒ Shaduq ⇒ Muslim ⇒ Ladun / Dan ⇒ Zakariya',
      parts: [S('an'), S('ni'), S('iiy'), S('bi'),
        P(0, 'Ya\'qub ⇒ Yahudza ⇒ … ⇒ Daud ⇒ Sulaiman ⇒ Rahab\'am ⇒ … ⇒ Ladun / Dan ⇒ Zakariya', 'k', ['Ibn \'Asakir (dinukil Ibn Kathir) menyebut tiga pendapat tentang bapanya: Barkhiya, Dan, atau Ladun bin Muslim … bin Sulaiman bin Daud.', 'Ibn \'Asakir (quoted by Ibn Kathir) gives three views of his father: Barkhiya, Dan, or Ladun son of Muslim … son of Sulaiman son of Daud.', ['R43']])] },
    yahya: { line: '… Ladun / Dan ⇒ Zakariya ⇒ Yahya',
      parts: [S('an'), S('ni'), S('iiy'), S('bi'),
        P(0, 'Ya\'qub ⇒ … ⇒ Zakariya', 'k', ['Sama seperti Nabi Zakariya.', 'As for Prophet Zakariya.', ['R43']]),
        P(0, 'Zakariya ⇒ Yahya', 's', ['Maryam 19:7; Ali \'Imran 3:39.', 'Maryam 19:7; Ali \'Imran 3:39.']),
        P(0, 'Yahya sepupu Isa', 's', ['Sahih al-Bukhari 3430 (hadis Isra\': Yahya dan Isa di langit kedua).', 'Sahih al-Bukhari 3430 (the Isra\' hadith: Yahya and Isa in the second heaven).', ['R44']])] },
    isa: { line: '… Daud ⇒ Sulaiman ⇒ Rahab\'am ⇒ Radim ⇒ Yahusafat ⇒ Barid ⇒ Nausa ⇒ Nawas ⇒ Amsaya ⇒ Izazaya ⇒ Au\'am ⇒ Ahrif ⇒ Hizkil ⇒ Misyam ⇒ Amur ⇒ Sahim ⇒ Imran ⇒ Maryam ⇒ Isa',
      parts: [S('an'), S('ni'), S('iiy'), S('bi'),
        P(0, 'Ya\'qub ⇒ Yahudza ⇒ … ⇒ Sulaiman ⇒ Rahab\'am ⇒ … ⇒ Imran', 'k', ['Riwayat ahli sejarah; tiada sanad sahih. Senarai asal tertinggal Ya\'qub; sudah dibetulkan.', 'Historians\' reports; no authentic chain. The original list had left out Ya\'qub; corrected.']),
        P(0, 'Imran ⇒ Maryam ⇒ Isa', 's', ['Maryam puteri Imran (at-Tahrim 66:12; Ali \'Imran 3:35–36); Isa putera Maryam tanpa bapa (3:45–47; 19:20–22).', 'Maryam daughter of Imran (at-Tahrim 66:12; Ali \'Imran 3:35–36); Isa son of Maryam without a father (3:45–47; 19:20–22).'])] },
    muhammad: { line: '… Ibrahim ⇒ Ismail ⇒ Nabit ⇒ Yasyjub ⇒ Ya\'rub ⇒ Tairah ⇒ Nahur ⇒ Muqawwim ⇒ Udad ⇒ Adnan ⇒ Ma\'ad ⇒ Nizar ⇒ Mudhar ⇒ Ilyas ⇒ Mudrikah ⇒ Khuzaimah ⇒ Kinanah ⇒ an-Nadhar ⇒ Malik ⇒ Fihr (Quraisy) ⇒ Ghalib ⇒ Lu\'ay ⇒ Ka\'ab ⇒ Murrah ⇒ Kilab ⇒ Qushay ⇒ Abdu Manaf ⇒ Hasyim ⇒ Abdul Muthalib ⇒ Abdullah ⇒ Muhammad ﷺ. Jalur ibu: Kilab ⇒ Zuhrah ⇒ Abdu Manaf ⇒ Wahb ⇒ Aminah',
      line_en: '… Ibrahim ⇒ Ismail ⇒ Nabit ⇒ Yasyjub ⇒ Ya\'rub ⇒ Tairah ⇒ Nahur ⇒ Muqawwim ⇒ Udad ⇒ Adnan ⇒ Ma\'ad ⇒ Nizar ⇒ Mudhar ⇒ Ilyas ⇒ Mudrikah ⇒ Khuzaimah ⇒ Kinanah ⇒ an-Nadhar ⇒ Malik ⇒ Fihr (Quraysh) ⇒ Ghalib ⇒ Lu\'ay ⇒ Ka\'b ⇒ Murrah ⇒ Kilab ⇒ Qushay ⇒ Abdu Manaf ⇒ Hashim ⇒ Abdul Muttalib ⇒ Abdullah ⇒ Muhammad ﷺ. Mother\'s line: Kilab ⇒ Zuhrah ⇒ Abdu Manaf ⇒ Wahb ⇒ Aminah',
      parts: [S('an'), S('ni'),
        P(0, 'Ibrahim ⇒ Ismail ⇒ … ⇒ Kinanah (Nabi ﷺ dari zuriat Ismail)', 's', ['Sahih Muslim 2276: Allah memilih Kinanah dari anak-anak Ismail, Quraisy dari Kinanah, Bani Hasyim dari Quraisy, dan Nabi ﷺ dari Bani Hasyim. Tirmizi 3605 (hasan sahih): Allah memilih Ismail dari anak-anak Ibrahim.', 'Sahih Muslim 2276: Allah chose Kinanah from the sons of Ismail, Quraysh from Kinanah, Banu Hashim from Quraysh, and the Prophet ﷺ from Banu Hashim. Tirmidhi 3605 (hasan sahih): Allah chose Ismail from the sons of Ibrahim.', ['R52', 'R53']]),
        P(0, 'Ismail ⇒ Nabit ⇒ Yasyjub ⇒ Ya\'rub ⇒ Tairah ⇒ Nahur ⇒ Muqawwim ⇒ Udad ⇒ Adnan', 'k', ['Versi Ibn Ishaq / Ibn Hisyam. Ulama berselisih tentang nama dan bilangan generasi; Ibn Sa\'ad memilih menahan diri. Tiada hadis sahih.', 'The version of Ibn Ishaq / Ibn Hisham. Scholars differ on the names and the number of generations; Ibn Sa\'d chose to refrain. There is no authentic hadith.', ['R1', 'R2']]),
        P(0, 'Adnan ⇒ Ma\'ad ⇒ … ⇒ Kilab ⇒ Qushay ⇒ Abdu Manaf ⇒ Hasyim ⇒ Abdul Muthalib ⇒ Abdullah ⇒ Muhammad ﷺ', 's', ['IJMAK ulama. Imam al-Bukhari menulis nasab ini hingga Adnan dalam Sahih al-Bukhari (Kitab Manaqib al-Ansar, bab Mab\'ath an-Nabi ﷺ).', 'Scholarly CONSENSUS. Imam al-Bukhari records this lineage up to Adnan in Sahih al-Bukhari (Book of the Merits of the Ansar, chapter on the Prophet\'s mission ﷺ).', ['R54', 'R1', 'R2']]),
        P(0, 'Jalur ibu: Kilab ⇒ Zuhrah ⇒ Abdu Manaf ⇒ Wahb ⇒ Aminah', 's', ['Zuhrah ialah abang Qushay; kedua-duanya anak Kilab. Senarai asal tersilap meletakkan Zuhrah di antara Qushay dan Abdu Manaf.', 'Zuhrah is Qushay\'s elder brother; both are sons of Kilab. The original list wrongly put Zuhrah between Qushay and Abdu Manaf.', ['R21', 'R22']])] }
  };
  /* tree for the "from Adam" view. Each node: [name, nabiId|null, edgeStatus from parent 's'|'k', children[]] */
  function n(name, nb, k, kids) { return { n: name, nb: nb || null, k: k || 'k', c: kids || [] }; }
  function chain(names, k, last) { // names in order; last = child node of the final name
    var node = last;
    for (var i = names.length - 1; i >= 0; i--) node = n(names[i], null, k, node ? [node] : []);
    return node;
  }
  var muhLine = chain(['Nabit', 'Yasyjub', 'Ya\'rub', 'Tairah', 'Nahur', 'Muqawwim', 'Udad'], 'k',
    n('Adnan', null, 'k', [chain(['Ma\'ad', 'Nizar', 'Mudhar', 'Ilyas', 'Mudrikah', 'Khuzaimah', 'Kinanah', 'an-Nadhar', 'Malik', 'Fihr (Quraisy)', 'Ghalib', 'Lu\'ay', 'Ka\'ab', 'Murrah', 'Kilab', 'Qushay', 'Abdu Manaf', 'Hasyim', 'Abdul Muthalib', 'Abdullah'], 's', n('Muhammad ﷺ', 'muhammad', 's'))]));
  var zakLine = chain(['Aynaman', 'Yahfayath', 'Syalum', 'Nahur', 'Bal\'athah', 'Barkhiya', 'Shiddiqah', 'Muslim', 'Sulaiman', 'Daud', 'Hasyban', 'Shaduq', 'Muslim', 'Ladun / Dan'], 'k',
    n('Zakariya', 'zakaria', 'k', [n('Yahya', 'yahya', 's')]));
  var isaLine = chain(['Radim', 'Yahusafat', 'Barid', 'Nausa', 'Nawas', 'Amsaya', 'Izazaya', 'Au\'am', 'Ahrif', 'Hizkil', 'Misyam', 'Amur', 'Sahim', 'Imran', 'Maryam'], 'k', n('Isa', 'isa', 's'));
  (function markIsa(x) { while (x && x.c.length) { if (x.n === 'Imran') { x.c[0].k = 's'; x.c[0].c[0].k = 's'; break; } x = x.c[0]; } })(isaLine);
  var hud = chain(['\'Aush', '\'Ad', 'al-Khulud', 'Rabah', 'Abdullah'], 'k', n('Hud', 'hud', 'k'));
  var saleh = chain(['\'Abir (\'Amir)', 'Tsamud', 'Hadzir', '\'Ubaid', 'Masah', '\'Asif', '\'Ubaid'], 'k', n('Shalih', 'saleh', 'k'));
  var ayub = chain(['al-\'Ish', 'Razih (Rum)', 'Mush (Amush)'], 'k', n('Ayyub', 'ayub', 'k', [n('Dzulkifli', 'zulkifli', 'k')]));
  var ilyas = chain(['al-\'Aizar', 'Finhas', 'Yasin'], 'k', n('Ilyas', 'ilyas', 'k'));
  var imran = n('Imran', null, 'k', [n('Musa', 'musa', 'k'), n('Harun', 'harun', 'k', [ilyas])]);
  var lawi = chain(['Lawi', '\'Azir', 'Qahats'], 'k', imran);
  var daud = n('Daud', 'daud', 'k', [n('Sulaiman', 'sulaiman', 's', [n('Rahab\'am', null, 'k', [zakLine, isaLine])])]);
  var yahudza = chain(['Yahudza', 'Farish', 'Hashrun', 'Aram', 'Aminadab', 'Nahsyun', 'Salmun', 'Bu\'az', '\'Ubaid', 'Isya'], 'k', daud);
  var yusuf = n('Yusuf', 'yusuf', 's', [chain(['Ifrayim', 'Syutlim', 'Akhthub'], 'k', n('Ilyasa\'', 'ilyasa', 'k'))]);
  var bunyamin = n('Bunyamin', null, 'k', [n('… (tidak diketahui)', null, 'k', [n('Matta', null, 'k', [n('Yunus', 'yunus', 's')])])]);
  var yaqub = n('Ya\'qub', 'yaakub', 's', [lawi, yahudza, yusuf, bunyamin]);
  var ishaq = n('Ishaq', 'ishak', 's', [ayub, yaqub]);
  var madyan = chain(['Madyan', 'Yasyjur', 'Mikail (Mikyal)'], 'k', n('Syu\'aib', 'syuaib', 'k'));
  var ibrahim = n('Ibrahim', 'ibrahim', 'k', [n('Ismail', 'ismail', 's', [muhLine]), ishaq, madyan]);
  var tarakh = n('Tarakh (Azar)', null, 'k', [n('Haran', null, 'k', [n('Luth', 'luth', 'k')]), ibrahim]);
  var sam = n('Sam', null, 'k', [n('Iram', null, 'k', [hud, saleh]), chain(['Arfakhsyad', 'Syalikh', '\'Abir', 'Falij', 'Ra\'u', 'Saruj', 'Nahur'], 'k', tarakh)]);
  var nuh = n('Nuh', 'nuh', 'k', [sam]);
  var idris = n('Idris (Akhnukh)', 'idris', 'k', [chain(['Matusyalih', 'Lamak'], 'k', nuh)]);
  var TREE = n('Adam', 'adam', 's', [chain(['Syits', 'Anusy', 'Qinan', 'Mihlail', 'Yarid'], 'k', idris)]);
  /* Prophet Muhammad ﷺ - authentic lineage to Adnan (ijmak) + mother's line + family */
  var NOTE = {
    'Adnan': ['Keturunan Nabi Ismail a.s. Nasab Nabi ﷺ hingga Adnan disepakati ulama (ijmak) dan ditulis Imam al-Bukhari; nama-nama di atas Adnan hingga Ismail adalah khilaf.', 'A descendant of Prophet Ismail. The Prophet\'s lineage up to Adnan is agreed by consensus and recorded by al-Bukhari; the names above Adnan up to Ismail are disputed.'],
    'Ma\'ad': ['Anak Adnan. Daripadanya bercabang kabilah-kabilah Arab utara (Adnaniyyah).', 'Son of Adnan, ancestor of the northern Arab (Adnani) tribes.'],
    'Nizar': ['Anak Ma\'ad. Atlas (hlm. 187) memasukkan Nizar antara Mudhar dan Ma\'ad; hlm. 50 meninggalkannya - perbezaan dalam buku itu sendiri.', 'Son of Ma\'ad. The Atlas (p. 187) places Nizar between Mudhar and Ma\'ad; p. 50 leaves him out - an inconsistency within that book.'],
    'Kinanah': ['Sahih Muslim 2276: Allah memilih Kinanah dari anak-anak Ismail, dan memilih Quraisy dari Kinanah.', 'Sahih Muslim 2276: Allah chose Kinanah from the sons of Ismail, and chose Quraysh from Kinanah.'],
    'Fihr (Quraisy)': ['Fihr bin Malik dikenali dengan gelaran Quraisy; keturunannya ialah kabilah Quraisy.', 'Fihr son of Malik is known by the title Quraysh; his descendants form the tribe of Quraysh.'],
    'Kilab': ['Di sini dua jalur bertemu: dari Qushay datang bapa baginda, dari Zuhrah (abang Qushay) datang ibu baginda.', 'Here the two lines meet: through Qushay comes the Prophet\'s father, through Zuhrah (Qushay\'s elder brother) his mother.'],
    'Qushay': ['Datuk keempat Nabi ﷺ. Buku-buku sirah menyebut beliau menyatukan Quraisy dan menguasai urusan Makkah serta Kaabah.', 'The Prophet\'s fourth-generation ancestor. The seerah books say he united Quraysh and took charge of Makkah and the Ka\'bah.'],
    'Hasyim': ['Moyang Bani Hasyim. Sahih Muslim 2276: Allah memilih Bani Hasyim dari Quraisy, dan memilih Nabi ﷺ dari Bani Hasyim.', 'Ancestor of Banu Hashim. Sahih Muslim 2276: Allah chose Banu Hashim from Quraysh, and chose the Prophet ﷺ from Banu Hashim.'],
    'Abdul Muthalib': ['Datuk Nabi ﷺ yang memelihara baginda selepas kematian Aminah. Beliau pemimpin Makkah ketika peristiwa Tentera Bergajah.', 'The Prophet\'s grandfather, who cared for him after Aminah died. He led Makkah at the time of the Army of the Elephant.'],
    'Abdullah': ['Bapa Nabi ﷺ. Wafat sebelum baginda lahir (Biografi Muhammad); Atlas hlm. 188 menyebut ketika baginda dua bulan dalam kandungan.', 'The Prophet\'s father. He died before the birth (Biografi Muhammad); Atlas p. 188 says when the Prophet was two months in the womb.'],
    'Zuhrah': ['Abang Qushay; kedua-duanya anak Kilab. Daripadanya Bani Zuhrah, kaum ibu baginda.', 'Qushay\'s elder brother; both are sons of Kilab. From him come Banu Zuhrah, the Prophet\'s mother\'s clan.'],
    'Wahb': ['Pemimpin Bani Zuhrah, datuk Nabi ﷺ sebelah ibu.', 'Chief of Banu Zuhrah, the Prophet\'s maternal grandfather.'],
    'Aminah': ['Ibu Nabi ﷺ. Wafat di al-Abwa\' ketika baginda berumur kira-kira enam tahun.', 'The Prophet\'s mother. She died at al-Abwa\' when he was about six years old.'],
    'Muhammad ﷺ': ['Muhammad bin Abdullah bin Abdul Muthalib bin Hasyim bin Abdu Manaf bin Qushay bin Kilab. Lahir pada Tahun Gajah (570/571 M) di Makkah.', 'Muhammad son of Abdullah son of Abdul Muttalib son of Hashim son of Abdu Manaf son of Qushay son of Kilab. Born in the Year of the Elephant (570/571 CE) in Makkah.']
  };
  var FATHER = ['Adnan', 'Ma\'ad', 'Nizar', 'Mudhar', 'Ilyas', 'Mudrikah', 'Khuzaimah', 'Kinanah', 'an-Nadhar', 'Malik', 'Fihr (Quraisy)', 'Ghalib', 'Lu\'ay', 'Ka\'ab', 'Murrah', 'Kilab', 'Qushay', 'Abdu Manaf', 'Hasyim', 'Abdul Muthalib', 'Abdullah'];
  var MOTHER = ['Zuhrah', 'Abdu Manaf', 'Wahb', 'Aminah'];
  var FAMILY = [
    { g: { bm: 'Penjaga & pengasuh', en: 'Guardians & carers' }, p: [
      ['Abdul Muthalib', 'datuk; memelihara baginda hingga umur 8', 'grandfather; cared for him until he was 8'],
      ['Abu Talib', 'bapa saudara; penjaga selepas Abdul Muthalib', 'uncle; guardian after Abdul Muttalib'],
      ['Halimah as-Sa\'diyah', 'ibu susuan, Bani Sa\'d', 'wet-nurse, Banu Sa\'d'],
      ['Ummu Aiman (Barakah)', 'pengasuh sejak kecil', 'his nurse from childhood']] },
    { g: { bm: 'Bapa saudara', en: 'Uncles' }, p: [
      ['Abu Talib', 'melindungi baginda; tidak memeluk Islam', 'protected him; did not accept Islam'],
      ['Hamzah', 'Penghulu Syuhada, gugur di Uhud', 'Chief of Martyrs, fell at Uhud', 'hamzah-bin-abdul-muththalib'],
      ['Abbas', 'memeluk Islam, bapa Abdullah bin Abbas', 'accepted Islam, father of Abdullah ibn Abbas', 'abbas-bin-abdul-muththalib'],
      ['Abu Lahab', 'memusuhi baginda (surah al-Masad)', 'opposed him (surah al-Masad)']] },
    { g: { bm: 'Isteri-isteri (Ummahatul Mukminin)', en: 'Wives (Mothers of the Believers)' }, p: [
      ['Khadijah binti Khuwailid', 'isteri pertama; ibu kepada semua anak baginda kecuali Ibrahim', 'first wife; mother of all his children except Ibrahim'],
      ['Saudah binti Zam\'ah', '', ''], ['Aisyah binti Abu Bakar', '', ''], ['Hafsah binti Umar', '', ''],
      ['Zainab binti Khuzaimah', '"Ummul Masakin"', '"Mother of the Poor"'], ['Ummu Salamah (Hindun)', '', ''],
      ['Zainab binti Jahsy', '', ''], ['Juwairiyah binti al-Harith', '', ''], ['Ummu Habibah (Ramlah)', '', ''],
      ['Safiyyah binti Huyai', '', ''], ['Maimunah binti al-Harith', '', ''],
      ['Mariyah al-Qibtiyyah', 'ibu Ibrahim; hadiah daripada pemerintah Mesir', 'mother of Ibrahim; a gift from the ruler of Egypt']] },
    { g: { bm: 'Anak-anak', en: 'Children' }, p: [
      ['al-Qasim', 'wafat ketika kecil; baginda digelar Abul Qasim', 'died young; the Prophet was called Abu al-Qasim'],
      ['Zainab', 'isteri Abu al-\'As bin ar-Rabi\'', 'wife of Abu al-\'As ibn ar-Rabi\''],
      ['Ruqayyah', 'isteri Uthman bin Affan', 'wife of Uthman ibn Affan'],
      ['Ummu Kultsum', 'isteri Uthman selepas Ruqayyah', 'wife of Uthman after Ruqayyah'],
      ['Fatimah az-Zahra\'', 'isteri Ali bin Abi Talib', 'wife of Ali ibn Abi Talib'],
      ['Abdullah (at-Thayyib, at-Thahir)', 'wafat ketika kecil', 'died young'],
      ['Ibrahim', 'dari Mariyah al-Qibtiyyah; wafat ketika kecil di Madinah', 'by Mariyah the Copt; died young in Madinah']] },
    { g: { bm: 'Cucu', en: 'Grandchildren' }, p: [
      ['al-Hasan & al-Husain', 'anak Fatimah dan Ali', 'sons of Fatimah and Ali'],
      ['Zainab & Ummu Kultsum', 'anak Fatimah dan Ali', 'daughters of Fatimah and Ali'],
      ['Ali & Umamah', 'anak Zainab dan Abu al-\'As', 'children of Zainab and Abu al-\'As'],
      ['Abdullah', 'anak Ruqayyah dan Uthman; wafat ketika kecil', 'son of Ruqayyah and Uthman; died young']] }
  ];
  var GENERAL = [
    ['s', 'Semua manusia keturunan Adam.', 'All people descend from Adam.', 'An-Nisa\' 4:1; al-A\'raf 7:11, 7:189.', 'An-Nisa\' 4:1; al-A\'raf 7:11, 7:189.'],
    ['s', 'Semua manusia selepas banjir ialah zuriat Nuh.', 'All people after the flood are descendants of Nuh.', 'As-Saffat 37:77. Qatadah dan Ibn \'Abbas dalam Tafsir Ibn Kathir: seluruh manusia selepas itu dari keturunan Nuh. [R55]', 'As-Saffat 37:77. Qatadah and Ibn \'Abbas in Tafsir Ibn Kathir: all people after that are from Nuh\'s line. [R55]'],
    ['s', 'Pembahagian para nabi dalam Maryam 19:58.', 'The grouping of the prophets in Maryam 19:58.', 'As-Suddi dan Ibn Jarir: "zuriat Adam" = Idris; "orang yang dibawa bersama Nuh" = Ibrahim; "zuriat Ibrahim" = Ishaq, Ya\'qub, Ismail; "zuriat Israil" = Musa, Harun, Zakariya, Yahya, Isa. [R51]', 'As-Suddi and Ibn Jarir: "offspring of Adam" = Idris; "those carried with Nuh" = Ibrahim; "offspring of Ibrahim" = Ishaq, Ya\'qub, Ismail; "offspring of Israel" = Musa, Harun, Zakariya, Yahya, Isa. [R51]'],
    ['s', 'Selepas Ibrahim, semua nabi dari zuriatnya.', 'After Ibrahim, all prophets are his descendants.', 'Al-\'Ankabut 29:27 dan al-Hadid 57:26. Ibn Kathir: selepas zaman Ibrahim tiada nabi yang bukan dari keturunannya (Luth pengecualian kerana sezaman dengannya). [R56, R57]', 'Al-\'Ankabut 29:27 and al-Hadid 57:26. Ibn Kathir: after Ibrahim\'s time no prophet came from outside his line (Luth is the exception, being his contemporary). [R56, R57]'],
    ['s', 'Senarai zuriat dalam al-An\'am 6:84–86.', 'The list of descendants in al-An\'am 6:84–86.', 'Daud, Sulaiman, Ayyub, Yusuf, Musa, Harun, Zakariya, Yahya, Isa, Ilyas, Ismail, Ilyasa\', Yunus dan Luth disebut "dari zuriatnya". Ulama khilaf sama ada "nya" merujuk Nuh atau Ibrahim (kerana Luth bukan anak cucu Ibrahim). [R56]', 'Daud, Sulaiman, Ayyub, Yusuf, Musa, Harun, Zakariya, Yahya, Isa, Ilyas, Ismail, Ilyasa\', Yunus and Luth are called "of his descendants". Scholars differ whether "his" is Nuh or Ibrahim (since Luth is not Ibrahim\'s offspring). [R56]']
  ];
  var REFS = {
    R1: 'Firanda Andirja, "Nasab Nabi" (ijmak hingga Adnan; khilaf selepasnya) - firanda.com/?p=1821',
    R2: 'IslamQA (Indonesia) no. 289868, "Nasab Nabi Shallallahu alaihi wa sallam"',
    R9: 'Sahih al-Bukhari, Kitab Ahadith al-Anbiya\', bab Idris (3342)',
    R10: 'WikiShia, "Idris" ("saudara yang soleh" dan khilaf kedudukan Idris)',
    R13: 'Sahih al-Bukhari, bab Ilyas / Idris (Ibn Mas\'ud dan Ibn \'Abbas)',
    R19: 'tafsiralquran.id: perdebatan ulama tentang Azar',
    R20: 'Tafsir Ibnu Katsir, al-An\'am ayat 74 (qurano.com)',
    R21: 'Wikipedia: Zuhrah ibn Kilab; Wahb ibn Abd Manaf',
    R22: 'detikHikmah, "Nama Ibu Nabi Muhammad SAW" (nasab Aminah)',
    R24: 'Sahih Muslim, Kitab al-Fadha\'il (Matta nama bapa Yunus)',
    R25: 'HadithAnswers, "Is Yunus Attributed to His Father or Mother?" (Ibn Hajar)',
    R26: 'Sahih al-Bukhari 3413 (Yunus bin Matta)',
    R30: 'Suara Muhammadiyah, Yunahar Ilyas, "Nabi Syu\'aib AS"',
    R33: '"Kesyirikan Kaumnya Nabi Syu\'aib" (nasab Syu\'aib dan khilafnya), archive.org',
    R34: 'Tirto.id, "Kisah Teladan Nabi Zulkifli AS"',
    R35: 'Ibn Kathir, al-Bidayah wan-Nihayah: bab Dzulkifli yang didakwa anak Ayyub',
    R38: 'IAIN Kediri: biografi Nabi Sulaiman (nasab menurut Ibn \'Asakir)',
    R39: 'detikHikmah, "Kisah Nabi Ilyas AS" (nasab menurut Ibn Kathir)',
    R42: 'Wikipedia: Jonah in Islam (Ninawa, \'Addas, suku Bunyamin)',
    R43: 'detikHikmah, "Kisah Wafatnya Nabi Zakaria AS"',
    R44: 'Sahih al-Bukhari 3430 (Yahya dan Isa di langit kedua)',
    R46: 'tafsiralquran.id dan p2k.stekom: versi-versi nasab Nabi Hud',
    R47: 'detikEdu: Nabi Hud dan hadis Abu Dzar (Sahih Ibn Hibban) tentang empat nabi Arab',
    R50: 'MyIslam: The Story of Prophet Dhul-Kifl',
    R51: 'Tafsir Ibn Kathir, Maryam 19:58 (pembahagian zuriat para nabi)',
    R52: 'Sahih Muslim 2276 (Allah memilih Kinanah dari anak-anak Ismail)',
    R53: 'Jami\' at-Tirmidhi 3605 (Allah memilih Ismail dari anak-anak Ibrahim)',
    R54: 'Sahih al-Bukhari, Kitab Manaqib al-Ansar, bab Mab\'ath an-Nabi (nasab hingga Adnan)',
    R55: 'Tafsir Ibn Kathir, as-Saffat 37:77 (manusia selepas banjir zuriat Nuh)',
    R56: 'Tafsir Ibn Kathir, al-An\'am 6:84–86; IslamWeb Fatwa 348652',
    R57: 'Tafsir Ibn Kathir, al-\'Ankabut 29:26–27'
  };
  return { prophets: PROPHETS, tree: TREE, note: NOTE, father: FATHER, mother: MOTHER, family: FAMILY, general: GENERAL, refs: REFS,
    src: { bm: 'Salasilah 25 Nabi & Rasul (Versi Dibetulkan), disusun 11 Dis 2026; keluarga Nabi ﷺ: Biografi Muhammad Bab 1, Atlas hlm. 50, 186–188.', en: 'Salasilah 25 Nabi & Rasul (Corrected Version), compiled 11 Dec 2026; the Prophet\'s family: Biografi Muhammad ch. 1, Atlas pp. 50, 186–188.' },
    note_end: { bm: 'Salasilah para nabi bukan perkara akidah yang wajib diketahui secara terperinci; yang wajib ialah beriman kepada semua nabi dan rasul. Untuk perincian, rujuk guru atau ulama yang berautoriti. Wallahu a\'lam.', en: 'The detailed lineage of the prophets is not a matter of creed one must know; what is obligatory is to believe in all the prophets and messengers. For details, refer to qualified teachers and scholars. Allah knows best.' } };
})();
