/* Atlas Sirah 1.7.0 - the 67 images Aziz placed in Downloads\\Atlas-Sirah-Gambar\\Prompt (resized to 1200 px):
   43 places of the Prophets, 8 battle cards, 13 other figures and 3 Home tiles.
   Credits: AI images = "Dijana AI (Aziz)"; web photos = "Sumber web – kegunaan peribadi" (personal use, Aziz and Umar). */
(function (W) {
  var NP2 = ["np-adam-abuqubais", "np-adam-arafah", "np-adam-india", "np-adam-jeddah", "np-adam-muzdalifah", "np-ayub-bathaniyyah", "np-daud-yebus", "np-harun-mesir", "np-harun-tih", "np-harun-tur", "np-hud-usfan", "np-ibrahim-mesir", "np-idris-babil", "np-idris-nil", "np-ilyas-jaubar", "np-ilyasa-jaubar", "np-isa-mesir", "np-ishak-khalil", "np-ishak-makhpela", "np-ismail-makkah", "np-ismail-safamarwah", "np-ismail-zamzam", "np-luth-ghawr", "np-luth-khalil", "np-muhammad-abwa", "np-muhammad-thur", "np-musa-lautmerah", "np-musa-madyan", "np-musa-nil", "np-nuh-babil", "np-nuh-kufah", "np-saleh-usfan", "np-sulaiman-nablus", "np-syuaib-bada", "np-syuaib-tabuk", "np-yaakub-harran", "np-yaakub-kanaan", "np-yaakub-mesir", "np-yunus-jaffa", "np-yusuf-kanaan", "np-yusuf-mesir", "np-zakaria-palestin", "np-zulkifli-damsyik"];
  (W.NABI_PLACES || []).forEach(function (p) { if (p && NP2.indexOf(p.id) >= 0 && !p.f) p.f = p.id + '.jpg'; });
  var B2 = {"dzatriqa": "perang-dzatriqa.jpg", "dzuqarad": "perang-dzuqarad.jpg", "hamra": "perang-hamra.jpg", "mustaliq": "perang-mustaliq.jpg", "mutah": "perang-mutah.jpg", "nadhir": "perang-nadhir.jpg", "qainuqa": "perang-qainuqa.jpg", "quraizah": "perang-quraizah.jpg"};
  W.BATTLE_IMG_ADD = W.BATTLE_IMG_ADD || {};
  Object.keys(B2).forEach(function (k) { if (!W.BATTLE_IMG_ADD[k]) W.BATTLE_IMG_ADD[k] = B2[k]; });
  var TLF2 = {"armia": "tl-armia.jpg", "asif": "tl-asif.jpg", "asiyah": "tl-asiyah.jpg", "hizqil": "tl-hizqil.jpg", "kalib": "tl-kalib.jpg", "khidir": "tl-khidir.jpg", "maryam": "tl-maryam.jpg", "mukminfiraun": "tl-mukminfiraun.jpg", "samuel": "tl-samuel.jpg", "syaya": "tl-syaya.jpg", "thalut": "tl-thalut.jpg", "uzair": "tl-uzair.jpg", "yusya": "tl-yusya.jpg"};
  (W.TOKOH_LAIN || []).forEach(function (x) { if (x && TLF2[x.id] && !x.f) x.f = TLF2[x.id]; });
  W.FOTO_CREDIT = (W.FOTO_CREDIT || []).concat([
 [
  "np-adam-abuqubais.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-adam-arafah.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-adam-india.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-adam-jeddah.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-adam-muzdalifah.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-ayub-bathaniyyah.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-daud-yebus.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-harun-mesir.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-harun-tih.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-harun-tur.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-hud-usfan.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-ibrahim-mesir.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-idris-babil.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-idris-nil.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-ilyas-jaubar.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-ilyasa-jaubar.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-isa-mesir.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-ishak-khalil.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-ishak-makhpela.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-ismail-makkah.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-ismail-safamarwah.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-ismail-zamzam.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-luth-ghawr.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-luth-khalil.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-muhammad-abwa.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-muhammad-thur.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-musa-lautmerah.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-musa-madyan.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-musa-nil.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-nuh-babil.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-nuh-kufah.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-saleh-usfan.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-sulaiman-nablus.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-syuaib-bada.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-syuaib-tabuk.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-yaakub-harran.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-yaakub-kanaan.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-yaakub-mesir.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-yunus-jaffa.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "np-yusuf-kanaan.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-yusuf-mesir.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-zakaria-palestin.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "np-zulkifli-damsyik.jpg",
  "Sumber web – kegunaan peribadi",
  "",
  "",
  ""
 ],
 [
  "perang-dzatriqa.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "perang-dzuqarad.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "perang-hamra.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "perang-mustaliq.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "perang-mutah.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "perang-nadhir.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "perang-qainuqa.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "perang-quraizah.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tile-kuiz.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tile-nabi.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tile-pustaka.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-armia.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-asif.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-asiyah.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-hizqil.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-kalib.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-khidir.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-maryam.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-mukminfiraun.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-samuel.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-syaya.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-thalut.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-uzair.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ],
 [
  "tl-yusya.jpg",
  "Dijana AI (Aziz)",
  "",
  "",
  ""
 ]
]);
})(window);
