/* Atlas Sirah 1.6.1 - photos for the places of the Prophets, three battles and two other figures.
   Chosen by the compiler from Aziz's folder Downloads\\Atlas-Sirah-Gambar (images\\ + raw\\), see baru\\PILIHAN.txt.
   All from Wikimedia Commons, resized to 1200 px; credits are added to FOTO_CREDIT (shown in the Library). */
(function (W) {
  var NP = ["np-ayub-hauran", "np-ayub-salt", "np-daud-gezer", "np-daud-hamah", "np-daud-sur", "np-hud-ahqaf", "np-hud-hadramaut", "np-ibrahim-harran", "np-ibrahim-khalil", "np-ibrahim-maqam", "np-ibrahim-ur", "np-idris-manf", "np-ilyas-baalbek", "np-ilyasa-hesban", "np-isa-baitlahm", "np-isa-damsyik", "np-isa-nasirah", "np-isa-quds", "np-ishak-beersheba", "np-ismail-kaabah", "np-luth-gua", "np-luth-lautmati", "np-muhammad-hira", "np-muhammad-nabawi", "np-musa-luxor", "np-musa-tursina", "np-nuh-ararat", "np-nuh-judi", "np-saleh-hijr", "np-saleh-ula", "np-sulaiman-aqsa", "np-sulaiman-buraq", "np-sulaiman-marib", "np-syuaib-maan", "np-yaakub-quds", "np-yahya-jordan", "np-yahya-umawi", "np-yunus-mosul", "np-yunus-ninawa", "np-yusuf-nablus", "np-yusuf-rashid", "np-zakaria-halab", "np-zulkifli-qasiyun"];
  (W.NABI_PLACES || []).forEach(function (p) { if (p && NP.indexOf(p.id) >= 0 && !p.f) p.f = p.id + '.jpg'; });
  W.BATTLE_IMG_ADD = {"daumatul": "perang-daumatul.jpg", "khaibar": "perang-khaibar.jpg", "tabuk": "perang-tabuk.jpg"};
  var TLF = {"balqis": "tl-balqis.jpg", "daniel": "tl-daniel.jpg"};
  (W.TOKOH_LAIN || []).forEach(function (x) { if (x && TLF[x.id] && !x.f) x.f = TLF[x.id]; });
  W.FOTO_CREDIT = (W.FOTO_CREDIT || []).concat([
    [
    "np-ayub-hauran.jpg",
    "Mati Shaller (MMS)",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Tel_Al-Hara-Syria.jpg"
    ],
    [
    "np-ayub-salt.jpg",
    "kmmj92",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:As-Salt,_Jordan_-_panoramio_(38).jpg"
    ],
    [
    "np-daud-gezer.jpg",
    "Davidbena",
    "CC0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Tel_Gezer_-_Archaeological_Ruin.jpg"
    ],
    [
    "np-daud-hamah.jpg",
    "Vyacheslav Argenberg",
    "CC BY 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Norias_of_Hama,_Orontes_River,_Hama,_Syria.jpg"
    ],
    [
    "np-daud-sur.jpg",
    "Roman Deckert",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:SubmergedEgyptianHarbour_TyreSour_Lebanon_RomanDeckert04112019.jpg"
    ],
    [
    "np-hud-ahqaf.jpg",
    "Nepenthes",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Rub_al_Khali_002.JPG"
    ],
    [
    "np-hud-hadramaut.jpg",
    "Ljuba brank",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:112a_Hadramavt.jpg"
    ],
    [
    "np-ibrahim-harran.jpg",
    "Zhengan",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Harran_beehive_houses_(2).JPG"
    ],
    [
    "np-ibrahim-khalil.jpg",
    "Willem van de Poll",
    "CC0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Zicht_op_de_stad_Hebron._In_de_verte_Haram_el_Khalil,_Bestanddeelnr_255-5516.jpg"
    ],
    [
    "np-ibrahim-maqam.jpg",
    "Saudi Press Agency (SPA)",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Door_of_the_Holy_Kaaba_and_Maqam_Ibrahim_in_the_Grand_Mosque,_Makkah_(2025).jpg"
    ],
    [
    "np-ibrahim-ur.jpg",
    "Tla2006 at English Wikipedia",
    "Public domain",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Ziggarat_of_Ur_001.jpg"
    ],
    [
    "np-idris-manf.jpg",
    "Stzeman",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Ptah_tample_Mennofer_1975.jpg"
    ],
    [
    "np-ilyas-baalbek.jpg",
    "Paul Saad",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Baalbeck_Temple.jpg"
    ],
    [
    "np-ilyasa-hesban.jpg",
    "Bashar Tabbah",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Tell_Hesban_(Column).jpg"
    ],
    [
    "np-isa-baitlahm.jpg",
    "Unknown (Photochrom print, c. 1890s)",
    "Public domain",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:General_view_of_the_well_of_David,_Bethlehem,_Holy_Land,_(i.e.,_West_Bank)-LCCN2002724966.jpg"
    ],
    [
    "np-isa-damsyik.jpg",
    "Freedom's Falcon",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Omayyad_Mosque_Minaret_1.jpg"
    ],
    [
    "np-isa-nasirah.jpg",
    "Rudko",
    "CC0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Nazareth_09.08.2011_12-51-25.JPG"
    ],
    [
    "np-isa-quds.jpg",
    "Rhododendrites",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Jerusalem_hazy_dusk_(20115).jpg"
    ],
    [
    "np-ishak-beersheba.jpg",
    "Zeev Stein",
    "CC BY 2.5",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:PikiWiki_Israel_71724_tel_sheva_national_park.jpg"
    ],
    [
    "np-ismail-kaabah.jpg",
    "Unknown author (Saudi Press Agency)",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:The_Door_of_the_Holy_Kaaba_(2025).jpg"
    ],
    [
    "np-luth-gua.jpg",
    "JoTB",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Lot%27s_cave_1.jpg"
    ],
    [
    "np-luth-lautmati.jpg",
    "Eran Reznik",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:%D7%A2%D7%A5_%D7%A2%D7%9C_%D7%90%D7%99_%D7%9E%D7%9C%D7%97_%D7%91%D7%90%D7%9E%D7%A6%D7%A2_%D7%99%D7%9D_%D7%94%D7%9E%D7%9C%D7%97.jpg"
    ],
    [
    "np-muhammad-hira.jpg",
    "Richard Mortel",
    "CC BY 2.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Jabal_al-Nur,_Mecca,_Saudi_Arabia_(2).jpg"
    ],
    [
    "np-muhammad-nabawi.jpg",
    "TheHadiRahim",
    "CC0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Medium_shot_of_the_Green_Dome_at_The_Prophet%27s_Mosque_(Al_Masjid-e-Nabawi).jpg"
    ],
    [
    "np-musa-luxor.jpg",
    "Diego Delso",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Templo_de_Luxor,_Luxor,_Egipto,_2022-04-01,_DD_17.jpg"
    ],
    [
    "np-musa-tursina.jpg",
    "Mohammed Moussa",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Mount_Moses.jpg"
    ],
    [
    "np-nuh-ararat.jpg",
    "Zorka Sojka",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Turecko_Noemova_archa_(03).jpg"
    ],
    [
    "np-nuh-judi.jpg",
    "M. Abokaram",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:%D8%AC%D8%A8%D9%84_%D8%AC%D9%88%D8%AF%D9%8A_%D9%81%D9%8A_%D8%AA%D8%B1%D9%83%D9%8A%D8%A7_%D9%85%D9%86_%D9%85%D9%86%D8%B7%D9%82%D8%A9_%D8%B9%D9%8A%D9%86_%D8%AF%D9%8A%D9%88%D8%A7%D8%B1_%D9%81%D9%8A_%D8%B3%D9%88%D8%B1%D9%8A%D8%A7.jpg"
    ],
    [
    "np-saleh-hijr.jpg",
    "Carole Raddato",
    "CC BY-SA 2.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Qasr_al-Bint,_two_well-preserved_tomb_medium-sized_fa%C3%A7ades_(tombs_39-40),_left_Tomb_39_is_the_oldest_dated_tomb_(1st_century_BC),_Hegra_(Mada%27in_Salih),_the_kingdom%27s_second_Nabatean_capital_after_Petra,_Saudi_Arabia_-_53535095779.jpg"
    ],
    [
    "np-saleh-ula.jpg",
    "Pteropus conspicillatus",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Al_Ula_old_town,_Saudi_Arabia_2011.jpg"
    ],
    [
    "np-sulaiman-aqsa.jpg",
    "Godot13 (Andrew Shiva)",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Jerusalem-2013-Temple_Mount-Al-Aqsa_Mosque_01.jpg"
    ],
    [
    "np-sulaiman-buraq.jpg",
    "Danielrosehill",
    "CC BY 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Western_Wall_stones,_closeup.jpg"
    ],
    [
    "np-sulaiman-marib.jpg",
    "Ljuba brank at Slovenian Wikipedia",
    "Public domain",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:083_stari_jez.jpg"
    ],
    [
    "np-syuaib-maan.jpg",
    "Aktron",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Maan,_autobusov%C3%A9_n%C3%A1dra%C5%BE%C3%AD.jpg"
    ],
    [
    "np-yaakub-quds.jpg",
    "Virtutepetens",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Foundation_stone_on_Dome_of_Rock_(2018)_3.jpg"
    ],
    [
    "np-yahya-jordan.jpg",
    "Bahnfrend",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Jordan_River_at_Qasr_al-Yahud,_2019_(04).jpg"
    ],
    [
    "np-yahya-umawi.jpg",
    "Dosseman",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Damascus_Umayyad_Mosque_interior_mihrab_area_8038.jpg"
    ],
    [
    "np-yunus-mosul.jpg",
    "Younis ziyad",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:%D8%AC%D8%A7%D9%85%D8%B9_%D8%A7%D9%84%D9%86%D8%A8%D9%8A_%D9%8A%D9%88%D9%86%D8%B3.jpg"
    ],
    [
    "np-yunus-ninawa.jpg",
    "Mohamed albaroodi91",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Mashki_gate.jpg"
    ],
    [
    "np-yusuf-nablus.jpg",
    "upyernoz",
    "CC BY 2.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:View_from_Mt._Gerizim_4.jpg"
    ],
    [
    "np-yusuf-rashid.jpg",
    "Hans Hillewaert",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG"
    ],
    [
    "np-zakaria-halab.jpg",
    "Bernard Gagnon",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Great_Mosque_of_Aleppo_01.jpg"
    ],
    [
    "np-zulkifli-qasiyun.jpg",
    "Mohamad Emad Basha",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:View_of_Mount_Qasioun_from_Damascus_Orchards.jpg"
    ],
    [
    "perang-daumatul.jpg",
    "Richard Mortel",
    "CC BY 2.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Marid_Castle,_Dumat_al-Jandal,_Saudi_Arabia,_ca._1st_cent._CE_(1).jpg"
    ],
    [
    "perang-khaibar.jpg",
    "Hardscarf",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Khaybar_-_fortress_Qamus_(2).jpg"
    ],
    [
    "perang-tabuk.jpg",
    "Heritage Commission",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:%D9%82%D9%84%D8%B9%D8%A9_%D8%AA%D8%A8%D9%88%D9%83.jpg"
    ],
    [
    "tl-balqis.jpg",
    "H. Grobe",
    "CC BY-SA 3.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Jemen1988-026_hg.jpg"
    ],
    [
    "tl-daniel.jpg",
    "Osama Sarm",
    "CC BY-SA 4.0",
    "Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Street_in_Babylon.jpg"
    ]
    ]);
})(window);
