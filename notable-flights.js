// ============================================================
//  Concorde — Notable Flights
//  Everything data-driven from FLIGHTS below. Coords are (lat,lng).
//  Airport coords: spec list + a few added for documented multi-leg
//  routes (KWI, DXB, DMK, GUM, HNL, ACA), each verified from the
//  documented itinerary. Copy is bilingual via t(en, tr).
// ============================================================
const C = {
  TLS: [43.63, 1.37],  LPA: [27.93, -15.39], NDJ: [12.13, 15.03],
  LHR: [51.47, -0.46], BAH: [26.27, 50.63],  CDG: [49.01, 2.55],
  GIG: [-22.81, -43.25], DKR: [14.74, -17.49], JFK: [40.64, -73.78],
  SIN: [1.36, 103.99], BGI: [13.07, -59.49], KWI: [29.24, 47.97],
  DXB: [25.25, 55.36], DMK: [13.91, 100.61], GUM: [13.48, 144.80],
  HNL: [21.32, -157.92], ACA: [16.76, -99.75],
};

// Each flight: paths is a list of leg-chains (airport codes). The 3D
// Concorde rides paths[0]; extra paths (simultaneous services) are drawn
// alongside. `local` = a short flight shown as a circuit over the field.
// `memorial` = sober treatment, no fly-through (isolated; delete freely).
const FLIGHTS = [
  {
    id: "firsts", num: 1, local: "TLS", localBig: true,
    name: "The First Flights", nameTr: "İlk Uçuşlar",
    date: "2 March & 1 October 1969", dateTr: "2 Mart ve 1 Ekim 1969",
    craft: "Concorde 001", reg: "F-WTSS",
    paths: [["TLS"]],
    stats: [
      { l: "First flight", lTr: "İlk uçuş", v: "≈27 min", vTr: "≈27 dk" },
      { l: "First Mach 1", lTr: "İlk Mach 1", v: "1 Oct 1969", vTr: "1 Ekim 1969" },
      { l: "Command", lTr: "Pilot", v: "André Turcat" },
    ],
    desc: "Two firsts, seven months apart, both out of Toulouse. On 2 March 1969 André Turcat lifted prototype 001 off for a careful 27-minute maiden flight; on 1 October she slipped past the speed of sound for the first time — the moment Concorde became what it was built to be.",
    descTr: "Yedi ay arayla, ikisi de Toulouse'dan kalkan iki ilk. 2 Mart 1969'da André Turcat, prototip 001'i sakin, 27 dakikalık ilk uçuşuna kaldırdı; 1 Ekim'de ise 001 ilk kez ses hızını aştı — Concorde'un yapılış amacına kavuştuğu an.",
    beats: [
      { en: "Toulouse, 2 March 1969 — after years of Anglo-French work, prototype 001 sits at the end of the runway.", tr: "Toulouse, 2 Mart 1969 — yıllarca süren İngiliz-Fransız çalışmasının ardından prototip 001 pistin ucunda bekliyor." },
      { en: "André Turcat lifts her off for a gentle 27-minute circuit, gear down. \"The big bird flies,\" he radios.", tr: "André Turcat onu sakin, 27 dakikalık bir tur için havalandırıyor; iniş takımı açık. Telsizden sesi geliyor: \"Büyük kuş uçuyor.\"" },
      { en: "Through the summer, flight after flight, 001 carefully expands the envelope.", tr: "Yaz boyunca 001, her uçuşta uçuş zarfını biraz daha genişletiyor." },
      { en: "1 October: out over the Bay of Biscay, 001 slips past Mach 1 — smoothly, without drama.", tr: "1 Ekim: Biskay Körfezi açıklarında 001, Mach 1'i geçiyor — pürüzsüz, dramsız." },
      { en: "The design works. From here the goal becomes Mach 2, twice the speed of sound.", tr: "Tasarım işe yarıyor. Buradan sonra hedef Mach 2 — sesin iki katı hız." },
    ],
  },
  {
    id: "eclipse", num: 2, flagship: true,
    name: "The Eclipse Chase", nameTr: "Güneş Tutulmasının Peşinde",
    date: "30 June 1973", dateTr: "30 Haziran 1973",
    craft: "Concorde 001", reg: "F-WTSS",
    paths: [["LPA", "NDJ"]],
    stats: [
      { l: "Totality", lTr: "Tam tutulma", v: "74 min", vTr: "74 dk" },
      { l: "Speed", lTr: "Hız", v: "Mach 2.02", vTr: "Mach 2,02" },
      { l: "Altitude", lTr: "İrtifa", v: "58,000 ft", vTr: "58.000 ft" },
    ],
    desc: "Concorde's most extraordinary flight. To watch a total solar eclipse, prototype 001 raced the Moon's shadow across the Sahara at Mach 2 — stretching 7 minutes of totality on the ground into 74 minutes in the air, a record that still stands.",
    descTr: "Concorde'un en olağanüstü uçuşu. Tam güneş tutulmasını izlemek için prototip 001, Ay'ın gölgesini Sahra üzerinde Mach 2 hızıyla kovaladı — yerden en fazla 7 dakika izlenebilen tam tutulmayı havada 74 dakikaya çıkardı; bu rekor hâlâ kırılmış değil.",
    beats: [
      { en: "30 June 1973. On the ground, this eclipse's totality lasts at most 7 minutes. Astronomers want more.", tr: "30 Haziran 1973. Bu tutulmanın tam evresi yerden en fazla 7 dakika izlenebiliyor. Gökbilimcilerin gözü daha yukarıda." },
      { en: "001 has been fitted with roof portholes and cameras. It launches from Las Palmas to meet the shadow.", tr: "001'in tavanına gözlem pencereleri ve kameralar yerleştirildi. Uçak, gölgeyle buluşmak için Las Palmas'tan havalanıyor." },
      { en: "It intercepts the path of totality over Mauritania within one second of the plan.", tr: "Tam tutulma yolunu Moritanya üzerinde, plandan yalnızca bir saniye sapmayla yakalıyor." },
      { en: "At Mach 2 and 58,000 ft, Concorde flies inside the Moon's umbra, chasing it east across the Sahara.", tr: "Mach 2'de, 58.000 fit irtifada Concorde, Ay'ın tam gölgesinin içinde uçuyor; gölgeyi Sahra boyunca doğuya doğru kovalıyor." },
      { en: "74 minutes of totality — ten times what anyone below sees — before landing at Fort-Lamy (today N'Djamena).", tr: "74 dakikalık tam tutulma — aşağıdaki herkesin gördüğünün on katı — ardından Fort-Lamy'ye (bugünkü N'Djamena) iniş." },
    ],
  },
  {
    id: "service", num: 3, pin: "BAH",
    name: "First Scheduled Service", nameTr: "İlk Tarifeli Sefer",
    date: "21 January 1976", dateTr: "21 Ocak 1976",
    craft: "G-BOAA (BA) · F-BVFA (AF)", reg: "BA300 / AF025",
    paths: [["LHR", "BAH"], ["CDG", "DKR", "GIG"]],
    stats: [
      { l: "London →", lTr: "Londra →", v: "Bahrain", vTr: "Bahreyn" },
      { l: "Paris →", lTr: "Paris →", v: "Rio via Dakar", vTr: "Dakar üzerinden Rio" },
      { l: "Airlines", lTr: "Havayolu", v: "2, same minute", vTr: "2 · aynı dakika" },
    ],
    desc: "Supersonic travel goes commercial. At the exact same moment, British Airways lifted off from London for Bahrain and Air France left Paris for Rio via Dakar — two airlines starting the world's first scheduled supersonic services together.",
    descTr: "Süpersonik uçuş tarifeli sefere dönüşüyor. Aynı dakikada British Airways Londra'dan Bahreyn'e, Air France Paris'ten Dakar üzerinden Rio'ya havalandı — iki havayolu, dünyanın ilk tarifeli süpersonik seferlerini birlikte başlattı.",
    beats: [
      { en: "21 January 1976, 11:40. Two Concordes wait on two runways, about 215 miles apart.", tr: "21 Ocak 1976, 11:40. İki Concorde, yaklaşık 350 km arayla iki pistte bekliyor." },
      { en: "They roll together: BA300 out of Heathrow for Bahrain, AF025 out of Paris for Rio via Dakar.", tr: "Birlikte kalkıyorlar: Heathrow'dan Bahreyn'e BA300, Paris'ten Dakar üzerinden Rio'ya AF025." },
      { en: "Cabins of paying passengers cross the Mediterranean and the Atlantic at twice the speed of sound.", tr: "Bilet almış yolcularla dolu kabinler, Akdeniz'i ve Atlantik'i ses hızının iki katında geçiyor." },
      { en: "Twelve years of development become a timetable. The supersonic airline era has begun.", tr: "On iki yıllık geliştirme bir tarifeye dönüşüyor. Süpersonik havayolu çağı başladı." },
    ],
  },
  {
    id: "jfk", num: 4, pin: "JFK",
    name: "First New York Service", nameTr: "İlk New York Seferi",
    date: "22 November 1977", dateTr: "22 Kasım 1977",
    craft: "British Airways · Air France", reg: "LHR & CDG → JFK",
    paths: [["LHR", "JFK"], ["CDG", "JFK"]],
    stats: [
      { l: "Route", lTr: "Rota", v: "→ New York JFK" },
      { l: "Crossing", lTr: "Geçiş", v: "≈3.5 h", vTr: "≈3,5 sa" },
    ],
    desc: "The route Concorde was made for. After a long fight over noise, both airlines finally began flying to New York — a sub-3.5-hour Atlantic crossing that made a same-day return to London or Paris genuinely possible.",
    descTr: "Concorde'un asıl yapılış sebebi olan rota. Gürültü yüzünden yıllarca süren tartışmaların ardından iki havayolu da sonunda New York'a uçmaya başladı — Londra'ya ya da Paris'e aynı gün dönmeyi gerçekten mümkün kılan, 3,5 saatin altında bir Atlantik geçişi.",
    beats: [
      { en: "New York had resisted Concorde for years, worried about the noise. In late 1977 the doors finally open.", tr: "New York, gürültüden endişelenerek yıllarca Concorde'a direndi. 1977 sonunda kapılar nihayet açılıyor." },
      { en: "22 November 1977: London and Paris both launch for John F. Kennedy airport.", tr: "22 Kasım 1977: Londra ve Paris, ikisi de John F. Kennedy havalimanına doğru havalanıyor." },
      { en: "Westbound at Mach 2, Concorde almost keeps pace with the clock across the time zones.", tr: "Mach 2'yle batıya uçan Concorde, saat dilimlerini geçerken âdeta zamana karşı yarışıyor." },
      { en: "This becomes the flagship route — the reason Concorde existed — for the next 26 years.", tr: "Bu rota, sonraki 26 yıl boyunca Concorde'un amiral gemisi — ve var oluş sebebi — olacak." },
    ],
  },
  {
    id: "singapore", num: 5, pin: "SIN",
    name: "Singapore Service", nameTr: "Singapur Seferi",
    date: "1977–1980", dateTr: "1977–1980",
    craft: "British Airways", reg: "via Bahrain",
    paths: [["LHR", "BAH", "SIN"]],
    stats: [
      { l: "Route", lTr: "Rota", v: "LHR–BAH–SIN" },
      { l: "Livery", lTr: "Boyama", v: "Two airlines", vTr: "İki havayolu" },
      { l: "Era", lTr: "Dönem", v: "1977–80" },
    ],
    desc: "Concorde goes east. British Airways extended the London–Bahrain run all the way to Singapore, flying an aircraft painted in Singapore Airlines colours on one side and British Airways on the other — a genuine two-flag Concorde.",
    descTr: "Concorde doğuya açılıyor. British Airways, Londra–Bahreyn seferini Singapur'a kadar uzattı; uçağın bir tarafı Singapore Airlines, diğer tarafı British Airways renklerindeydi — gerçek anlamda iki bayraklı bir Concorde.",
    beats: [
      { en: "British Airways pushes Concorde beyond the Atlantic, eastward toward Asia.", tr: "British Airways, Concorde'u Atlantik'in ötesine, doğuya — Asya'ya uzatıyor." },
      { en: "London to Singapore, with a stop in Bahrain to refuel the thirsty supersonic engines.", tr: "Londra'dan Singapur'a; yakıta doymayan süpersonik motorlar için Bahreyn'de bir ikmal molası." },
      { en: "One aircraft wears Singapore Airlines colours to port and British Airways to starboard.", tr: "Bir uçak sol tarafında Singapore Airlines, sağ tarafında British Airways renklerini taşıyor." },
      { en: "Diplomatic overflight rows cut the route short by 1980 — but the two-flag jet is unforgettable.", tr: "Diplomatik hava sahası anlaşmazlıkları rotayı 1980'de sonlandırıyor — ama iki bayraklı jet akıllardan çıkmıyor." },
    ],
  },
  {
    id: "record", num: 6,
    name: "Atlantic Speed Record", nameTr: "Atlantik Hız Rekoru",
    date: "7 February 1996", dateTr: "7 Şubat 1996",
    craft: "British Airways", reg: "G-BOAD",
    paths: [["JFK", "LHR"]],
    stats: [
      { l: "Time", lTr: "Süre", v: "2h 52m 59s", vTr: "2 sa 52 dk 59 sn" },
      { l: "Avg speed", lTr: "Ort. hız", v: "≈1,250 mph", vTr: "≈2.010 km/h" },
      { l: "Aircraft", lTr: "Uçak", v: "G-BOAD" },
    ],
    desc: "The fastest civil Atlantic crossing ever flown. Helped by a ferocious tailwind, G-BOAD ran from New York to London in 2 hours, 52 minutes and 59 seconds — a record no passenger aircraft has touched since.",
    descTr: "Bugüne dek uçulmuş en hızlı sivil Atlantik geçişi. Sert bir kuyruk rüzgârının da yardımıyla G-BOAD, New York'tan Londra'ya 2 saat 52 dakika 59 saniyede uçtu — o günden beri hiçbir yolcu uçağının yaklaşamadığı bir rekor.",
    beats: [
      { en: "7 February 1996. A powerful jet-stream tailwind is pushing east across the Atlantic.", tr: "7 Şubat 1996. Güçlü bir jet akımı, Atlantik üzerinde doğuya doğru esiyor." },
      { en: "G-BOAD leaves New York and climbs to cruise at Mach 2, riding winds gusting past 175 mph.", tr: "G-BOAD New York'tan kalkıp Mach 2 seyrine tırmanıyor; arkasında 280 km/h'yi aşan kuyruk rüzgârı var." },
      { en: "Ground speed soars toward 1,250 mph — the sea below crawls past astonishingly fast.", tr: "Yer hızı 2.000 km/h'ye dayanıyor — altındaki okyanus şaşırtıcı bir hızla akıp gidiyor." },
      { en: "Wheels down at Heathrow: 2h 52m 59s. Nearly 30 years on, nothing has beaten it.", tr: "Heathrow'a teker koyuş: 2 sa 52 dk 59 sn. Aradan geçen otuz yıla yakın sürede bu rekoru kimse geçemedi." },
    ],
  },
  {
    id: "world", num: 7,
    view: { lat: 28, lng: -35, altitude: 2.3 }, // a lap of the planet has no useful centre
    name: "Round-the-World Record", nameTr: "Dünya Turu Rekoru",
    date: "15–16 August 1995", dateTr: "15–16 Ağustos 1995",
    craft: "Air France (charter)", reg: "F-BTSD",
    paths: [["JFK", "TLS", "DXB", "DMK", "GUM", "HNL", "ACA", "JFK"]],
    stats: [
      { l: "Time", lTr: "Süre", v: "31h 27m 49s", vTr: "31 sa 27 dk 49 sn" },
      { l: "Fuel stops", lTr: "Yakıt molası", v: "6" },
      { l: "Aircraft", lTr: "Uçak", v: "F-BTSD" },
    ],
    desc: "A whole planet at Mach 2. On a chartered eastbound circumnavigation, F-BTSD flew around the world from New York in 31 hours, 27 minutes and 49 seconds — six refuelling stops, one supersonic lap of the Earth, a record that still stands.",
    descTr: "Koca bir gezegen, Mach 2 hızında. Doğu yönlü bir charter dünya turunda F-BTSD, New York'tan başlayarak dünyanın çevresini 31 saat 27 dakika 49 saniyede dolaştı — altı yakıt molasıyla tek bir süpersonik tur; rekor bugün de geçerli.",
    beats: [
      { en: "August 1995. A charter sets out to circle the globe eastbound, as fast as a Concorde can.", tr: "Ağustos 1995. Bir charter uçuşu, dünyayı bir Concorde'un dolaşabileceği en yüksek hızla doğuya doğru turlamak için yola çıkıyor." },
      { en: "From New York it hops Toulouse, Dubai, Bangkok, Guam, Honolulu, Acapulco — six quick fuel stops.", tr: "New York'tan Toulouse, Dubai, Bangkok, Guam, Honolulu, Acapulco'ya sıçrıyor — altı hızlı yakıt molası." },
      { en: "Between each stop it cruises at twice the speed of sound, chasing daylight around the world.", tr: "Her molanın arasında sesin iki katı hızda seyrederek gün ışığını dünya çevresinde kovalıyor." },
      { en: "Back at New York in 31h 27m 49s — the fastest circumnavigation by an airliner, then and now.", tr: "31 sa 27 dk 49 sn sonra yeniden New York — bir yolcu uçağıyla yapılmış gelmiş geçmiş en hızlı dünya turu." },
    ],
  },
  {
    id: "royal", num: 8, pin: "KWI",
    name: "A Royal Charter", nameTr: "Kraliyet Seferi",
    date: "February 1979", dateTr: "Şubat 1979",
    craft: "British Airways", reg: "G-BOAE",
    paths: [["LHR", "KWI"]],
    stats: [
      { l: "Route", lTr: "Rota", v: "London → Kuwait", vTr: "Londra → Kuveyt" },
      { l: "Occasion", lTr: "Vesile", v: "State visit", vTr: "Devlet ziyareti" },
      { l: "Aircraft", lTr: "Uçak", v: "G-BOAE" },
    ],
    desc: "Concorde as a flying head of state. Queen Elizabeth II used Concorde for several royal tours; in February 1979 she flew from London to Kuwait aboard G-BOAE to begin a state visit to the Gulf.",
    descTr: "Kraliyet hizmetinde bir Concorde. Kraliçe II. Elizabeth birçok resmî gezisinde Concorde'la uçtu; Şubat 1979'da, Körfez'e yapacağı devlet ziyaretinin başlangıcında G-BOAE ile Londra'dan Kuveyt'e uçtu.",
    beats: [
      { en: "For the grandest state visits, the fastest airliner in the world becomes a royal transport.", tr: "En görkemli devlet ziyaretleri için dünyanın en hızlı yolcu uçağı bir kraliyet aracına dönüşüyor." },
      { en: "February 1979: Queen Elizabeth II boards G-BOAE at Heathrow, bound for Kuwait.", tr: "Şubat 1979: Kraliçe II. Elizabeth, Kuveyt'e gitmek üzere Heathrow'da G-BOAE'ye biniyor." },
      { en: "A supersonic dash down Europe and across Arabia opens her tour of the Gulf states.", tr: "Avrupa'nın ve Arabistan'ın üzerinden süpersonik bir sıçrayışla Körfez ülkeleri turu başlıyor." },
      { en: "Concorde carried her again — to Barbados, the US and beyond — a jet fit for a queen.", tr: "Concorde onu tekrar taşıdı — Barbados'a, ABD'ye ve ötesine — bir kraliçeye yakışan bir jet." },
    ],
  },
  {
    id: "barbados", num: 9,
    name: "The Barbados Run", nameTr: "Barbados Seferi",
    date: "BA seasonal", dateTr: "BA · sezonluk",
    craft: "British Airways", reg: "LHR → BGI",
    paths: [["LHR", "BGI"]],
    stats: [
      { l: "Route", lTr: "Rota", v: "London → Bridgetown", vTr: "Londra → Bridgetown" },
      { l: "Style", lTr: "Tarz", v: "Winter sun", vTr: "Kış güneşi" },
      { l: "Distance", lTr: "Mesafe", v: "≈4,200 mi", vTr: "≈6.800 km" },
    ],
    desc: "The glamorous holiday route. For years British Airways flew a seasonal Concorde service from London to Barbados — Friday-afternoon London, Friday-evening Caribbean, the most stylish way to reach the winter sun.",
    descTr: "Gösterişli tatil rotası. British Airways yıllarca Londra'dan Barbados'a sezonluk bir Concorde seferi uçurdu — Cuma öğleden sonra Londra, Cuma akşamı Karayipler; kış güneşine ulaşmanın en şık yolu.",
    beats: [
      { en: "Concorde wasn't only for business — it also flew Britain to the beach.", tr: "Concorde yalnızca iş için değildi — Britanya'yı sahile de uçurdu." },
      { en: "A seasonal service left London for Bridgetown, Barbados, out across the open Atlantic.", tr: "Sezonluk bir sefer, açık Atlantik üzerinden Londra'dan Barbados'un başkenti Bridgetown'a kalkıyordu." },
      { en: "Passengers left a grey London afternoon and stepped into Caribbean evening the same day.", tr: "Yolcular gri bir Londra öğleden sonrasını bırakıp aynı gün Karayip akşamına adım atıyordu." },
      { en: "For a generation it was the most glamorous holiday flight in the world.", tr: "Bir kuşak için dünyanın en gösterişli tatil uçuşuydu." },
    ],
  },
  {
    id: "paris", num: 10, memorial: true,
    name: "The Paris Accident", nameTr: "Paris Kazası",
    date: "25 July 2000", dateTr: "25 Temmuz 2000",
    craft: "Air France Flight 4590", reg: "F-BTSC",
    paths: [["CDG"]],
    stats: [],
    desc: "On 25 July 2000, Air France Flight 4590 crashed shortly after take-off from Paris. All 109 people on board and four on the ground were killed. It was the only fatal accident in Concorde's career, and it led directly to the fleet being grounded.",
    descTr: "25 Temmuz 2000'de Air France 4590 sefer sayılı uçak, Paris'ten kalkıştan kısa süre sonra düştü. Uçaktaki 109 kişinin tümü ve yerdeki dört kişi hayatını kaybetti. Bu, Concorde'un kariyerindeki tek ölümlü kazaydı ve doğrudan filonun uçuştan alınmasına yol açtı.",
    memorialNote: "Remembered here without a fly-through, in respect for those who died. An investigation traced the cause to debris on the runway that ruptured a fuel tank on take-off.",
    memorialNoteTr: "Hayatını kaybedenlere saygıyla; bu uçuş burada animasyonsuz anılıyor. Soruşturma, kazanın nedenini pistteki bir parçanın kalkış sırasında yakıt tankını yırtmasına bağladı.",
  },
  {
    id: "last", num: 11, pin: "LHR",
    name: "The Last Flight", nameTr: "Son Uçuş",
    date: "24 October 2003", dateTr: "24 Ekim 2003",
    craft: "British Airways", reg: "G-BOAG",
    paths: [["JFK", "LHR"]],
    stats: [
      { l: "Final service", lTr: "Son sefer", v: "JFK → LHR" },
      { l: "At Heathrow", lTr: "Heathrow'da", v: "3 landed together", vTr: "3'ü birlikte indi" },
      { l: "Service", lTr: "Hizmet", v: "27 years", vTr: "27 yıl" },
    ],
    desc: "The end of the supersonic age. On 24 October 2003 British Airways flew Concorde's last commercial service from New York to London, where three Concordes landed at Heathrow within minutes of each other before crowds of thousands — closing 27 years of scheduled supersonic flight.",
    descTr: "Süpersonik çağın sonu. 24 Ekim 2003'te British Airways, Concorde'un son ticari seferini New York'tan Londra'ya uçurdu; Heathrow'a binlerce kişinin önünde dakikalar arayla üç Concorde indi — 27 yıllık tarifeli süpersonik uçuş böyle kapandı.",
    beats: [
      { en: "24 October 2003. Rising costs and falling demand have ended the programme. This is the last day.", tr: "24 Ekim 2003. Artan maliyetler ve azalan talep programın sonunu getirdi. Bugün, son gün." },
      { en: "The final commercial Concorde leaves New York for London one last time.", tr: "Son ticari Concorde, son kez New York'tan Londra'ya kalkıyor." },
      { en: "Three Concordes converge on Heathrow and land within minutes of each other.", tr: "Üç Concorde Heathrow'a yönelip dakikalar arayla iniyor." },
      { en: "Thousands watch. After 27 years, scheduled supersonic passenger flight comes to an end.", tr: "Binlerce kişi izliyor. 27 yılın ardından tarifeli süpersonik yolcu uçuşu son buluyor." },
    ],
  },
];

