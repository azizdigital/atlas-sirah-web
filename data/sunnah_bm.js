/* Tajuk sunnah dalam BM dan EN (terjemahan penyusun daripada tajuk asal bahasa Indonesia dalam "354 Sunnah Nabi Sehari-Hari").
   SUNNAH_FIX = pembetulan tajuk asal yang terpotong oleh OCR (disemak dengan halaman buku). */
window.SUNNAH_FIX = {
  s062: 'Membaca Surat Al-Ikhlas, Al-Falaq dan An-Nas Pagi dan Petang',
  s109: 'Membaca Surat Al-Ikhlas, Al-Falaq dan An-Nas Sebelum Tidur'
};
window.SUNNAH_TR = (function (s) {
  var o = {};
  s.split('\n').forEach(function (l) { var p = l.split('|'); if (p.length === 3) o['s' + p[0].trim()] = { bm: p[1].trim(), en: p[2].trim() }; });
  return o;
})(`001|Bertahlil (mengucapkan Laa ilaaha illallah)|Saying tahlil (Laa ilaaha illallah)
002|Memberi makan|Feeding others
003|Lima sunnah ketika azan|Five sunnahs at the call to prayer
004|Menyegerakan berbuka puasa|Hastening to break the fast
005|Menuntut ilmu|Seeking knowledge
006|Tersenyum|Smiling
007|Mendamaikan orang yang berselisih|Reconciling people
008|Membaca bismillah sebelum makan|Saying bismillah before eating
009|Berdoa selepas wuduk|Supplication after wudu
010|Saling memberi hadiah|Exchanging gifts
011|Melewatkan sahur|Delaying the pre-dawn meal
012|Menyebarkan salam|Spreading the greeting of peace
013|Memberi makan orang berbuka puasa|Feeding a fasting person at iftar
014|Menyambung silaturahim|Keeping family ties
015|Duduk di masjid selepas solat Subuh|Sitting in the mosque after Fajr
016|Membaca doa kafarah majlis|Reciting the expiation prayer at the end of a gathering
017|Berjimat menggunakan air|Using water sparingly
018|Mengkhatam al-Quran secara berkala|Completing the Quran regularly
019|Iktikaf|I'tikaf (retreat in the mosque)
020|Mencari Lailatul Qadar|Seeking Laylat al-Qadr
021|Memberi|Giving
022|Solat sunat 12 rakaat (rawatib)|The 12 sunnah rak'ahs
023|Berdoa menjelang berbuka puasa|Supplication before breaking the fast
024|Zikir ketika berbuka puasa|Dhikr when breaking the fast
025|Bertasbih, bertahmid dan bertakbir selepas solat|Tasbih, tahmid and takbir after prayer
026|Bertahmid dan berselawat sebelum berdoa|Praising Allah and blessing the Prophet before supplicating
027|Beristighfar|Seeking forgiveness
028|Makan kurma sebelum solat Hari Raya|Eating dates before the Eid prayer
029|Mengambil jalan berbeza pada Hari Raya|Taking a different route on Eid
030|Saling menziarahi|Visiting one another
031|Bernyanyi dan bermain pada Hari Raya|Singing and play on Eid
032|Puasa enam hari bulan Syawal|Fasting six days of Shawwal
033|Bersegera ke solat Jumaat|Hurrying to the Friday prayer
034|Bersugi|Using the siwak
035|Bertasbih pada waktu pagi|Glorifying Allah in the morning
036|Bertahmid ketika hendak tidur|Praising Allah before sleep
037|Makan manisan|Eating sweets
038|Sedikit bercakap|Speaking little
039|Bernafas di luar bekas ketika minum|Breathing outside the cup while drinking
040|Memohon perlindungan daripada sifat lemah|Seeking refuge from weakness
041|Membantu kerja rumah|Helping with housework
042|Ucapan reda kepada Allah, Islam dan Rasulullah|Declaring contentment with Allah, Islam and the Messenger
043|Berterima kasih kepada orang lain|Thanking people
044|Doa iftitah|The opening supplication of prayer
045|Memulakan kerja pada waktu pagi|Starting work early in the morning
046|Solat taubat|The prayer of repentance
047|Menjilat jari selepas makan|Licking the fingers after eating
048|Membantu orang lain|Helping others
049|Sujud syukur|Prostration of gratitude
050|Bertasbih dan bertahmid setiap hari|Daily tasbih and tahmid
051|Tidak mengharapkan kematian|Not wishing for death
052|Solat istikharah|The prayer for guidance (istikharah)
053|Makan berjemaah|Eating together
054|Mandi pada hari Jumaat|Bathing on Friday
055|Menulis wasiat|Writing a will
056|Berdoa ketika ditimpa kesusahan|Supplication in distress
057|Berubat dengan madu|Healing with honey
058|Memohon perlindungan daripada kejahatan semua makhluk|Seeking refuge from the evil of all creatures
059|Berdoa ketika melihat anak bulan|Supplication on seeing the new moon
060|Mendahulukan kaki kanan ketika memakai selipar|Putting on the right sandal first
061|Membersihkan hidung (istinsyar) selepas bangun tidur|Rinsing the nose on waking
062|Membaca al-Ikhlas, al-Falaq dan an-Nas pagi dan petang|Reciting al-Ikhlas, al-Falaq and an-Nas morning and evening
063|Menunaikan hak-hak jalan|Giving the road its rights
064|Bertolak ansur dalam jual beli|Being lenient in buying and selling
065|Membina masjid|Building a mosque
066|Membaca Sayyidul Istighfar|Reciting Sayyid al-Istighfar
067|Berdoa selepas makan|Supplication after eating
068|Memakai wangian pada hari Jumaat|Wearing perfume on Friday
069|Solat Dhuha|The Duha prayer
070|Berdoa ketika masuk dan keluar masjid|Supplication on entering and leaving the mosque
071|Puasa tiga hari setiap bulan|Fasting three days each month
072|Menyatakan kasih kepada saudara|Telling a brother you love him
073|Berzikir dan berdoa pagi dan petang|Morning and evening remembrance
074|Memohon keberkatan selepas makan dan minum susu|Asking for blessing after eating and drinking milk
075|Mencari waktu mustajab pada hari Jumaat|Seeking the hour of response on Friday
076|Berdoa ketika menaiki kenderaan|Supplication when riding
077|Menziarahi kubur|Visiting graves
078|Qiamullail|Night prayer (qiyam al-layl)
079|Solat di saf pertama|Praying in the first row
080|Solat jenazah|The funeral prayer
081|Berjalan dengan pantas|Walking briskly
082|Mandi junub|The ritual bath (ghusl)
083|Bermunajat kepada Allah pagi dan petang|Intimate prayer to Allah morning and evening
084|Berdoa ketika sujud|Supplicating in prostration
085|Doa keluar rumah|Supplication on leaving home
086|Membersihkan makanan yang jatuh lalu memakannya|Cleaning fallen food and eating it
087|Menanggung kehidupan anak yatim|Sponsoring an orphan
088|Tidak memotong rambut dan kuku bagi yang hendak berkorban|Not cutting hair and nails before one's sacrifice
089|Beramal soleh pada sepuluh hari Zulhijjah|Good deeds in the first ten days of Dhul-Hijjah
090|Bertakbir pada sepuluh hari pertama Zulhijjah|Takbir in the first ten days of Dhul-Hijjah
091|Berkorban|Offering the sacrifice
092|Memohon keselamatan (afiat)|Asking for well-being
093|Beristighfar ketika sujud|Seeking forgiveness in prostration
094|Berdoa ketika solat tahajud|Supplication in tahajjud
095|Menyembelih korban selepas solat Hari Raya|Sacrificing after the Eid prayer
096|Berdoa pada hari Arafah|Supplication on the day of Arafah
097|Puasa hari Arafah|Fasting the day of Arafah
098|Keluar menunaikan solat Hari Raya|Going out to the Eid prayer
099|Korban pada hari-hari Tasyriq|Sacrifice on the days of Tashriq
100|Berjabat tangan|Shaking hands
101|Memberi salam kepada kanak-kanak|Greeting children
102|Doa memakai pakaian baru|Supplication on wearing new clothes
103|Membaca Surah al-Kahfi pada hari Jumaat|Reciting Surah al-Kahf on Friday
104|Memohon pertolongan Allah pagi dan petang|Calling on Allah for help morning and evening
105|Solat sunat selepas wuduk|Prayer after wudu
106|Makan dengan tangan kanan|Eating with the right hand
107|Solat witir|The witr prayer
108|Membuang halangan di jalan|Removing harm from the road
109|Membaca al-Ikhlas, al-Falaq dan an-Nas sebelum tidur|Reciting al-Ikhlas, al-Falaq and an-Nas before sleep
110|Beristighfar untuk orang beriman|Seeking forgiveness for the believers
111|Memelihara janggut|Growing the beard
112|Bertahmid|Praising Allah (tahmid)
113|Mendukung kanak-kanak dalam solat|Carrying a child in prayer
114|Berdoa selepas tasyahud akhir|Supplication after the final tashahhud
115|Merendahkan suara di dalam masjid|Lowering the voice in the mosque
116|Doa ketika masuk pasar|Supplication on entering the market
117|Berdoa selepas Asar pada hari Jumaat|Supplication after Asr on Friday
118|Puasa bulan Muharram|Fasting in Muharram
119|Berdoa sebelum tidur|Supplication before sleep
120|Mengulang kalimah yang paling dicintai Allah|Repeating the words most beloved to Allah
121|Doa permulaan qiamullail|Opening supplication of the night prayer
122|Menahan marah|Restraining anger
123|Memakai pakaian putih|Wearing white clothes
124|Membaca dua ayat terakhir al-Baqarah setiap malam|Reciting the last two verses of al-Baqarah every night
125|Menjilat pinggan|Cleaning the plate
126|Puasa hari kesembilan Muharram (Tasu'a)|Fasting the ninth of Muharram
127|Puasa hari kesepuluh Muharram (Asyura)|Fasting the tenth of Muharram (Ashura)
128|Membaca Ayat al-Kursi sebelum tidur|Reciting Ayat al-Kursi before sleep
129|Mempelajari dan mengajarkan al-Quran|Learning and teaching the Quran
130|Menyampaikan ilmu agama|Conveying religious knowledge
131|Berselawat pada hari Jumaat|Blessing the Prophet on Friday
132|Memandang ke tempat sujud ketika solat|Looking at the place of prostration in prayer
133|Memperbanyak hauqalah (la hawla wa la quwwata illa billah)|Saying la hawla wa la quwwata illa billah often
134|Berbekam|Cupping (hijamah)
135|Memohon perlindungan daripada nafsu dan syaitan pagi dan petang|Seeking refuge from the self and Satan morning and evening
136|Beristighfar selepas solat|Seeking forgiveness after prayer
137|Menggembirakan hati orang Islam|Bringing joy to Muslims
138|Membaca as-Sajdah dan al-Insan dalam Subuh hari Jumaat|Reciting as-Sajdah and al-Insan at Fajr on Friday
139|Mengibas tempat tidur sebelum tidur|Dusting the bed before sleep
140|Berdoa dengan doa-doa Rasulullah|Using the Prophet's supplications
141|Al-Manihah (meminjamkan haiwan perahan)|Lending a milking animal (al-manihah)
142|Menyebut nama Allah untuk menolak bahaya|Mentioning Allah to ward off harm
143|Mengisi majlis dengan zikir|Filling gatherings with remembrance
144|Mengagungkan Allah ketika rukuk|Glorifying the Lord in bowing
145|Melunaskan hutang orang lain|Paying off another's debt
146|Memohon perlindungan daripada syaitan dalam solat|Seeking refuge from Satan in prayer
147|Bertasbih, bertahmid dan bertakbir sebelum tidur|Tasbih, tahmid and takbir before sleep
148|Mencintai kaum Ansar|Loving the Ansar
149|Berjalan untuk menunaikan hajat orang|Walking to fulfil people's needs
150|Mencukur bulu ari-ari|Removing pubic hair
151|Mengejutkan keluarga untuk qiamullail|Waking the family for night prayer
152|Tidak melangkah bahu orang pada solat Jumaat|Not pushing through rows at the Friday prayer
153|Memberi makanan kepada jiran|Giving food to neighbours
154|Ucapan teguh di atas fitrah Islam|Words of firmness on the natural faith of Islam
155|Bertahmid ketika melihat orang ditimpa musibah|Praising Allah on seeing someone afflicted
156|Tidak mengucapkan "kalaulah"|Not saying "if only"
157|Berlemah lembut kepada isteri|Gentleness with one's wife
158|Makan talbinah|Eating talbinah (barley porridge)
159|Tidak melaknat pelaku maksiat|Not cursing sinners
160|Memberi manfaat kepada manusia|Benefiting people
161|Solat dengan memakai kasut|Praying in sandals
162|Adab ketika bermimpi buruk|What to do after a bad dream
163|Bekerja|Working
164|Mendoakan orang Islam tanpa pengetahuan mereka|Praying for Muslims in their absence
165|Sujud tilawah|Prostration of recitation
166|Diam ketika khutbah Jumaat|Silence during the Friday sermon
167|Menutup mulut ketika menguap|Covering the mouth when yawning
168|Istighfar dan tahlil|Istighfar and tahlil
169|Puasa Isnin dan Khamis|Fasting Mondays and Thursdays
170|Menunggu solat|Waiting for prayer
171|Solat malam dalam keadaan duduk|Night prayer while seated
172|Menziarahi orang sakit|Visiting the sick
173|Memohon kesejahteraan tubuh, pendengaran dan penglihatan|Asking for well-being of body, hearing and sight
174|Bertahmid selepas makan|Praising Allah after eating
175|Meletakkan kedua-dua tangan ketika sujud|Placing both hands in prostration
176|Makan labu|Eating gourd
177|Memohon keteguhan|Asking for steadfastness
178|Memohon syurga dan dijauhkan daripada neraka|Asking for Paradise and protection from the Fire
179|Memotong kuku|Clipping the nails
180|Bermesyuarat|Consultation (shura)
181|Bertasbih seratus kali sehari|Saying subhanallah a hundred times a day
182|Menghilangkan kelaparan orang Islam|Relieving the hunger of Muslims
183|Tidur mengiring ke kanan|Sleeping on the right side
184|Bersikap tawaduk|Humility
185|Saling menasihati|Giving sincere advice to one another
186|Solat sebelas rakaat pada waktu malam|Eleven rak'ahs at night
187|Sedekah jariah|Ongoing charity
188|Menghormati sahabat Rasulullah|Respecting the companions of the Prophet
189|Berselawat ke atas Rasulullah|Sending blessings on the Prophet
190|Mengulang haji dan umrah|Repeating Hajj and umrah
191|Meninggalkan perkara yang tidak bermanfaat|Leaving what does not concern you
192|Membasahkan diri dengan air hujan|Letting rain touch you
193|Membaca Surah al-Mulk sebelum tidur|Reciting Surah al-Mulk before sleep
194|Melayan haiwan dengan baik|Treating animals well
195|Mencintai orang-orang soleh|Loving good people
196|Memulakan dengan kanan|Starting with the right
197|Meringankan dua rakaat sunat Subuh|Keeping the two sunnah rak'ahs of Fajr light
198|Berkahwin|Marriage
199|Mendoakan orang yang bersin (tasymit)|Responding to one who sneezes
200|Mencintai Ahlul Bait|Loving the Prophet's family
201|Gembira dengan kebaikan|Rejoicing in good deeds
202|Berubat|Seeking medical treatment
203|Wakaf|Endowment (waqf)
204|Mengucapkan kalimah tauhid pagi dan petang|Saying the words of tawhid morning and evening
205|Yakin ketika berdoa|Certainty when supplicating
206|Berdoa ketika hujan turun|Supplication when it rains
207|Menyayangi diri sendiri|Being kind to oneself
208|Solat berjemaah|Congregational prayer
209|Menjaga rahsia|Keeping secrets
210|Mendiamkan aib orang lain|Keeping silent about others' faults
211|Memaafkan kesalahan|Forgiving mistakes
212|Berinteraksi dengan al-Quran|Engaging with the Quran
213|Memohon perlindungan daripada azab kubur|Seeking refuge from the punishment of the grave
214|Berasa takut ketika awan mendung datang|Feeling fear when dark clouds come
215|Memohon perlindungan daripada kekufuran dan kefakiran|Seeking refuge from disbelief and poverty
216|Membayar kafarah sumpah dan memilih yang lebih utama|Expiating an oath and doing what is better
217|Memendekkan angan-angan|Keeping hopes short
218|Wanita bersedekah daripada makanan rumahnya|A woman giving from her household food
219|Berubat dengan doa|Healing through supplication
220|Membasuh tangan selepas makan|Washing hands after eating
221|Larangan mencela angin|Not cursing the wind
222|Menghafal sepuluh ayat Surah al-Kahfi|Memorising ten verses of al-Kahf
223|Mendoakan tuan rumah walimah|Praying for the host of a wedding feast
224|Menjauhi perdebatan|Avoiding argument
225|Memperbanyak istighfar|Seeking forgiveness often
226|Menghafal al-Quran|Memorising the Quran
227|Membaca surah-surah al-Musabbihat sebelum tidur|Reciting the musabbihat surahs before sleep
228|Mengiringi kejahatan dengan kebaikan|Following a bad deed with a good one
229|Memberi syafaat (bantuan) dalam kebaikan|Interceding for good
230|Bersikap optimis|Being optimistic
231|Doa ketika memasuki kawasan kubur|Supplication on entering a graveyard
232|Memenuhi jemputan|Accepting invitations
233|Bergurau senda dengan isteri|Playing with one's wife
234|Bersikap qanaah|Contentment
235|Menutup aib orang lain|Covering others' faults
236|Solat Isyak dan Subuh berjemaah|Isha and Fajr in congregation
237|Diam|Silence
238|Tidak menyakiti pembantu|Not harming servants
239|Tidak mendesak ketika meminta|Not insisting when asking
240|Merelakan sebahagian hutang|Forgiving part of a debt
241|Bersangka baik kepada Allah|Thinking well of Allah
242|Takziah|Offering condolences
243|Berdoa ketika bangun tidur|Supplication on waking
244|Minum sambil duduk|Drinking while seated
245|Menyediakan ruang solat di rumah|Having a prayer place at home
246|Menahan kanak-kanak di dalam rumah pada awal malam|Keeping children in at nightfall
247|Bertakbir dan bertasbih ketika naik dan turun|Takbir and tasbih when going up and down
248|Memperbanyak sujud|Prostrating often
249|Makan mentega dan kurma|Eating butter and dates
250|Membaca al-A'la dan al-Ghasyiyah dalam solat Jumaat|Reciting al-A'la and al-Ghashiyah in the Friday prayer
251|Memakai wangian|Wearing perfume
252|Menyempurnakan wuduk|Perfecting wudu
253|Membaca al-Quran dengan suara yang indah|Reciting the Quran beautifully
254|Berdoa selepas solat Subuh|Supplication after Fajr
255|Membaca doa penutup majlis|The closing supplication of a gathering
256|Memberi makan kepada pembantu|Feeding one's servants
257|Solat sunat selepas Jumaat|The sunnah prayer after Jumu'ah
258|Berkawan dengan orang soleh|Keeping righteous company
259|Membaca Surah al-Asr ketika berpisah|Reciting Surah al-Asr on parting
260|Membersihkan masjid|Cleaning the mosque
261|Tidak meminta-minta kepada manusia|Not begging from people
262|Berselawat ke atas Ahlul Bait|Blessing the Prophet's family
263|Mengahwini wanita solehah|Marrying a righteous woman
264|Solat sunat selepas Jumaat di rumah|The sunnah after Jumu'ah at home
265|Mendoakan orang sakit|Praying for the sick
266|Tidak menyebut "saya" ketika ditanya siapa|Not answering just "me" at the door
267|Memudahkan urusan|Making things easy
268|Bertanya tentang masalah agama|Asking about religious matters
269|Memberi salam ketika berpisah|Greeting when leaving
270|Beristighfar pada sepertiga akhir malam|Seeking forgiveness in the last third of the night
271|Berpenampilan kemas untuk solat Jumaat|Dressing well for Jumu'ah
272|Berpaling daripada orang jahil|Turning away from the ignorant
273|Berkahwin dengan lelaki soleh|Marrying a righteous man
274|Tidak memanjangkan ceramah|Not lengthening talks
275|Tidak melampau dalam berdoa|Not going to extremes in supplication
276|Membebaskan tawanan|Freeing captives
277|Bersyahadah selepas Subuh dan Maghrib|Testimony of faith after Fajr and Maghrib
278|Menjaga lidah|Guarding the tongue
279|Larangan berubat dengan yang haram|Not seeking cure through the unlawful
280|Meminta izin|Asking permission
281|Memberi semangat dengan janji syurga dan amaran neraka|Encouraging with Paradise and warning of the Fire
282|Tidak membaca kuat bersama imam|Not reciting aloud with the imam
283|Doa di akhir qiamullail|Supplication at the end of the night prayer
284|Solat dengan sutrah (penghadang)|Praying behind a sutrah
285|Makan tengah hari dan qailulah selepas solat Jumaat|Lunch and a nap after the Friday prayer
286|Mengutamakan orang lain|Preferring others
287|Memohon perlindungan daripada syirik|Seeking refuge from idolatry
288|Memberi khabar gembira tentang kemenangan|Giving good news of victory
289|Berzikir kepada Allah|Remembering Allah
290|Doa ketika terjaga di tengah malam|Supplication on waking at night
291|Menghalang orang lalu di hadapan orang yang solat|Stopping people passing in front of one praying
292|Memendekkan khutbah|Keeping the sermon short
293|Mencium kanak-kanak|Kissing children
294|Berdoa ketika masuk tandas|Supplication on entering the toilet
295|Bertasbih ketika melihat perkara menakjubkan|Saying subhanallah at something amazing
296|Mengurangkan pujian|Moderating praise
297|Merelakan hutang orang yang susah|Forgiving the debt of one in hardship
298|Mengharap pahala daripada nafkah keluarga|Seeking reward in spending on family
299|Gembira dengan kedatangan hari Jumaat|Rejoicing at the arrival of Friday
300|Tidak tergesa-gesa|Not being hasty
301|Tidak berfatwa tanpa ilmu|Not giving rulings without knowledge
302|Bercerita (yang bermanfaat)|Telling (beneficial) stories
303|Berdoa dengan nama Allah yang teragung|Supplicating with Allah's greatest name
304|Tidak berbisik berdua di hadapan orang ketiga|Not whispering in front of a third person
305|Berlemah lembut|Gentleness
306|Memohon bantuan untuk berzikir, bersyukur dan beribadah|Asking help to remember, thank and worship Allah
307|Berhimpun membaca al-Quran|Gathering to recite the Quran
308|Imam berhenti sejenak dalam solat|The imam's pauses in prayer
309|Minum minuman manis dan sejuk|Drinking sweet, cool drinks
310|Menjelaskan kecacatan barang jualan|Disclosing defects in goods
311|Jujur menceritakan mimpi|Honesty in relating dreams
312|Memuliakan tetamu|Honouring guests
313|Memperbanyak mengingati mati|Remembering death often
314|Bertawassul dengan amal soleh|Seeking Allah through one's good deeds
315|Bertawakal kepada Allah|Trusting in Allah
316|Memaafkan kesalahan pembantu|Forgiving a servant's mistakes
317|Berhias untuk pasangan|Adorning oneself for one's spouse
318|Mendengar bacaan al-Quran|Listening to the Quran
319|Mengucapkan "Hasbiyallah"|Saying "Hasbiyallah" (Allah suffices me)
320|Doa ketika takut|Supplication in fear
321|Meminta izin dengan memberi salam|Asking permission with a greeting
322|Bersifat malu|Modesty (haya')
323|Mendoakan orang yang meninggal dunia|Praying for the deceased
324|Menghadiahkan wangian|Giving perfume as a gift
325|Mengqasar solat ketika musafir|Shortening prayers when travelling
326|Memperbanyak puasa bulan Syaaban|Fasting often in Sha'ban
327|Memberi nama yang baik|Giving good names
328|Doa yang menyeluruh (jawami' ad-du'a)|Comprehensive supplications`);