// ============================================================
//  Globe (same look as thy-globe: pale çini sea, near-white land)
// ============================================================
const globeEl = document.getElementById("globe");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const globe = Globe()(globeEl)
  .globeImageUrl(null)
  .backgroundColor("rgba(0,0,0,0)")
  .globeCurvatureResolution(1.5) // rounder horizon than the default 4°
  .showAtmosphere(true)
  .atmosphereColor("#1f9e93")
  .atmosphereAltitude(0.16)
  .polygonCapColor(() => "rgba(250,247,242,0.95)")
  .polygonSideColor(() => "rgba(0,0,0,0)")
  .polygonStrokeColor(() => "rgba(36,67,155,0.75)")
  .polygonAltitude(0.006)
  .polygonsTransitionDuration(0)
  .labelLat(d => d.lat).labelLng(d => d.lng)
  .labelText(() => "")       // names are upright HTML chips, see makeMarker
  .labelAltitude(0.012)      // above the land (0.006), or the dots sink into it
  .labelColor(() => "#1b3a86")
  .labelDotRadius(0.6).labelResolution(3)
  .ringLat(d => d[0]).ringLng(d => d[1])
  .ringColor(() => (tt) => `rgba(232,25,50,${Math.max(0, 1 - tt)})`)
  .ringMaxRadius(2.6).ringPropagationSpeed(1.8).ringRepeatPeriod(1500)
  .htmlLat(d => d.lat).htmlLng(d => d.lng).htmlAltitude(0.02)
  .htmlTransitionDuration(0)
  .htmlElement(d => makeMarker(d));

globe.globeMaterial().color.set("#cde6e2"); // pale turquoise sea
if (globe.htmlElementVisibilityModifier) {
  globe.htmlElementVisibilityModifier((el, vis) => { el.style.opacity = vis ? 1 : 0; el.style.pointerEvents = vis ? "auto" : "none"; });
}

let detailedMap = false;
// light 110m map first, so there is something to see straight away
fetch("/countries-110m.geojson")
  .then(r => r.json())
  .then(geo => { if (!detailedMap) globe.polygonsData(geo.features); });

const controls = globe.controls();
controls.autoRotate = false;   // stay put when the user lets go of the mouse
// SolidWorks-style orbit: left OR middle mouse rotates; wheel zooms; right pans.
// 0 = ROTATE, 1 = DOLLY, 2 = PAN in three's MOUSE enum.
controls.mouseButtons = { LEFT: 0, MIDDLE: 0, RIGHT: 2 };
globe.pointOfView({ lat: 30, lng: 5, altitude: 2.5 });

// ============================================================
//  3D low-poly Concorde (primitive fallback; GLB is a 1-flag swap)
// ============================================================
// Real Concorde model: the Sketchfab original reduced to one untextured mesh
// (1.6 MB → 0.2 MB). The page falls back to the primitive if it can't load, and
// shows the CC BY attribution below (required wherever the work is used).
const CONCORDE_GLB_URL = "/assets/concorde-model/concorde.glb";
const MODEL_CREDIT = {
  en: '3D model: “Concorde” by manilov.ap · CC BY 4.0 · simplified',
  tr: '3B model: manilov.ap’ın “Concorde” modeli · CC BY 4.0 · sadeleştirildi',
  url: "https://sketchfab.com/3d-models/concorde-6d95290363474798a429a38bbf9ad49d",
};

const THREE = window.THREE;
let planeObj = null;      // THREE.Group riding the arc
let shadowDisc = null;    // Moon's umbra for the eclipse flight
const GLOBE_R = 100;      // three-globe radius (scene units)

// graphite so the aircraft reads as a crisp silhouette on the pale globe
// (plain white was invisible against the near-white land)
const PLANE_COLOR = 0x2b2f36;
function buildPrimitiveConcorde() {
  if (!THREE) return null;
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: PLANE_COLOR, roughness: 0.5, metalness: 0.2 });
  const wingMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.55, metalness: 0.15 });
  // fuselage: a long thin needle, nose along +Z
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 3.2, 12), white);
  fus.rotation.x = Math.PI / 2;
  g.add(fus);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.1, 12), white);
  nose.rotation.x = Math.PI / 2;
  nose.position.z = 2.1;
  g.add(nose);
  const tailCone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.7, 12), white);
  tailCone.rotation.x = -Math.PI / 2;
  tailCone.position.z = -1.9;
  g.add(tailCone);
  // delta wing: a flat triangle, widest at the back (ogival-ish)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 1.5); wingShape.lineTo(1.5, -1.6); wingShape.lineTo(-1.5, -1.6); wingShape.lineTo(0, 1.5);
  const wing = new THREE.Mesh(new THREE.ShapeGeometry(wingShape), wingMat);
  wing.rotation.x = -Math.PI / 2;
  wing.position.y = -0.08;
  g.add(wing);
  // tail fin: vertical triangle at the back
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0); finShape.lineTo(0, 0.9); finShape.lineTo(-1.0, 0); finShape.lineTo(0, 0);
  const fin = new THREE.Mesh(new THREE.ShapeGeometry(finShape), wingMat);
  fin.position.set(0, 0.1, -1.8);
  g.add(fin);
  g.scale.setScalar(0.62);
  const holder = new THREE.Group(); // the holder is rescaled per mission
  holder.add(g);
  holder.visible = false;
  return holder;
}

// Afterburner plumes, one per engine: four Olympus 593s in two pairs under the
// wing. Nozzle positions are measured from the model (nose = +Z, aircraft
// centred on the origin, before the holder is scaled).
const NOZZLES = [-0.302, -0.228, 0.228, 0.302].map(x => [x, -0.072, -0.78]);
let plumes = [];
function buildPlumes() {
  const grp = new THREE.Group();
  const layer = (r0, r1, len, core) => {
    const geo = new THREE.CylinderGeometry(r1, r0, len, 14, 24, true);
    geo.translate(0, len / 2, 0);
    geo.rotateX(-Math.PI / 2); // grows from the nozzle towards the tail (−Z)
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uPower: { value: 0 }, uTime: { value: 0 }, uCore: { value: core } },
      vertexShader: `
        varying float vAlong;
        uniform float uPower, uTime;
        void main() {
          vAlong = uv.y;
          vec3 p = position;
          float flicker = 1.0 + 0.05 * sin(uTime * 31.0) + 0.03 * sin(uTime * 53.0);
          p.z *= mix(0.25, 1.0, uPower) * flicker;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      // the bright beads are shock diamonds, as in a real supersonic exhaust
      fragmentShader: `
        varying float vAlong;
        uniform float uPower, uTime, uCore;
        void main() {
          float fade = pow(1.0 - vAlong, 1.3);
          float beads = 0.5 + 0.5 * cos(vAlong * 34.0 - 0.4);
          vec3 outer = mix(vec3(1.0, 0.56, 0.08), vec3(0.91, 0.16, 0.12), smoothstep(0.0, 0.8, vAlong));
          vec3 inner = mix(vec3(1.0, 0.80, 0.30), vec3(1.0, 0.98, 0.86), beads);
          float a = mix(0.50, 0.95 * mix(0.55, 1.0, beads), uCore) * fade * uPower;
          gl_FragColor = vec4(mix(outer, inner, uCore), a);
        }`,
    });
    plumes.push(mat);
    return new THREE.Mesh(geo, mat);
  };
  NOZZLES.forEach(([x, y, z]) => {
    const e = new THREE.Group();
    const glow = layer(0.036, 0.012, 0.95, 0), core = layer(0.022, 0.003, 0.62, 1);
    glow.renderOrder = 2; core.renderOrder = 3;
    e.add(glow, core);
    e.position.set(x, y, z);
    grp.add(e);
  });
  return grp;
}
function setReheat(power, now) {
  if (plumeGroup) plumeGroup.visible = power > 0.01;
  plumes.forEach(m => { m.uniforms.uPower.value = power; m.uniforms.uTime.value = reduceMotion ? 0 : (now / 1000) % 1000; });
}
let plumeGroup = null;

// The Moon's shadow for flight #2: a dark umbra ringed by a softer penumbra,
// laid flat on the globe surface. Rides under Concorde during the fly-through.
function buildShadowDisc() {
  if (!THREE) return null;
  const grp = new THREE.Group();
  const pen = new THREE.Mesh(new THREE.CircleGeometry(4.6, 64),
    new THREE.MeshBasicMaterial({ color: 0x10131c, transparent: true, opacity: 0.22, depthWrite: false }));
  const umb = new THREE.Mesh(new THREE.CircleGeometry(2.7, 64),
    new THREE.MeshBasicMaterial({ color: 0x05070d, transparent: true, opacity: 0.42, depthWrite: false }));
  pen.position.z = -0.02;
  grp.add(pen); grp.add(umb);
  grp.visible = false;
  return grp;
}

function initScene() {
  if (!THREE) return;
  try {
    const scene = globe.scene();
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const dir = new THREE.DirectionalLight(0xffffff, 0.9);
    dir.position.set(1, 1, 1);
    scene.add(dir);
    planeObj = buildPrimitiveConcorde();
    if (planeObj) { plumeGroup = buildPlumes(); planeObj.add(plumeGroup); scene.add(planeObj); }
    shadowDisc = buildShadowDisc();
    if (shadowDisc) scene.add(shadowDisc);
    // Optional GLB swap (kept dormant unless a file is provided).
    if (CONCORDE_GLB_URL) loadConcordeGlb(CONCORDE_GLB_URL);
  } catch (e) { planeObj = null; } // any WebGL/version hiccup: degrade to no model
}

// If the model rides sideways / backwards / rolled, nudge these radians
// [pitch X, yaw Y, roll Z] — applied AFTER the fuselage is auto-aligned to
// +Z. e.g. flying tail-first → [0, Math.PI, 0]; knife-edge → [0,0,Math.PI/2].
const MODEL_ROT = [0, 0, 0];

// Replaces the primitive with a loaded model. Whitened, centred, scaled,
// and auto-oriented so its longest (fuselage) axis points forward.
function loadConcordeGlb(url) {
  import("https://unpkg.com/three@0.149.0/examples/jsm/loaders/GLTFLoader.js")
    .then(m => new m.GLTFLoader().load(url, gltf => {
      const model = gltf.scene;
      model.traverse(o => { if (o.isMesh) o.material = new THREE.MeshStandardMaterial({ color: PLANE_COLOR, roughness: 0.5, metalness: 0.2 }); });
      // centre at origin, scale to ~2.2 units on the long axis
      let box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      model.position.sub(center);
      const inner = new THREE.Group();
      inner.add(model);
      inner.scale.setScalar(2.2 / Math.max(size.x, size.y, size.z || 1));
      // This model bakes an arbitrary tilt into its root node, so its nose is
      // NOT axis-aligned — a bbox heuristic can't orient it. Correct it exactly:
      // map the model's real nose/up/wing directions (derived from its glTF
      // node matrices) onto +Z / +Y / +X. ponytail: hardcoded for THIS model.
      const B = new THREE.Matrix4().makeBasis(
        new THREE.Vector3(0.6262, -0.1414, 0.7667),  // wing → +X
        new THREE.Vector3(0.2203,  0.9754, 0),        // up   → +Y
        new THREE.Vector3(-0.7479, 0.1689, 0.642)     // nose → +Z
      ).transpose();
      inner.quaternion.setFromRotationMatrix(B);
      inner.rotateX(MODEL_ROT[0]); inner.rotateY(MODEL_ROT[1]); inner.rotateZ(MODEL_ROT[2]);
      const holder = new THREE.Group();
      holder.add(inner);
      if (plumeGroup) holder.add(plumeGroup);
      holder.visible = !!(planeObj && planeObj.visible);
      const scene = globe.scene();
      if (planeObj) scene.remove(planeObj);
      scene.add(holder);
      planeObj = holder;
      showModelCredit(); // attribution only once the real model is in use
    }, undefined, () => {/* load failed: keep primitive */}))
    .catch(() => {/* import failed: keep primitive */});
}

let modelLoaded = false;
function showModelCredit() {
  modelLoaded = true;
  const el = document.getElementById("modelCredit");
  el.hidden = false;
  el.innerHTML = `<a href="${MODEL_CREDIT.url}" target="_blank" rel="noreferrer">${t(MODEL_CREDIT.en, MODEL_CREDIT.tr)}</a>`;
}

initScene();

// Then the detailed 50m map (scripts/build_world_map.mjs). globe.gl draws every
// landmass as its own object, which is why 50m was too slow before; here all land
// is one mesh and all borders are one line set. If anything fails, 110m stays.
async function loadDetailedMap() {
  if (!THREE || !window.DecompressionStream) return;
  const res = await fetch("/assets/world-50m.bin.gz");
  if (!res.ok) return;
  let buf = await res.arrayBuffer();
  const head = new Uint8Array(buf, 0, 2);
  if (head[0] === 0x1f && head[1] === 0x8b) { // some servers unpack .gz themselves
    buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  }
  const [nVert, nTri, nLine] = new Uint32Array(buf, 0, 3);
  const dirs = new Int16Array(buf, 12, nVert * 3);
  let at = 12 + (nVert * 3 + (nVert % 2)) * 2;
  const indices = n => { // stored as differences, which compress better
    const d = new Int32Array(buf, at, n), out = new Uint32Array(n);
    at += n * 4;
    for (let i = 0, v = 0; i < n; i++) out[i] = v += d[i];
    return new THREE.BufferAttribute(out, 1);
  };
  const shell = (radius, index) => {
    const pos = new Float32Array(dirs.length), nrm = new Float32Array(dirs.length);
    for (let i = 0; i < dirs.length; i++) { nrm[i] = dirs[i] / 32767; pos[i] = nrm[i] * radius; }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(nrm, 3));
    g.setIndex(index);
    return g;
  };
  const land = new THREE.Mesh(shell(GLOBE_R * 1.006, indices(nTri)),
    new THREE.MeshBasicMaterial({ color: 0xf7f2e9, side: THREE.DoubleSide }));
  const borders = new THREE.LineSegments(shell(GLOBE_R * 1.0066, indices(nLine)),
    new THREE.LineBasicMaterial({ color: 0x24439b, transparent: true, opacity: 0.75 }));
  globe.scene().add(land, borders);
  detailedMap = true;
  globe.polygonsData([]);
}
loadDetailedMap().catch(() => {/* keep the 110m map */});

// ============================================================
//  Route geometry
//  Everything is precomputed once per mission as scene-space points with a
//  running arc length, so each frame only has to look up a distance.
// ============================================================
const D2R = Math.PI / 180, R2D = 180 / Math.PI;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const toVec = ([lat, lng]) => {
  const a = lat * D2R, b = lng * D2R, c = Math.cos(a);
  return [c * Math.cos(b), c * Math.sin(b), Math.sin(a)];
};
const toLatLng = ([x, y, z]) => [Math.asin(clamp(z, -1, 1)) * R2D, Math.atan2(y, x) * R2D];
const norm = v => { const n = Math.hypot(...v) || 1; return v.map(c => c / n); };
function slerp(v0, v1, t) {
  const om = Math.acos(clamp(v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2], -1, 1));
  if (om < 1e-6) return v0.slice();
  const s = Math.sin(om), a = Math.sin((1 - t) * om) / s, b = Math.sin(t * om) / s;
  return [a * v0[0] + b * v1[0], a * v0[1] + b * v1[1], a * v0[2] + b * v1[2]];
}
const angBetween = (p, q) => {
  const v0 = toVec(p), v1 = toVec(q);
  return Math.acos(clamp(v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2], -1, 1));
};

const BASE_ALT = 0.015;       // just clear of the land polygons (0.006)
const POINTS_PER_DEG = 6;

// Ellipse from the field, ~6° out over the Bay of Biscay and back.
function localLoop([lat, lng]) {
  const n = 720, pts = [];
  for (let j = 0; j <= n; j++) {
    const a = 2 * Math.PI * (j / n);
    pts.push(toVec([lat + 1.6 * Math.sin(a), lng - 3.6 + 3.6 * Math.cos(a)]));
  }
  return pts;
}

// → { P: Vector3[], S: cumulative length, total, legs: [{ s0, s1, t0, t1 }], seconds }
function buildRoute(codes) {
  let U = [], joints = [0], peaks = [];
  if (codes.length === 1) {
    U = localLoop(C[codes[0]]);
    joints.push(U.length - 1);
    peaks.push(0.018);
  } else {
    for (let i = 0; i < codes.length - 1; i++) {
      const ang = angBetween(C[codes[i]], C[codes[i + 1]]);
      const v0 = toVec(C[codes[i]]), v1 = toVec(C[codes[i + 1]]);
      const n = Math.max(24, Math.ceil(ang * R2D * POINTS_PER_DEG));
      for (let j = i ? 1 : 0; j <= n; j++) U.push(slerp(v0, v1, j / n));
      joints.push(U.length - 1);
      peaks.push(0.018 + 0.024 * Math.min(1, ang));
    }
    // Round the corners at stopovers: a small moving average, run twice. On a
    // straight great-circle stretch it changes nothing.
    for (let pass = 0; pass < 2 && codes.length > 2; pass++) {
      U = U.map((_, i) => {
        const w = Math.min(8, i, U.length - 1 - i), sum = [0, 0, 0];
        for (let k = i - w; k <= i + w; k++) for (let c = 0; c < 3; c++) sum[c] += U[k][c];
        return norm(sum);
      });
    }
  }
  const P = [], S = [0];
  let leg = 0;
  U.forEach((u, i) => {
    while (leg < peaks.length - 1 && i > joints[leg + 1]) leg++;
    const f = (i - joints[leg]) / (joints[leg + 1] - joints[leg]);
    const r = GLOBE_R * (1 + BASE_ALT + peaks[leg] * smooth(f / 0.35) * smooth((1 - f) / 0.35));
    P.push(new THREE.Vector3(u[1] * r, u[2] * r, u[0] * r)); // globe.gl's axis order
    if (i) S.push(S[i - 1] + P[i].distanceTo(P[i - 1]));
  });
  const total = S[S.length - 1];
  const legs = peaks.map((_, i) => ({ s0: S[joints[i]], s1: S[joints[i + 1]] }));
  const secs = legs.map(l => 4 + (l.s1 - l.s0) / 9);
  const sum = secs.reduce((a, b) => a + b, 0);
  let acc = 0;
  legs.forEach((l, i) => { l.t0 = acc / sum; acc += secs[i]; l.t1 = acc / sum; });
  legs[legs.length - 1].t1 = 1;
  return { P, S, total, legs, seconds: clamp(sum, 16, 62) };
}

// Fractional sample index at arc length s.
function indexAt(route, s) {
  const { S } = route;
  s = clamp(s, 0, route.total);
  let lo = 0, hi = S.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; }
  return lo + (s - S[lo]) / (S[hi] - S[lo] || 1);
}
function pointAt(route, s) {
  const x = indexAt(route, s), i = Math.min(route.P.length - 2, Math.floor(x));
  return route.P[i].clone().lerp(route.P[i + 1], x - i);
}
function tangentAt(route, s, half) {
  const v = pointAt(route, s + half).sub(pointAt(route, s - half));
  return v.lengthSq() < 1e-9 ? new THREE.Vector3(0, 0, 1) : v.normalize();
}
const flat = (v, up) => v.clone().addScaledVector(up, -v.dot(up)).normalize();

// Trapezoidal speed profile: accelerate, cruise, slow down, for each leg.
function legEase(f) {
  const r = 0.2, v = 1 / (1 - r);
  if (f < r) return v * f * f / (2 * r);
  if (f > 1 - r) return 1 - v * (1 - f) * (1 - f) / (2 * r);
  return v * (f - r / 2);
}
function legAt(route, p) {
  const l = route.legs.find(x => p <= x.t1) || route.legs[route.legs.length - 1];
  const f = clamp((p - l.t0) / (l.t1 - l.t0), 0, 1);
  return { f, s: l.s0 + (l.s1 - l.s0) * legEase(f) };
}
// Concorde used reheat for take-off and again to push through Mach 1, then
// supercruised without it: light up on departure, fade out before cruise.
const reheatAt = f => smooth(f / 0.02) * (1 - smooth((f - 0.3) / 0.12));

// A tube along the route, tagged with arc length so a shader can reveal it.
const TUBE_SIDES = 6;
function tubeGeometry(route, radius) {
  const { P, S } = route, pos = [], arc = [], idx = [];
  P.forEach((p, i) => {
    const up = p.clone().normalize();
    const t = P[Math.min(P.length - 1, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize();
    const side = new THREE.Vector3().crossVectors(up, t).normalize();
    const nrm = new THREE.Vector3().crossVectors(t, side);
    for (let k = 0; k < TUBE_SIDES; k++) {
      const a = 2 * Math.PI * k / TUBE_SIDES;
      const v = p.clone().addScaledVector(side, Math.cos(a) * radius).addScaledVector(nrm, Math.sin(a) * radius);
      pos.push(v.x, v.y, v.z);
      arc.push(S[i]);
      if (i) {
        const a0 = (i - 1) * TUBE_SIDES, b0 = i * TUBE_SIDES, n = (k + 1) % TUBE_SIDES;
        idx.push(a0 + k, a0 + n, b0 + k, b0 + k, a0 + n, b0 + n);
      }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("aArc", new THREE.Float32BufferAttribute(arc, 1));
  g.setIndex(idx);
  return g;
}

let routes = [];        // one per path of the selected mission
let routeGroup = null;  // preview line
let trailGroup = null;  // in-flight lines
function disposeGroup(g) {
  if (!g) return null;
  globe.scene().remove(g);
  g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  return null;
}
function addTube(group, route, radius, color, opacity) {
  const m = new THREE.Mesh(tubeGeometry(route, radius), new THREE.MeshBasicMaterial({
    color, transparent: opacity < 1, opacity, side: THREE.DoubleSide,
  }));
  m.userData.route = route;
  group.add(m);
  return m;
}
// In-flight line. "Flown" is everything up to uEdge, "ahead" everything past it;
// both fade out over uSoft so neither runs into the aircraft.
function addTrail(group, route, radius, color, opacity, flown) {
  const m = new THREE.Mesh(tubeGeometry(route, radius), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Vector3(...color) }, uOpacity: { value: opacity },
      uEdge: { value: 0 }, uSoft: { value: camDist * 0.05 }, uSign: { value: flown ? 1 : -1 },
      uReach: { value: flown ? 1e6 : camDist * 1.1 }, // how far ahead the route is hinted
    },
    vertexShader: `
      attribute float aArc;
      varying float vArc;
      void main() { vArc = aArc; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      varying float vArc;
      uniform vec3 uColor;
      uniform float uOpacity, uEdge, uSoft, uSign, uReach;
      void main() {
        float d = (uEdge - vArc) * uSign;
        float a = smoothstep(0.0, uSoft, d) * (1.0 - smoothstep(uReach * 0.3, uReach, d));
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a * uOpacity);
      }`,
  }));
  m.userData = { route, flown };
  m.renderOrder = 1; // after the land, so the land doesn't tint it
  group.add(m);
}
function showPreview() {
  routeGroup = disposeGroup(routeGroup);
  if (!THREE || !current || current.memorial) return;
  routeGroup = new THREE.Group();
  routes.forEach(r => addTube(routeGroup, r, 0.3, 0x24439b, 0.65));
  globe.scene().add(routeGroup);
}
function clearRoute() {
  routeGroup = disposeGroup(routeGroup);
  trailGroup = disposeGroup(trailGroup);
  routes = [];
}

// ============================================================
//  Selection + briefing
// ============================================================
const $ = id => document.getElementById(id);
const rosterList = $("rosterList");
let current = null;   // selected flight
let flying = false;

function label(codes) {
  if (codes.length === 1) return t("local flight", "yerel uçuş");
  return codes.join(" → ");
}

// build roster
FLIGHTS.forEach(f => {
  const b = document.createElement("button");
  b.className = "mission" + (f.memorial ? " memorial" : "");
  b.setAttribute("role", "listitem");
  b.dataset.id = f.id;
  b.innerHTML =
    `<span class="num">${f.num}</span>` +
    `<span><span class="mtitle">${t(f.name, f.nameTr)}</span>` +
    `<span class="mmeta">${t(f.date, f.dateTr)} · ${label(f.paths[0])}</span></span>`;
  b.onclick = () => selectFlight(f);
  rosterList.appendChild(b);
});
$("roster").classList.add("collapsed"); // bubbles are primary; list is opt-in

// ---- clickable mission pins on the globe ----
const tip = $("tip");
function showTip(f, e) {
  tip.innerHTML = `<b>${f.num}. ${t(f.name, f.nameTr)}</b><br>${t(f.date, f.dateTr)}`;
  tip.style.display = "block"; moveTip(e);
}
function moveTip(e) { tip.style.left = e.clientX + 14 + "px"; tip.style.top = e.clientY + 14 + "px"; }
function hideTip() { tip.style.display = "none"; }

// Pin placement: `pin` on a flight anchors it at that airport (used where
// a great-circle midpoint lands somewhere confusing — LHR→BAH's midpoint
// is over Turkey — or where same-corridor routes would stack). Otherwise:
// multi-stop routes pin at their middle waypoint, simple routes at the
// route midpoint, local/memorial flights at their field.
function anchorOf(f) {
  if (f.pin) return C[f.pin].slice();
  const wp = f.paths[0];
  if (wp.length === 1) return C[wp[0]].slice();
  if (wp.length > 2) return C[wp[Math.floor(wp.length / 2)]].slice();
  return toLatLng(slerp(toVec(C[wp[0]]), toVec(C[wp[1]]), 0.5));
}
const bubbleData = FLIGHTS.map(f => { const a = anchorOf(f); return { flight: f, lat: a[0], lng: a[1] }; });

// Airport names as small HTML chips: they stay upright and readable whichever
// way the camera faces, unlike text lying flat on the globe.
function makeMarker(d) {
  if (!d.code) return makeBubble(d);
  const el = document.createElement("div"), chip = document.createElement("span");
  el.className = "airport";
  chip.textContent = d.code;
  el.appendChild(chip);
  d.el = chip;
  return el;
}
let airports = [];
function makeBubble(d) {
  const f = d.flight;
  const el = document.createElement("button");
  el.type = "button";
  el.className = "mbubble" + (f.memorial ? " memorial" : "") + (current && current.id === f.id ? " active" : "");
  el.textContent = f.memorial ? "✤" : f.num;
  el.setAttribute("aria-label", `${t("Mission", "Görev")} ${f.num}: ${t(f.name, f.nameTr)}`);
  el.onclick = e => { e.stopPropagation(); selectFlight(f); };
  el.onmouseenter = e => showTip(f, e);
  el.onmousemove = e => moveTip(e);
  el.onmouseleave = hideTip;
  el.onwheel = e => { e.preventDefault(); globe.renderer().domElement.dispatchEvent(new WheelEvent(e.type, e)); };
  return el;
}
// In flight only the airport names stay, so pins don't block the route.
function refreshMarkers() { globe.htmlElementsData(flying ? [...airports] : [...airports, ...bubbleData.map(d => ({ ...d }))]); }
refreshMarkers();

// Camera position that frames a whole mission.
function overviewOf(f) {
  // a tall phone screen shows less width, so stand further back
  const back = innerWidth < innerHeight ? 1.7 : 1;
  if (f.view) return { ...f.view, altitude: f.view.altitude * back };
  const all = f.paths.flat().map(c => C[c]);
  // normalise the sum: toLatLng expects a unit vector
  const mid = norm(all.map(toVec).reduce((a, v) => a.map((x, i) => x + v[i]), [0, 0, 0]));
  const [lat, lng] = toLatLng(mid);
  let spread = 0.15;
  all.forEach(a => all.forEach(b => { spread = Math.max(spread, angBetween(a, b)); }));
  return { lat, lng, altitude: clamp(0.45 + spread * 1.1, 0.7, 2.1) * back };
}

function selectFlight(f) {
  if (flying) stopFlight();
  current = f;
  [...rosterList.children].forEach(c => c.classList.toggle("active", c.dataset.id === f.id));

  const br = $("briefing");
  br.hidden = false;
  br.classList.toggle("memorial", !!f.memorial);
  br.scrollTop = 0;
  $("btag").innerHTML = f.memorial
    ? t("In memory", "Anısına")
    : `<span class="tulip" aria-hidden="true"></span> ${t("Mission", "Görev")} ${f.num}`;
  $("btitle").textContent = t(f.name, f.nameTr);
  $("bdate").textContent = t(f.date, f.dateTr);
  $("bcraft").innerHTML =
    `<b>${f.craft}</b>${f.reg ? " · " + f.reg : ""}<br>${label(f.paths[0])}`;
  const chips = $("bchips");
  chips.innerHTML = "";
  f.stats.forEach(s => {
    const c = document.createElement("span");
    c.className = "chip";
    c.innerHTML = `<b>${t(s.v, s.vTr || s.v)}</b><span>${t(s.l, s.lTr)}</span>`;
    chips.appendChild(c);
  });
  chips.style.display = f.stats.length ? "flex" : "none";
  $("bdesc").textContent = t(f.desc, f.descTr);

  // memorial vs flyable
  $("flyBtn").hidden = !!f.memorial;
  const mem = $("bmemorial");
  if (f.memorial) {
    mem.hidden = false;
    mem.textContent = t(f.memorialNote, f.memorialNoteTr);
  } else mem.hidden = true;

  // draw the route (faint preview) + endpoint labels/rings + focus camera
  clearRoute();
  if (THREE && !f.memorial) routes = f.paths.map(buildRoute);
  showPreview(); // memorial: no route, just the point
  airports = airportsOf(f);
  showAirports();
  refreshMarkers(); // also updates the active pin highlight
  viewFrom(overviewOf(f), 1100);

  $("roster").classList.add("collapsed");
  $("rosterToggle").setAttribute("aria-expanded", "false");
}

function showAirports() {
  globe.labelDotRadius(0.6);
  globe.labelsData(airports);
  globe.ringsData(airports.map(l => [l.lat, l.lng]));
}
function airportsOf(f) {
  const seen = {}, out = [];
  f.paths.forEach(p => p.forEach(code => {
    if (seen[code]) return; seen[code] = 1;
    out.push({ lat: C[code][0], lng: C[code][1], code });
  }));
  return out;
}

$("bclose").onclick = () => {
  current = null;
  clearRoute();
  airports = [];
  $("briefing").hidden = true;
  [...rosterList.children].forEach(c => c.classList.remove("active"));
  globe.labelsData([]); globe.ringsData([]);
  refreshMarkers();
};

// ============================================================
//  Fly-through engine
//  One clock: the camera hook below runs once per rendered frame and moves the
//  aircraft, trail and camera together. Driving them from separate frame loops
//  put the camera one step behind the aircraft, which showed up as jitter.
// ============================================================
let progress = 0, playing = false, lastTs = 0, duration = 16000, shownBeat = null;
let camDist = 30;
const PLANE_FIT = 13;               // camera distance per unit of aircraft scale
let camMode = "orbit";              // "orbit" (globe.gl's own) | "chase" | "release"
let blend = null;                   // { t0, ms, from } while moving between poses
let releaseView = null;
const camOffset = { x: 0, y: 0 };   // keeps the subject clear of the open panel
const $scrub = $("scrub");

function beatIndex(f, p) { return Math.min(f.beats.length - 1, Math.floor(p * f.beats.length)); }

function chasePose() {
  const r = routes[0], { s } = legAt(r, progress);
  const pos = pointAt(r, s), up = pos.clone().normalize();
  // A wide window turns the camera gradually even where the route bends.
  const fwd = flat(tangentAt(r, s, Math.min(camDist * 0.35, r.total * 0.12)), up);
  return {
    pos: pos.clone().addScaledVector(fwd, -camDist * 0.8).addScaledVector(up, camDist * 0.42),
    look: pos.clone().addScaledVector(fwd, camDist * 0.08),
    up,
  };
}
function orbitPose(v) {
  const c = globe.getCoords(v.lat, v.lng, v.altitude);
  return { pos: new THREE.Vector3(c.x, c.y, c.z), look: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) };
}
function currentPose() {
  const cam = globe.camera(), dir = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
  return {
    pos: new THREE.Vector3().copy(cam.position),
    look: new THREE.Vector3().copy(cam.position).addScaledVector(dir, camMode === "chase" ? camDist * 0.95 : cam.position.length()),
    up: new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion),
  };
}
// Swing around the globe rather than cutting a straight line through it.
function mixPose(a, b, k) {
  const ra = a.pos.length(), rb = b.pos.length();
  const na = a.pos.clone().normalize(), nb = b.pos.clone().normalize();
  const dir = slerp([na.x, na.y, na.z], [nb.x, nb.y, nb.z], k);
  return {
    pos: new THREE.Vector3(...dir).multiplyScalar(ra + (rb - ra) * k),
    look: a.look.clone().lerp(b.look, k),
    up: a.up.clone().lerp(b.up, k).normalize(),
  };
}
function applyPose(p) {
  const cam = globe.camera();
  cam.up.copy(p.up);
  cam.position.copy(p.pos);
  cam.lookAt(p.look.x, p.look.y, p.look.z);
}

const latLngAlt = v => { const g = globe.toGeoCoords(v); return [g.lat, g.lng, g.altitude]; };
function placeAircraft(now) {
  const { f, s } = legAt(routes[0], progress);
  const pos = pointAt(routes[0], s), up = pos.clone().normalize();
  const fwd = tangentAt(routes[0], s, camDist * 0.05);
  const left = new THREE.Vector3().crossVectors(up, fwd).normalize();
  const top = new THREE.Vector3().crossVectors(fwd, left).normalize();
  // Bank into turns, in proportion to how fast the heading is changing.
  const h = Math.min(camDist * 0.09, routes[0].total * 0.04);
  const m = clamp(s, 2 * h, routes[0].total - 2 * h); // stay on the route at either end
  const t1 = flat(tangentAt(routes[0], m - h, h), up), t2 = flat(tangentAt(routes[0], m + h, h), up);
  const turn = new THREE.Vector3().crossVectors(t1, t2).dot(up);
  const bank = clamp(turn * 1.1, -0.6, 0.6) * smooth(Math.min(s, routes[0].total - s) / (4 * h)); // wings level on the ground
  if (planeObj) {
    planeObj.position.copy(pos);
    planeObj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(left, top, fwd));
    planeObj.rotateZ(-bank);
    planeObj.scale.setScalar(camDist / PLANE_FIT); // same apparent size on every mission
    planeObj.visible = true;
  }
  setReheat(reheatAt(f), now);

  if (shadowDisc) {
    shadowDisc.visible = current.id === "eclipse";
    if (shadowDisc.visible) {
      shadowDisc.position.copy(up).multiplyScalar(GLOBE_R * 1.011);
      shadowDisc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), up);
    }
  }
  if (trailGroup) trailGroup.children.forEach(m => {
    const { route: r, flown } = m.userData, lead = r === routes[0];
    // only the lead route has an aircraft on it: clear its tail and nose
    const gap = !lead ? 0 : (flown ? -1.55 : 1.6) * camDist / PLANE_FIT;
    m.material.uniforms.uEdge.value = (lead ? s : legAt(r, progress).s) + gap;
  });

  // An airport label steps aside while the aircraft is on top of it.
  const me = globe.getScreenCoords(...latLngAlt(pos));
  airports.forEach(a => {
    if (!a.el) return;
    const at = globe.getScreenCoords(a.lat, a.lng, 0.012);
    a.el.classList.toggle("near", Math.abs(at.x - me.x) < 80 && at.y - me.y > -100 && at.y - me.y < 110);
  });

  const b = beatIndex(current, progress);
  if (b !== shownBeat) {
    shownBeat = b;
    $("hudCap").innerHTML = `<b>${current.num}.</b> ${t(current.beats[b].en, current.beats[b].tr)}`;
  }
  $scrub.value = Math.round(progress * 1000);
}

// Shift the picture so an open briefing doesn't cover what it describes.
function updateOffset(dt) {
  const w = globeEl.clientWidth, h = globeEl.clientHeight;
  const open = !$("briefing").hidden && !flying, narrow = matchMedia("(max-width: 900px)").matches;
  const tx = open && !narrow ? 180 : 0;
  const ty = open && narrow ? h * 0.27 : flying ? h * 0.05 : 0;
  const k = reduceMotion ? 1 : 1 - Math.exp(-dt / 180);
  camOffset.x += (tx - camOffset.x) * k;
  camOffset.y += (ty - camOffset.y) * k;
  const cam = globe.camera();
  if (Math.abs(camOffset.x) < 0.3 && Math.abs(camOffset.y) < 0.3) {
    if (cam.view && cam.view.enabled) cam.clearViewOffset();
  } else cam.setViewOffset(w, h, camOffset.x, camOffset.y, w, h);
}

function hookCamera() {
  const c = globe.controls(), orbitUpdate = c.update.bind(c);
  let last = performance.now();
  c.update = function (...args) {
    const now = performance.now(), dt = Math.min(100, now - last);
    last = now;
    updateOffset(dt);
    if (camMode === "orbit") return orbitUpdate(...args);
    if (flying) {
      if (playing) {
        progress = Math.min(1, progress + dt / duration);
        if (progress >= 1) pause();
      }
      placeAircraft(now);
    }
    let pose = camMode === "chase" ? chasePose() : orbitPose(releaseView);
    if (blend) {
      const k = clamp((now - blend.t0) / blend.ms, 0, 1);
      pose = mixPose(blend.from, pose, smooth(k));
      if (k >= 1) blend = null;
    }
    applyPose(pose);
    if (camMode === "release" && !blend) {
      camMode = "orbit";       // hand back to globe.gl, upright (applyPose reset `up`)
      allowDrag(true);
    }
    return true;
  };
}
if (THREE) hookCamera();

// Not `controls.enabled`: globe.gl stops calling update() when that is false,
// and update() is what drives the flight.
function allowDrag(on) {
  const c = globe.controls();
  c.enableRotate = c.enableZoom = c.enablePan = on;
}
function moveCamera(mode, ms) {
  blend = reduceMotion ? null : { t0: performance.now(), ms, from: currentPose() };
  camMode = mode;
  allowDrag(false); // drags during a move would be replayed after it
}
// Go to an overview, whatever the camera is doing now.
function viewFrom(view, ms) {
  if (camMode === "orbit") { globe.pointOfView(view, reduceMotion ? 0 : ms); return; }
  releaseView = view;
  moveCamera("release", ms);
}

function setPlayIcon() { $("playBtn").textContent = playing ? "❚❚" : "►"; }
function play() {
  if (progress >= 1) progress = 0;
  playing = true;
  setPlayIcon();
}
function pause() { playing = false; setPlayIcon(); }

function startFly(f) {
  if (!f || f.memorial || !THREE) return;
  camDist = f.paths[0].length === 1 ? 15 : clamp(18 + routes[0].total * 0.09, 20, 44);
  duration = routes[0].seconds * 1000;
  progress = reduceMotion ? 1 : 0; // no animation: show the finished route
  shownBeat = null;
  routeGroup = disposeGroup(routeGroup);
  trailGroup = new THREE.Group();
  const width = camDist * 0.0032;
  routes.forEach(r => {
    addTrail(trailGroup, r, width * 0.7, [0.14, 0.26, 0.61], 0.35, false);
    addTrail(trailGroup, r, width, [0.91, 0.1, 0.2], 1, true);
  });
  globe.scene().add(trailGroup);
  moveCamera("chase", 1500);
  flying = true;
  hideTip();
  globe.labelDotRadius(0.2);  // overview-sized dots are huge from up close
  globe.ringsData([]);
  $("briefing").hidden = true;
  $("hud").hidden = false;
  refreshMarkers();
  if (reduceMotion) pause(); else play();
  $("playBtn").focus({ preventScroll: true });
}
$("flyBtn").onclick = () => startFly(current);
if (!THREE) $("flyBtn").style.display = "none";

$("playBtn").onclick = () => { if (playing) pause(); else play(); };
$scrub.oninput = e => { pause(); progress = e.target.value / 1000; };
$("exitBtn").onclick = () => exitFly();

// Esc ends the fly-through (or closes the briefing if not flying)
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (flying) exitFly();
  else if (current) $("bclose").click();
});

function stopFlight() {
  pause();
  flying = false;
  progress = 0;
  $("hud").hidden = true;
  if (planeObj) planeObj.visible = false;
  if (shadowDisc) shadowDisc.visible = false;
  trailGroup = disposeGroup(trailGroup);
}
function exitFly() {
  stopFlight();
  airports.forEach(a => a.el && a.el.classList.remove("near"));
  showAirports();
  $("briefing").hidden = false;
  showPreview();
  refreshMarkers();
  viewFrom(overviewOf(current), 1100);
  $("flyBtn").focus({ preventScroll: true });
}

// roster toggle
$("rosterToggle").onclick = () => {
  const expanded = !$("roster").classList.toggle("collapsed");
  $("rosterToggle").setAttribute("aria-expanded", expanded);
};
