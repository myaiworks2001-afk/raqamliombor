/*qo-ovoz:begin v1 — ogʻzaki gapdan roʻyxat: tovar, miqdor, birlik, xaridor. Internetsiz, kutubxonasiz ishlaydi.
  const E = QOV.build(products, customers);           // products: [{id,name,unit,price,cat,d,tags,pack}]
  const R = E.parse('Akmal akaga oʻn oltilik avtomatdan ikkita');   // R.ops — roʻyxatga qoʻllanadigan amallar
  Nutqni matnga aylantirish bu yerda emas: matn qaysi dvigateldan kelsa ham (Google, oflayn model, klaviatura) bir xil tahlil qilinadi.*/
const QOV = (function () {
  'use strict';

  // ================================================================= 1. Harflar
  const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h', і: 'i', ө: 'o', ү: 'u', ң: 'ng', ә: 'a', ұ: 'u', һ: 'h' };
  const LAT = { ö: 'o', ü: 'u', ç: 'ch', ş: 'sh', ı: 'i', ğ: 'g', é: 'e', è: 'e', á: 'a', à: 'a', ó: 'o', ú: 'u', í: 'i', ñ: 'n', ō: 'o', ã: 'a' };
  // kichik harf, apostrofsiz lotin; raqam va harf ajratilgan
  function fold(text) {
    let s = String(text == null ? '' : text).normalize('NFC').toLowerCase();
    s = s.replace(/i̇/g, 'i').replace(/[ʻʼ‘’`´'ʹʾʿ′]/g, '');
    s = s.replace(/[Ѐ-ӿ]/g, (c) => (CYR[c] !== undefined ? CYR[c] : c)).replace(/[à-ɏ]/g, (c) => (LAT[c] !== undefined ? LAT[c] : c));
    s = s.replace(/½/g, ' 1/2 ').replace(/¾/g, ' 3/4 ').replace(/¼/g, ' 1/4 ').replace(/[×✕]/g, 'x').replace(/[øØ⌀∅]/g, ' d ').replace(/²/g, '2').replace(/°/g, ' gradus ').replace(/№/g, ' n ').replace(/[“”«»"″]/g, ' " ');
    s = s.replace(/(\d)\s*[x*]\s*(?=\d)/g, '$1 x ').replace(/(\d),(?=\d)/g, '$1.');
    s = s.replace(/(\d)\s*"/g, '$1 dyuym ').replace(/"/g, ' ');
    s = s.replace(/(\d)-(?=[a-z])/g, '$1 ').replace(/([a-z])-(?=\d)/g, '$1 ').replace(/[-–—_/](?!\d)/g, ' ').replace(/(^|[^\d])\//g, '$1 ');
    s = s.replace(/(\d)([a-z])/g, '$1 $2').replace(/([a-z])(\d)/g, '$1 $2');
    s = s.replace(/[,;:!?\n]+/g, ' | ').replace(/\.(?!\d)/g, ' | ').replace(/[^a-z0-9./| ]/g, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }
  // talaffuz kaliti: x/h, q/k, ikkilangan va yumshatilgan harflar bir xil
  function key(w) {
    return w.replace(/shch|sch|sh/g, 'S').replace(/ch/g, 'C').replace(/zh|dj/g, 'j').replace(/kh/g, 'h').replace(/ts/g, 's').replace(/ph/g, 'f')
      .replace(/x/g, 'h').replace(/q/g, 'k').replace(/w/g, 'v').replace(/c/g, 'k').replace(/([bdfgjklmnprstvzSCh])y(?=[aeou])/g, '$1').replace(/iy(?=.|$)/g, 'i').replace(/(.)\1+/g, '$1');
  }
  const VOW = 'aeiou';
  const NEAR = {};
  ['bp', 'dt', 'gk', 'zs', 'vf', 'jC', 'hk', 'sS', 'CS', 'mn', 'lr', 'gh', 'jz', 'bv', 'nl'].forEach((p) => { NEAR[p[0] + p[1]] = NEAR[p[1] + p[0]] = 1; });
  function sub(a, b) {
    if (a === b) return 0;
    const va = VOW.indexOf(a) >= 0, vb = VOW.indexOf(b) >= 0;
    if (va && vb) return 0.4;
    if (va || vb) return 1;
    return NEAR[a + b] ? 0.55 : 1;
  }
  const gap = (c) => (VOW.indexOf(c) >= 0 ? 0.55 : c === 'h' || c === 'y' ? 0.5 : 0.9);
  function dist(a, b, max) {
    const n = a.length, m = b.length;
    let p = new Array(m + 1), q = new Array(m + 1);
    p[0] = 0;
    for (let j = 1; j <= m; j++) p[j] = p[j - 1] + gap(b[j - 1]);
    for (let i = 1; i <= n; i++) {
      q[0] = p[0] + gap(a[i - 1]);
      let lo = q[0];
      for (let j = 1; j <= m; j++) {
        q[j] = Math.min(p[j - 1] + sub(a[i - 1], b[j - 1]), p[j] + gap(a[i - 1]), q[j - 1] + gap(b[j - 1]));
        if (q[j] < lo) lo = q[j];
      }
      if (lo > max) return 99;
      const t = p; p = q; q = t;
    }
    return p[m];
  }
  // 0..1; qisqa soʻzlar faqat aniq mos kelsa
  function sim(ka, kb) {
    if (ka === kb) return 1;
    const L = Math.max(ka.length, kb.length), l = Math.min(ka.length, kb.length);
    if (l < 4 || L - l > 3) return 0;
    const max = L * 0.3;
    const d = dist(ka, kb, max);
    if (d > max) return 0;
    const v = 1 - d / L;
    return ka[0] === kb[0] ? v : v - 0.06;
  }

  // ================================================================= 2. Sonlar (oʻzbekcha va ruscha)
  // cls: d birlik, T 11–19, D oʻnlik, H yuz, M ming, Y yarim, Q chorak, Z nol, N raqam, F kasr
  const NW = {};
  const nw = (cls, v, words) => words.split(' ').forEach((w) => { NW[w] = { cls: cls, v: v }; });
  nw('Z', 0, 'nol nul nool');
  nw('d', 1, 'bir odin adin odna adna'); nw('d', 2, 'ikki iki dva dve'); nw('d', 3, 'uch tri'); nw('d', 4, 'tort chetire chetirye chitiri'); nw('d', 5, 'besh pyat pat');
  nw('d', 6, 'olti shest'); nw('d', 7, 'yetti yeti etti yetdi sem'); nw('d', 8, 'sakkiz sakiz vosem'); nw('d', 9, 'toqqiz toqiz tokkiz tokiz devyat');
  nw('D', 10, 'on desyat'); nw('T', 11, 'odinnadtsat odinnatsat'); nw('T', 12, 'dvenadtsat dvenatsat'); nw('T', 13, 'trinadtsat trinatsat'); nw('T', 14, 'chetirnadtsat chetirnatsat');
  nw('T', 15, 'pyatnadtsat pyatnatsat'); nw('T', 16, 'shestnadtsat shesnatsat shestnatsat'); nw('T', 17, 'semnadtsat semnatsat'); nw('T', 18, 'vosemnadtsat vosemnatsat'); nw('T', 19, 'devyatnadtsat devyatnatsat');
  nw('D', 20, 'yigirma yigrma igirma yigirima dvadtsat dvatsat'); nw('D', 30, 'ottiz otiz ottis tridtsat tritsat'); nw('D', 40, 'qirq qirk kirq kirk sorok'); nw('D', 50, 'ellik elik pyatdesyat pisyat');
  nw('D', 60, 'oltmish oltimish shestdesyat shisyat'); nw('D', 70, 'yetmish etmish yetimish semdesyat'); nw('D', 80, 'sakson sakson vosemdesyat'); nw('D', 90, 'toqson tokson devyanosto');
  nw('H', 100, 'yuz yus sto'); nw('N', 200, 'dvesti'); nw('N', 300, 'trista'); nw('N', 400, 'chetirista'); nw('N', 500, 'pyatsot'); nw('N', 600, 'shestsot');
  nw('M', 1000, 'ming min tisyacha tisyach tisicha'); nw('Y', 0.5, 'yarim yarm yarimi polovina pol'); nw('N', 1.5, 'poltora'); nw('Q', 0.25, 'chorak'); nw('MM', 1e6, 'million');
  const NFUZ = ['yigirma', 'sakkiz', 'toqqiz', 'oltmish', 'yetmish', 'sakson', 'toqson', 'ottiz', 'million', 'yarim'].map((w) => [key(w), NW[w]]);
  // qoʻshimcha turi: ta — dona soni, lik — oʻlcham belgisi, ga — «uchga olti», dan, nchi — tartib
  const NSUF = [['talikdan', 'lik'], ['taliklar', 'lik'], ['talikni', 'lik'], ['talik', 'lik'], ['tali', 'lik'], ['likdan', 'lik'], ['likni', 'lik'], ['liklar', 'lik'], ['likka', 'lik'], ['lik', 'lik'], ['li', 'lik'], ['tadan', 'tadan'], ['tasini', 'ta'], ['tasiga', 'ta'],
    ['tacha', 'ta'], ['taga', 'ta'], ['tani', 'ta'], ['tasi', 'ta'], ['tayam', 'ta'], ['ta', 'ta'], ['inchisi', 'nchi'], ['nchisi', 'nchi'], ['inchi', 'nchi'], ['nchi', 'nchi'], ['ga', 'ga'], ['ka', 'ga'], ['qa', 'ga'], ['dan', 'dan'], ['idan', 'dan'], ['sidan', 'dan'], ['ni', ''], ['cha', ''], ['niki', '']];
  const NSPEC = { bitta: [1, 'ta'], bita: [1, 'ta'], bittadan: [1, 'tadan'], bittasi: [1, 'ta'], bittalik: [1, 'lik'], birta: [1, 'ta'], torta: [4, 'ta'], tortalik: [4, 'lik'], dvadtsatka: [20, 'lik'], dvatsatka: [20, 'lik'], tridtsatka: [30, 'lik'], pyatdesyatka: [50, 'lik'], chetvyorka: [4, 'lik'], shestyorka: [6, 'lik'], dvoyka: [2, 'lik'], troyka: [3, 'lik'], pyatyorka: [5, 'lik'], desyatka: [10, 'lik'], dvoynoy: [2, 'lik'], dvaynoy: [2, 'lik'], dvoynoyi: [2, 'lik'], dvoynaya: [2, 'lik'], dvaynaya: [2, 'lik'], dvuxklavishniy: [2, 'lik'], odinarniy: [1, 'lik'], adinarniy: [1, 'lik'], odinarnaya: [1, 'lik'], odinochniy: [1, 'lik'], troynoy: [3, 'lik'], traynoy: [3, 'lik'], sotka: [110, 'lik'], sotkali: [110, 'lik'], stodesyatka: [110, 'lik'] };
  // Oʻzbek matnlarida koʻp uchraydigan oddiy soʻzlar (FLEURS, CC BY 4.0): mahsulot nomiga faqat oʻxshab qolsa, oʻzi yetarli dalil emas
  const OQSOZ = {};
  'adabiyot aeroport afgoniston afrika afrikaning agar agarda agentligi ahamiyatga aholi aholini aholining aholisi ajoyib ajralib aks aksar aksariyat aksariyati albatta aleksandr all allaqachon almashtirish alohida aloqa aloqador amalga amazonka amerika amerikaliklar ammo ananaviy ancha anchagina anglatadi anglatuvchi aniq aniqlandi aniqlash aniqroq aol aqsh aqshda armiya armiyasi arxipelag arziydi arzon arzonroq asab asl aslida aslini asos asosan asosiy asoslangan asr asrda asrdan asrlar asrlarda asrning ataladi atalgan ataluvchi atamadir ataydi atigi atlanta atlantika atom atomlar atrof atrofdagi atrofida atrofidagi avgust aviakompaniya avstraliya avstraliyada avstraliyaning avtomobil avtomobilda avtomobillar avtonom avval avvaldan avvalgi avvalroq axborot aybdor aybladi ayblanmoqda ayblov ayiq aylandi aylangan aylanib aylanish aylanishi aynan ayni ayniqsa ayol ayollar ayrim ayrimlar ayrimlari aytadigan aytdi aytganda aytib aytishicha azolari azosi baholash bakteriya baland balandligi baliq balki band bank barcha barchasi barchasini barqaror bashorat baxtsiz bazan bazi bazida bazilari bekor belgilab belgilangan belgilari belgilaydi belgiya bepul beradi beradigan berdi bergan beri beriladi berildi berilgan berilmagan berish berishga berishi beruvchi besh beshinchi bevosita bezatilgan bilan bildiradi bildirdi bilib bilim bilish binolar bir birga birgalikda biri biridir biriga birinchi birini birlashgan birlashtiradi biroq biror bitta biz bizga biznes bizning bmt bog bogi boglab bogliq bola boladi boladigan bolalar bolalarga bolar bolardi bolasiz boldi bolgan bolganda bolgani bolganida bolganidan bolganini bolganligi bolganligini bolib boling bolish bolishgan bolishi bolishiga bolishingiz bolmagan bolmaganda bolmasa bolmaydi bolsa bolsada bolsangiz bor boradi borasida borayotgan borgan borib borish borligini bormoqda boroni bosh boshchilik boshida boshlab boshladi boshlanadi boshlandi boshlangan boshlash boshqa boshqacha boshqalar boshqalarning boshqarish boshqaruv bosib bosma boy boyi boyicha boylab braziliya britaniya bron bugun bugungi bugusi bundan bunday buni buning bunyod butun butunjahon butunlay buyon buyuk buyurish buyurtma buyuruvchilar changi changida charlz chegara chekka cheklangan cheksiz chet chili chiqadi chiqaradi chiqargan chiqarib chiqarilgan chiqarish chiqib chiqish chiqqan chop chora chorshanba chozilgan chunki dafn dahshatli dalillar dam damda dan daqiqa daqiqada daraja darajada darajadagi darajasi darajasiga darajasini daraxt darhol daromad daryo daryodan daryosi dastlab dastlabki davlat davlatga davlatlar davlatlarda davlatlarga davlatlari davlatning davo davom davomida davrida davriy deb dedi degan degani dengiz dengizi dengiziga devid deya deyarli diniy diqqatga diqqatni direktori disney doim doimiy doimo doirasida doirasidagi dokon dokonlar doktor dollari dostona duch dunyo dunyoda dunyodagi dunyoga dunyoning dushanba dushman edi ega egalladi ehtimol ehtimoli ehtimoliy ehtiyot ehtiyotkorlik ekan ekani ekanini ekanligi ekanligini ekvador elektr elektron elon emas endi eng erishgan erishish erkak erkaklar eron erta ertalab esa eshik eshitish eski etadi etdi etgan etibor etiladi etilgan etilmagan etish etishi etnik etuvchi evaziga fan faol faoliyati faqat faqatgina farq farqli favqulodda federal fikr fikriga fikrlash filippin floti flotiga foizi foton foyda foydalangan foydalangani foydalanib foydalaniladi foydalaniladigan foydalanilgan foydalanilishi foydalanish foydalanishda foydalanuvchi foydali fransisko fransiya fransuz funt fuqarolik fut galaba galapagos gap gaplashuvchi garbiy garchi gaz gazlar general genetik geografik geologik germaniya gingrich ginnes giyohvand global gol golf golib gor gozal gps grafiti gran grand grant grek grenlandiyaning grin grippi gubernatori guli gumon guru guruh guruhi guruhlari guvoh hafta haftalik hajmi hal hali halok halokat ham hamda hamjamiyati hamma hammasi haqida haqidagi haqiqatda haqiqiy har harakat harakati harakatiga harakatlanayotgan harakatlanish harakatlari harbiy hatto hattoki havo havoda havoga haydovchi haydovchilar haydovchisi hayot hayoti hayotning hayvonlar hayvonlarni hazm hech hibsga hikoya himoya hind hindiston his hisobga hisoblanadi hisoblangan hisoblaydi hisobot hissini hodisa holat holatda holati holatlar holatlarda holatlari holda hollarda hosil hostellar hoynahoy hozircha hozirda hozirga hozirgi hudud hududda hududga hududi hududlar hududlarda hududlarga hududlarida hujayra hujayralar hujjatlarni hujum hukmronligi hukumat hukumati huquqi ibodatxona iborat ichida ichiga ichimliklar ichish ichki ijaraga ijobiy ijro ikkala ikki ikkilik ikkinchi ikkita ilgari ilk ilmiy imkon imkoni imkonini immigratsiya ingichka ingliz inson insonlar insonlarga interfaol internet internetda internetga iqlim iqtisodiy irqiy ish ishdan ishga ishlab ishlar ishlari ishlash ishlay ishlaydi ishlov ishonch ishora ishtirok islom ispan ispanlar issiq istalgan istiqomat italiya italiyaning italyan ittifoqi ittifoqining ixtiro ixtisoslashgan iyul iyulda jahon jalb jami jamoa jamoasi jamoasini jamoat jang janob janubda janubi janubida janubiy jarayoni jarohat jarohatlar javob jeyms jiddiy jihatdan jihatidan jinoiy jinoyat jinsiy jismoniy jon joriy jorj joy joyda joyga joyi joylar joylarda joylarga joylari joylashgan joylashtirilgan joyni juda juftlik jumladan kabi kam kamaytirish kamdan kamida kamroq kanadada kanjar karra kasallik kashf katta kattalikdagi kattaroq kazinolar kecha kechirgan kechki keksa keladi keladigan keldi kelgan kelib kelish kelishi kelishuvni kelmoqda keltiradi keltirdi keltirib keluvchi kema kemalari kemping keng kengligi kerak kerakligini kesib keskin ketadi ketayotgan ketdi ketgan ketganda keyin keyinchalik keyingi kichik kichikroq kichkina kilometr kim kimyoviy kiradi kirdi kirib kirish kirishi kiritadi kiritdi kiritilgan kiritish kishi kishidan kishilar kishilarga kishilarni kishini kishining kitob kochib koli kompaniya kompaniyasi kompaniyasining kompyuter kop kopchiligi kopchilik kopgina kopincha koplab koproq kora korasiz korgan korib koring korish korishga korishingiz kormagan korsatadi korsatdi korsatib korsatish kosmik kotarish kozga kozi kuba kuch kuchga kuchi kuchlar kuchlari kuchli kuchliroq kun kunda kundalik kungi kuni kunlik kuzatish kvadrat lar las lekin los lozim luna madaniy madaniyat madaniyati magnit mahalliy mahbuslarning mahrum majbur maktab maktabda malum malumot mamlakat mamlakatda mamlakatlarda mamlakatlarning mamlakatning manoni manosini manzilga manzili maori maqsad maqsadda maqsadi maqsadida mara markazi markaziy mart marta masalan mashgulotdir mashhur mashinasi masofa masofada matbuot material mavjud mavsumda maxsus may mayda mazkur medal media mehmonxonalar men mening merosi metall metro metroplus mezbonlik mil million milliondan millionga millionlab milliy milya ming minglab miqdorda miqdordagi miqdori miqyosda misol misr miya mobaynida mobil moda moddalar moddalarga moddalarning molekulalari moliyaviy moljallangan mos moslashgan moyil muammo muammoga muammolar muammolarga muammolari muayyan muddat muddatli muhabbat muhim muhimdir muhitni muhokama mulkiy mumkin mumkinligiga mumkinligini munosabatda munosabatlar muntazam muqaddas murakkab mushkul mushuk mushuklar musiqa musobaqada mustamlakachilik mustaqil mustaqillik muvaffaqiyat muz muzga nafar namoyish namoyishchilar namoyishlari namoyon namuna narsa narsalar narsalarga narsalarni narsalarning narsani natija natijalari natijasida nazaridan nazariya nazorat nazorati necha nechta neft nega nemis nihoyatda nima nimani nisbatan nom nomalum nomi nomini nomlanadi nomlangan nonushta noodatiy noqonuniy norozilik norvegiya noutbuk noyabr nusxasi nusxasini nyu obyektiv ochiq ochirish ochko odam odamlar odamlarga odamlari odatda odatdagi odatiy odatlar oddiy ogir oid oilalar oilasi okeanda okeani oklend oktyabr oladi oladigan olasiz oldi oldidan oldin oldindan oldingi oldini olgan olganda olib olim olimga olimlar olimlari olimlarning olimpiada olimpiya olindi oling olingan olinishi olish olishga olishi olishingiz olishlari olishni oliy olmadi olmaslik olmaydi olomon olti oltin oluvchi ommabop ommaga ommaviy omon onalik ongli onlab onlayn opa operatsiyasini oqib oqibat oqibatida oqilona oqim oqimini oqish oqishni oquv oralgan oraligida orasida orasidagi organish organishni organlari orinda orindagi orinni ormonlar orol oroli orolining orollar orollari orollarida orollariga orqaga orqali orta ortasida ortasidagi ortda ortiq ortiqcha osha oshib oshirdi oshiriladi oshirilgan osimlik osimliklar osiyo oson osongina osonroq ostida ostiga ota otdi otgan otgani otib otish otishi otishni otkaziladi otkazilgan otkazish otmay ovlash ovoz ovqat ovqatlar oxir oxirgi oxirida oxshab oxshash oxshaydi oyapok oyda oyida oyidagi oyin oyinchi oyinda oyinlari oyinlariga oylab oynaladi oyning oyoq ozgarishlar ozi ozida oziga ozingiz ozingizni ozini ozining oziq ozlari ozlarini ozlarining ozod park parlament parranda parvoz past pastga pastki pastroq paydo paytda payti paytida piramida pivo piyoda pochta pokiston pokistonning politsiya politsiyachi polo polsha populyatsiya port portlash poytaxti prezident prezidenti professional pul qabul qachon qadam qadar qadimgi qadimiy qahva qamrab qancha qanchalik qanday qarab qaraganda qaramasdan qaramay qarang qaratilgan qariyb qaror qarori qarshi qatiy qatnashgan qattiq qayd qayiq qayiqda qaysi qayta qaytib qaytish qila qiladi qiladigan qiladilar qilamiz qilayotgan qildi qilgan qilgani qilib qilinadi qilindi qiling qilingan qilinganidan qilinishi qilinishini qilinmagan qilinmoqda qilish qilishadi qilishdan qilishga qilishi qilishingiz qilishini qilishlari qilishmoqda qilishni qilishning qilmaydi qilmoqchi qilmoqda qilmoqdalar qiluvchi qimmat qimmatroq qirgoq qirol qirolicha qirollik qirollikning qish qishki qishloq qisman qismi qismida qismini qismlariga qisqa qiyin qizil qiziqarli qobiliyati qochib qoidalari qol qoladi qoldi qoldiqlari qolga qolgan qoli qolib qolish qolishga qolishi qolishiga qolishni qollab qolmoqda qolsa qomitasi qon qongiroq qonun qonunchilik qonuniy qoplangan qor qora qoshildi qoshilgan qoshilish qoshimcha qoshma qoydi qoyish qoyishi qozondi quddus qudratli qulab qulay qurilgan qurilish qurish quruq qush qushlarni quyi quyosh rad radio rangli raqamlar raqamni rasmiy rasmiylar rasmiylari rasmlar ratifikatsiya ravishda regbi rejalashtirilgan rejalashtirish respublika restoranlar reys rid rim rivojlanayotgan rivojlangan rossiya ruhiy ruxsat sabab sababi sababli safar safari sakkiz salbiy salomatligi samolyot samolyotlarni san sanaladi sanat sanoat sanskrit santa saqlab saqlanib saqlash sari savdo saylov saylovlar saylovlarning sayohat sayohatchilar sayr sayt sayyoh sayyohlar sayyohlik sazovor seshanba sezilarli shahar shaharga shaharning shahri shahrida shahridagi shahriga shahrining shakar shaklda shaklida shamol sharafiga sharqida sharqiy shart shaxsiy shaxslar shaxslarning shaxsning shimol shimolda shimoli shimoliy shou shouni shtati shtatlar shu shubhasiz shugullanish shuki shunchaki shunchalik shundan shunday shunga shuni shuning shuningdek shvetsiya sifatida sifatli sin sinab sinf singapur singari sirpanchiq sivilizatsiyasi siyosat siyosiy siz sizda sizga sizni sizning soat soatiga soatlar soatlik sobiq sodir sogliqni sohasida sohil soligi solingan soliq song songgi soni sonli soradi sotib sovet sovrindori sovuq sozi sozlar sozlariga spirtli sport stadionida standart stansiya stereotiplar sud sudda sudga sudya sugurta sunami suniy super suratga suv suvosti suyuq suyuqlik suzib suzish tabiat tabiiy tadbir tadbirlar tadqiq tadqiqotchilar tadqiqotlar tajriba takidladi taklif talab talaba talabalar talablar talaffuz talaffuzi talim taminlash taminlaydi tan tana tanilgan taniqli tanishish tanlov taqaladi taqdim tarixi tarixiy tarjima tark tarkibida tarmogi tarqalgan tarzda tasavvur tasdiqladi tasdiqlangan tashkil tashkiliy tashkilot tashkiloti tashlaydi tashqari tashqarida tashqariga tashqi tashrif tashxis tasir tasiri tavsiya taxmin taxminan tayvanning tayyor tayyorgarlik tegishli tekshiring tekshirish telefon televizor temir teng tergov teskari test texnik texnologik tez tezda tezkor tezligi tezlik tezlikda tezlikka tezroq the tibbiy tibbiyot tibet tijoriy tik tiklash til tili tilida tilini tillar tillari tinch tinglov tiqilib tirik tizim tizimi tizimiga tobora tog toglari togri togrisida togrisidagi tola toldirish toliq tolqinlar tomirlar tomon tomondan tomonga tomonidan tomosha tongda top topadi topgan topildi topilgan topish topishga toqqizinchi tor tort tortib tortinchi tortish tosh toshlar tosib toxtab toxtatishga transport transporti tropik tub tufayli tunda tungi tur turadi turar turdagi turdi turgan turi turib turini turish turizm turkiya turkiyaning turlari turli turlicha turtki turuvchi tushadi tushdi tushgan tushib tushirish tushishi tushuncha tushunish tutanxamon tuzilishi uch uchdan uchinchi uchish uchradi uchratish uchraydigan uchta uchun ulangan ular ularda ulardan ularga ularni ularning ulkan umid umuman umumiy unda undan unga uni uning urgan urib urinib urush urushi urushida ushbu ushlab usti ustida ustidagi ustidan usul usuli usulidir usullari uyda uzoq uzoqlikdagi uzoqroq uzun vafot vakili vakillar vaqt vaqtda vaqtdan vaqtida vaqtincha vaqtinchalik vaqtlar vaqtlarda vaqtning vayron vazifasini vazir vazirligi veb virtual viza vodiysi voqea vorisi vositasi vujudga xabar xabarlarga xalqaro xarid xatti xavf xavfi xavfli xavfsiz xavfsizlik xil xilma xitoy xitoyning xizmat xizmati xizmatlari xodimlari xojaligi xona xonanda xorijiy xos xristian xuddi xulq xususan xususiy yadro yagona yakun yakuniy yakunladi yana yanada yangi yangiliklar yanglish yani yanvar yapon yaponiya yaqin yaqinida yaqinidagi yaratish yaratishga yaratishni yarim yaroqli yashash yashaydigan yava yaxshi yaxshiroq yelizaveta yengil yer yerda yerdan yerga yerlarda yetadi yetakchi yetarli yetarlicha yetgan yetib yetkazib yetkazilgan yetti yevropa yevropada yevropaning yigirma yil yilda yildagi yildan yilgacha yilgi yili yillar yillarda yillik yilning yirik yodda yogishi yogoch yoki yol yoldosh yoli yolida yollari yolovchi yomon yon yondashuv yonilgi yopildi yopiq yoq yoqligi yordam yordamchi yordamida yorqin yoruglik yosh yoshi yoshli yovvoyi yoxud yoz yozgi yozilgan yozish yubordi yuborildi yuborilgan yugurish yuk yuklarni yulduzlar yunon yuqori yuqorida yuqumli yuradi yurgan yuridik yurish yuz yuzaga yuzasidan yuzida yuzidagi zaharli zamonaviy zarar zarba zarur zarurati zelandiya zid zilzila ziravorlar'.split(' ').forEach((w) => { OQSOZ[w] = 1; });

  function numTok(w) {
    if (/^\d+(\.\d+)?$/.test(w)) return { cls: 'N', v: parseFloat(w), suf: '', dig: 1 };
    const f = /^(\d+)\/(\d+)$/.exec(w);
    if (f) return { cls: 'F', v: +f[1] / Math.max(1, +f[2]), suf: '', frac: 1 };
    if (NW[w]) return { cls: NW[w].cls, v: NW[w].v, suf: '' };
    if (NSPEC[w]) return { cls: /^(bi|torta)/.test(w) ? 'd' : 'N', v: NSPEC[w][0], suf: NSPEC[w][1] };          // «yigirma bitta» — 21
    for (let i = 0; i < NSUF.length; i++) {
      const s = NSUF[i][0];
      if (w.length > s.length + 1 && w.slice(-s.length) === s) {
        const b = w.slice(0, -s.length);
        if (NW[b]) return { cls: NW[b].cls, v: NW[b].v, suf: NSUF[i][1] };
      }
    }
    if (w.length >= 5) {
      const k = key(w);
      for (let i = 0; i < NFUZ.length; i++) if (Math.abs(NFUZ[i][0].length - k.length) < 2 && dist(k, NFUZ[i][0], 0.6) <= 0.6) return { cls: NFUZ[i][1].cls, v: NFUZ[i][1].v, suf: '' };
      for (let i = 0; i < 12; i++) {
        const s = NSUF[i][0];
        if (w.length > s.length + 4 && w.slice(-s.length) === s) {
          const kb = key(w.slice(0, -s.length));
          for (let j = 0; j < NFUZ.length; j++) if (dist(kb, NFUZ[j][0], 0.6) <= 0.6) return { cls: NFUZ[j][1].cls, v: NFUZ[j][1].v, suf: NSUF[i][1] };
        }
      }
    }
    return null;
  }
  // ketma-ket son soʻzlarini guruhlash: hamma mumkin boʻlgan boʻlinishlar. «yigirma besh» → 25 (yoki 20 va 5, jarima bilan)
  const CUT = 1.2, QP = 0.35; // aytilish.txt va gaplar.txt boʻyicha tanlangan
  function groupings(run) {
    const n = run.length, memo = {};
    function val(a, b) { // run[a..b) bitta son boʻla oladimi
      const t = run.slice(a, b);
      for (let i = 0; i < t.length - 1; i++) if (t[i].suf) return null;
      const last = t[t.length - 1], out = (v, extra) => Object.assign({ v: v, suf: last.suf, at: t[0].at, end: last.at, n: t.length }, extra || {});
      if (t.length === 1) return last.cls === 'M' ? out(1000, { ming: 1 }) : last.cls === 'MM' ? out(1e6, { ming: 1 }) : out(last.v, last.frac ? { frac: 1 } : null);
      // nol butun yetmish besh / nol yetmish besh → 0,75
      if (t[0].cls === 'Z' || (t[0].cls === 'N' && t[0].v === 0)) {
        const r = compose(t.slice(1));
        if (r == null || r % 1) return null;
        return out(parseFloat('0.' + r));
      }
      const mi = t.findIndex((x) => x.cls === 'M' || x.cls === 'MM');
      if (mi > 0) {
        const a1 = compose(t.slice(0, mi)), b1 = mi === t.length - 1 ? 0 : compose(t.slice(mi + 1));
        if (a1 == null || b1 == null) return null;
        return out(a1 * t[mi].v + (b1 === 0.5 ? t[mi].v / 2 : b1), { ming: 1 });
      }
      if (mi === 0) { const b1 = compose(t.slice(1)); return b1 == null ? null : out(t[0].v + b1, { ming: 1 }); }
      const v = compose(t);
      return v == null ? null : out(v, t[t.length - 1].cls === 'Q' ? { frac: 1 } : null);
    }
    function compose(t) {
      let v = 0, st = 0; // 0 bosh, 1 yuzdan keyin, 2 oʻnlikdan keyin, 3 birlikdan keyin, 4 yarimdan keyin
      for (let i = 0; i < t.length; i++) {
        const x = t[i], nx = t[i + 1];
        if (x.cls === 'd') {
          if (nx && nx.cls === 'H') { if (st > 0) return null; v += x.v * 100; st = 1; i++; continue; }
          if (nx && nx.cls === 'Q' && x.v === 3 && t.length === 2) return 0.75;
          if (st >= 3) return null;
          v += x.v; st = 3;
        } else if (x.cls === 'H') { if (st > 0) return null; v += 100; st = 1; }
        else if (x.cls === 'D') { if (st >= 2) return null; v += x.v; st = 2; }
        else if (x.cls === 'T') { if (st >= 2) return null; v += x.v; st = 3; }
        else if (x.cls === 'N') { if (st > 0) return null; v += x.v; st = x.v % 1 ? 4 : 3; }
        else if (x.cls === 'Y') { if (st >= 4) return null; v += 0.5; st = 4; }
        else if (x.cls === 'Q') { if (t.length === 1) return 0.25; return null; }
        else return null;
      }
      return v;
    }
    function go(a) {
      if (a === n) return [{ cost: 0, g: [] }];
      if (memo[a]) return memo[a];
      const out = [];
      // nutq dvigateli «qirq ikki pachka»ni «42 pachka» deb yozadi: aslida 40 oʻlcham, 2 miqdor boʻlishi mumkin
      const u = run[a];
      if (u.dig && u.v > 20 && u.v < 1000 && u.v % 1 === 0) {
        [100, 10].forEach((m) => {
          const lo = u.v % m, hi = u.v - lo;
          if (!lo || !hi) return;
          go(a + 1).forEach((r) => out.push({ cost: r.cost + 1.25, g: [{ v: hi, suf: '', at: u.at, end: u.at, n: 1, half: 1 }, { v: lo, suf: u.suf, at: u.at, end: u.at, n: 1, half: 2, cut: 1 }].concat(r.g) }));
        });
      }
      for (let b = n; b > a; b--) {
        const x = val(a, b);
        if (!x) continue;
        const joinable = b < n && val(a, b + 1);
        go(b).forEach((r) => out.push({ cost: r.cost + (joinable ? (run[b].cls === 'M' || run[b].cls === 'MM' || (r.g[0] && r.g[0].ming) ? 3 : 0.9) : 0), g: [x].concat(joinable && r.g.length ? [Object.assign({}, r.g[0], { cut: 1 })].concat(r.g.slice(1)) : r.g) }));
      }
      out.sort((p, q) => p.cost - q.cost);
      return (memo[a] = out.slice(0, 8));
    }
    return go(0);
  }

  // ================================================================= 3. Birliklar va oʻlcham turlari
  const UN = {}, KD = {};
  const un = (u, words) => words.split(' ').forEach((w) => { UN[w] = u; });
  un('m', 'metr metir metor metrov metrdan m mt pogon pogonniy'); un('dona', 'ta dona donadan dana shtuk shtuka shtuki shtukdan sht tadan');
  un('dona', 'banka bankadan bankali butilka shisha tyubik tuba'); un('kg', 'kilo kilogramm kilogram kilogrammdan kg kila killo kilodan'); un('g', 'gramm gram gr g'); un('qop', 'qop qopdan qob meshok mishok meshokdan');
  un('paket', 'pachka pachkadan pachki paket paketdan korobka karobka korobkadan quti qutidan upakovka upakofka pachki'); un('list', 'list listdan varaq'); un('rulon', 'rulon rulondan oram'); un('juft', 'juft juftdan para paradan');
  un('l', 'litr litrdan l'); un('m²', 'kvadrat kvadratmetr kv kvadratdan kvadratniy'); un('baraban', 'baraban barabandan buxta buxtadan');
  const kd = (k, words) => words.split(' ').forEach((w) => { KD[w] = k; });
  kd('w', 'vatt vat vt w watt vattli vattlik vatli vatlik vatt'); kd('a', 'amper ampir amperli amperlik ampirli a'); kd('mm', 'mm millimetr milimetr milimetir millimetrli milimetrli millimetrlik milimetrlik mil milli');
  kd('sm', 'sm santi santimetr santimetrli santili santilik santimetrlik'); kd('inch', 'dyuym duym dyum duyum dyuymli dyuymlik dyumli dyumlik'); kd('deg', 'gradus gradusli graduslik'); kd('ml', 'ml millilitr mililitr millilitrli mililitrli mililitrlik');
  kd('sim', 'simli simlik tomirli jilniy jila jilali'); kd('klav', 'klavish klavisha klavishli klavishali klavishniy klavishlik knopkali tugmali klavishalik'); kd('orin', 'orinli orinlik ornli joyli orinlikdan uyali'); kd('modul', 'modul modulli modulniy modullik');
  kd('faza', 'faza fazali fazalik fazniy'); kd('pol', 'polyus polyusli polyusniy polyuslik polus polusli qutbli qutb p'); kd('mk', 'marka markali');
  const LI = [['metrli', 'm'], ['metrlik', 'm'], ['metrovka', 'm'], ['metirlik', 'm'], ['metirli', 'm'], ['kiloli', 'kg'], ['kilolik', 'kg'], ['kilogrammli', 'kg'], ['kilogramlik', 'kg'], ['kilogrammlik', 'kg'], ['grammli', 'g'], ['gramli', 'g'], ['grammlik', 'g'], ['litrli', 'l'], ['litrlik', 'l'], ['kvadratli', 'mm'], ['kvadratlik', 'mm'], ['donali', 'cnt'], ['donalik', 'cnt']];
  const LIK = {};
  LI.forEach((x) => { LIK[x[0]] = x[1]; });

  // ================================================================= 4. Savdo lugʻati: asosiy soʻz ← aytilish variantlari
  // Katalogdagi nomlar oʻzi avtomatik kiradi; bu yerda sotuvchilar aytadigan boshqa shakllar
  const SYN = {};
  const syn = (c, vars) => vars.split(',').forEach((v) => { const k = v.trim().replace(/ /g, ''); if (k) (SYN[k] = SYN[k] || []).push(c); });
  syn('kabel', 'kabel, kabil, kabell, kabeli, kabellar, kable');
  syn('sim', 'sim, simi, provod, provot, pravod, simdan');
  syn('vvg', 'vvg, ve ve ge, vi vi ge, ve ve gi, vvge, vv ge, ve ge, vege, vevegen, vivigi, vi vi ji, vvj, veveje, dablyu ve ge, vvgi, ve ve g');
  syn('pvs', 'pvs, pe ve es, pi vi es, peves, pevis, pives, pe ve s, pi ve es, pve es');
  syn('shvvp', 'shvvp, sha ve ve pe, she ve ve pe, shvp, sha ve pe, she ve pe, shvepe, sh v v p, shevvp, shavvp');
  syn('pv', 'pv, pe ve, pi vi, peve');
  syn('antenna', 'antenna, antena, televizor, antennali, antennaniy, televizion'); syn('rg', 'rg, er ge, erge');
  syn('internet', 'internet, vitaya para, vita para, vitoy para, internit, lan'); syn('setkabeli', 'set kabeli, internet kabeli, internet kabel, lan kabel'); syn('utp', 'utp, u te pe, yu ti pi, yutipi, utepe');
  syn('rozetka', 'rozetka, razetka, razitka, rozitka, rozetkasi, rosetka, rozetkadan, razedka'); syn('tashqi', 'tashqi, naruzhniy, narujniy, narujka, tashqarigi, ustki, naruzhnaya, narujnaya'); syn('ichki', 'ichki, vnutrenniy, vnutrenni, ichkarigi, vnutrennaya');
  syn('quti', 'qutisi, quticha, korobkasi'); syn('taqsimlash', 'taqsimlash, raspred, raspredelitelniy, taqsimlovchi, raspaychniy, raspayka'); syn('raspredkorobka', 'raspredkorobka, raspred korobka, raspredkarobka');
  syn('klemma', 'klemma, klema, klemnik, klemmasi, klemmnik'); syn('wago', 'wago, vago, vagos, vaga, vagu');
  syn('viklyuchatel', 'viklyuchatel, vklyuchatel, viklichatel, vikluchatel, vikluchatil, viklyuchatil, vklyuchatil, oʻchirgich, ochirgich, yoqgich, vikl, viklichatil, viklyuchitel, vikluchitel');
  syn('uzaytirgich', 'uzaytirgich, udlinitel, udlinitil, udlinetil, perenoska, pilot, uzaytirish');
  syn('vilka', 'vilka, vilkasi, vilkadan'); syn('podrozetnik', 'podrozetnik, padrozetnik, pod rozetnik, podrazetnik, padrazetnik, stakan, padrozitnik');
  syn('gofra', 'gofra, gafra, gofrasi, gofrirovanniy, gofrali, gofirovanniy'); syn('truba', 'truba, turba, trubasi, quvur, quvuri, truva, trubo, tiruba, trubadan'); syn('kanal', 'kanal, korob, karob'); syn('kabelkanal', 'kabel kanal, kabel kanali, kabil kanal');
  syn('izolenta', 'izolenta, izalenta, izo lenta, izola lenta, izolentasi, izolyatsion, izolyatsiya lenta, izolyatsiya lentasi, izalyenta'); syn('styajka', 'styajka, stajka, styashka, xomut, xomutik, styajkasi, xamut, stajkasi');
  syn('avtomat', 'avtomat, aftomat, avtomatik, aptomat, avtamat, avtomati, avtomatdan'); syn('uzo', 'uzo, u ze o, uzeo, uzi o, uzou'); syn('difavtomat', 'difavtomat, dif avtomat, difaftomat, dif aftomat, dip avtomat, diftomat, div avtomat, diff avtomat');
  syn('shchit', 'shchit, shit, shitok, shchitok, shitogi, shitik, shiti'); syn('hisoblagich', 'hisoblagich, schyotchik, schotchik, sochik, shyotchik, shotchik, hisoblagichi, chotchik, shetchik, schetchik'); syn('elektr', 'elektr, elektrik, tok, svet, elektricheskiy');
  syn('rele', 'rele, relesi, reli, relye, relisi'); syn('kuchlanish', 'kuchlanish, napryajeniya, napryajeniye, naprijeniya, barier, barer, bariyer');
  syn('lampa', 'lampa, lampochka, lampichka, lampasi, lampochkasi, lanpa, lampacha, lampadan, lampachka'); syn('led', 'led, let, ledli, diod, diodniy, svetodiod, svetodiodniy, diodli, liyd, lid, lyed'); syn('sham', 'sham, svecha, svechka, shamcha, shamsimon');
  syn('panel', 'panel, paneli, panil, panelli'); syn('dumaloq', 'dumaloq, yumaloq, krugliy, dumalogi, yumalogi, kruglaya'); syn('projektor', 'projektor, prajektor, projektr, projiktor, prajektir, prozhektor, projektori, prajektr'); syn('lenta', 'lenta, lentasi, linta, lyenta');
  syn('patron', 'patron, patroni, patronli, pat ron'); syn('chiroq', 'chiroq, chirog, chirogi, chirok, svetilnik, svitilnik, chiroqdan'); syn('chozinchoq', 'chozinchoq, uzun, dlinniy, uzunchoq, chuzinchoq'); syn('trubka', 'trubka, trupka, trubkasi'); syn('datchikli', 'datchikli, datchik, dachik, dachikli, sensorli, datchikniy, harakat');
  syn('ppr', 'ppr, pe pe er, pi pi ar, pipiar, pepeer, polipropilen, plastik, plastikoviy, plasmassa, pepe er, ppe'); syn('mufta', 'mufta, muftasi, mufti, muvta'); syn('burchak', 'burchak, ugolok, ugalok, ugol, ugl, ugilok, burchagi, burchakli, kaleno, koleno, atvod, otvod, ugolka, ugolnik');
  syn('troynik', 'troynik, traynik, troynig, troynigi, troyniki, uchtalik troynik, trayniki'); syn('amerikanka', 'amerikanka, amerikanki, amirikanka, amerkanka'); syn('kran', 'kran, krani, karan, krandan'); syn('sharli', 'sharli, sharoviy, sharavoy, sharovoy, sharovay, sharsimon'); syn('rezbali', 'rezbali, rezba, rezbavoy, rezboviy, rizbali, rezbalik, rezbovoy');
  syn('zaglushka', 'zaglushka, zaglushkasi, zagluska, zaglishka, qopqoq'); syn('aylanma', 'aylanma, obvod, abvod, obvot, abvot, kompensator'); syn('qisqich', 'qisqich, klips, klipsa, kliplar, krepej, xomutcha, qisqichi, klipsi');
  syn('smesitel', 'smesitel, smisitel, smesitil, jomrak, aralashtirgich, smisitil, jumrak, smesitili'); syn('rakovina', 'rakovina, umivalnik, rakavina, umivalnikka, rakovinaga, rakovinaniki, qolyuvgich'); syn('oshxona', 'oshxona, kuxnya, moyka, oshxonaga, kuxniy, kuxna, moykaga, kuxnyaga'); syn('vanna', 'vanna, vannaga, vannaniki, vana, vannali');
  syn('dush', 'dush, dushli, dushga, leyka, dushniki'); syn('shlang', 'shlang, shlangi, shlanka, shlank, shilang, shlanga'); syn('egiluvchan', 'egiluvchan, gibkiy, gibka, podvodka, padvodka, egiladigan, padvotka'); syn('gibkiyshlang', 'gibkiy shlang, gibka shlang, gibkiy shlanka'); syn('sifon', 'sifon, sifoni, sivon, sifun');
  syn('unitaz', 'unitaz, unitazga, unitas, unitazniki, inutaz'); syn('bachok', 'bachok, bachogi, bachokka, bochok, bachog'); syn('armatura', 'armatura, armaturasi, arma tura, armatur'); syn('fum', 'fum, fumka, fom'); syn('fumlenta', 'fum lenta, fum lentasi, fom lenta'); syn('zigirtola', 'zigir tola, zigir tolasi'); syn('zigir', 'zigir, len, lyon, pakla, zigr'); syn('tola', 'tola, tolasi, tolali');
  syn('kanalizatsiya', 'kanalizatsiya, kanalizatsion, kanalizatsa, fan, fanoviy, fanovaya, fanavoy, fanavay, kanalizasiya, kanalizatsiyasi'); syn('fantruba', 'fan truba, fan trubasi, fanoviy truba'); syn('reviziya', 'reviziya, revisiya, revizya, riviziya'); syn('trap', 'trapi, trap, trapik, trabi');
  syn('samorez', 'samorez, samarez, samariz, samoriz, samorezi, shurup, shrup, samarezi, samurez, samoresh, samorezdan, samarezdan'); syn('qora', 'qora, chorniy, qorasi, chyorniy'); syn('tom', 'tom, krovelniy, kravelniy, tomga, krovlya, tomniki, krovelni'); syn('metall', 'metall, metal, temir, metallga, temirga, metal ga'); syn('klop', 'klop, klopi, klopik, kilop, klob');
  syn('dyubel', 'dyubel, dubel, dyubil, dubil, dyubeli, diubel, dyubl, dyupel, dibel'); syn('mix', 'mix, gvozd, gvozdi, mih, gvozt, gvozdik, mixdan'); syn('dyubelmix', 'dyubel mix, dyubel gvozd, dubel gvozd, dubel mix, dyubil gvozd, dyubel gvozdi, dyubil mix'); syn('anker', 'anker, ankir, ankeri, ankerniy, ankr'); syn('bolt', 'bolt, balt, bolti, boltdan'); syn('gayka', 'gayka, gaykasi, gaykali, gayki');
  syn('shpilka', 'shpilka, shpilkasi, shipilka, shpilki'); syn('kimyoviy', 'kimyoviy, ximicheskiy, ximiya, ximiyaviy, ximik, himik, kimyovi'); syn('perforirlangan', 'perforirlangan, perforatsiyali, perforirovanniy, teshikli, perforatsiya, perforatsionniy, perforli');
  syn('bolga', 'bolga, molotok, malatok, malotok, bolgasi, bolgʻa'); syn('ruletka', 'ruletka, rulyetka, ruletkasi, rulitka, urletka'); syn('daraja', 'daraja, uroven, uravin, urovin, uravn, vaterpas, darajasi, shayton'); syn('otvertka', 'otvertka, otvyortka, atvyorka, atvertka, atvyortka, otvyorka, atviyorka, atverka, otverka'); syn('toplam', 'toplami, nabor, toplamli, toplam, komplekt, naboor');
  syn('passatij', 'passatij, pasatij, passatiji, pasatiji, ploskogubsi, ombir, passatish, pasatish, ombur'); syn('kusachka', 'kusachka, kusachki, kusachkasi, bokorez, bokorezi'); syn('pichoq', 'pichoq, pichogi, noj, pichog, nojik, pichogʻi'); syn('qurilish', 'qurilish, stroitelniy, istroitelniy, qurulish'); syn('shpatel', 'shpatel, shpatil, ishpatel, shpateli, shpatili');
  syn('kelma', 'kelma, mastarok, mastarka, masterok, andava, kelmasi, mastirok'); syn('kalit', 'kalit, klyuch, kaliti, klyuchi, kluch, kalitlar'); syn('gaz', 'gaz, gazoviy, gazaviy, gazga, trubniy'); syn('indikator', 'indikator, tester, indikatorli, indikatir, probnik');
  syn('kesish', 'kesish, otreznoy, atreznoy, kesuvchi, kesadigan, atrezniy, otrezniy, krug, bolgarka, balgarka'); syn('disk', 'disk, diski, disik, diska, diskdan'); syn('olmos', 'olmos, almaz, almazniy, olmosli'); syn('almazniydisk', 'almazniy disk, almaz disk'); syn('jilvir', 'jilvir, najdak, najdachka, shkurka, zachistnoy, najdachniy, jilvirlash, shlifovka'); syn('beton', 'beton, betonga, betonniy, bitonga');
  syn('burgu', 'burgu, bur, burgusi, sverlo, burgi, burg, sverla, burga'); syn('sds', 'sds, es de es, esdies, es di es, sdsli, perforator'); syn('parma', 'parma, parmasi, sverlo, sverla, parmadan'); syn('koronka', 'koronka, karonka, koronkasi, karonkasi'); syn('bita', 'bita, bitasi, biti, bit'); syn('ph', 'ph, pe xa, peha, krestoviy');
  syn('mikser', 'mikser, miksir, venchik, mikseri, miksr, venchigi'); syn('nasadka', 'nasadka, nasadkasi, uchi, nasatka');
  syn('suv', 'suv, vodo, voda, suvli'); syn('emulsiya', 'emulsiya, emulsiyasi, emulsia, emulsiyadan, imulsiya, emulsiyani, emulsionka'); syn('suvemulsiya', 'suv emulsiya, suv emulsiyasi, vodo emulsiya, vodoemulsionka, vodoemulsionniy, vada imulsiya, vodoemulsion, vodoemulsiyka'); syn('oq', 'oq, beliy, oqi, ok, bela, oq rang, belaya'); syn('jigarrang', 'jigarrang, korichneviy, jigar rang, karichneviy, jigar');
  syn('fasad', 'fasad, fasadniy, fasadga, pasad, fasat'); syn('boyoq', 'boyoq, boyogi, kraska, kiraska, boyog, kraskasi, boyoqdan, kraskadan, buyoq'); syn('emal', 'emal, emali, imal, emall, emalniy'); syn('pf', 'pf, pe ef, pi ef, pe efi, peef'); syn('parket', 'parket, parketga, parkit, parketniy'); syn('lak', 'lak, laki, lok, lakdan');
  syn('gruntovka', 'gruntovka, grunt, gruntofka, gruntavka, gurunt, gruntovkasi, gruntovkadan, grund'); syn('chuqur', 'chuqur, glubokiy, chuqurlik, glubokogo, chuqurga'); syn('betonokontakt', 'betonokontakt, beton kontakt, betonkontakt, betona kontakt, bitonkontakt, betano kontakt'); syn('kolor', 'kolor, koler, kolir, pigment, kalor, kolyor, kalyor'); syn('erituvchi', 'erituvchi, rastvoritel, rastvaritel, rastvaritil, eritgich, atsiton, atseton, rastvoritil, rastvaritel');
  syn('valik', 'valik, valiki, valikdan, vallik'); syn('moyqalam', 'moyqalam, kist, kistochka, kistachka, chotka, shotka, moyqalamcha, kistichka, muyqalam'); syn('malyar', 'malyar, malyarniy, malar, molyar, molyarniy'); syn('skotch', 'skotch, skoch, iskoch, iskotch'); syn('aerozol', 'aerozol, ayrazol, balonchik, ballonchik, sprey, aerazol, balon, ballon, purkagich, balonli');
  syn('sement', 'sement, tsement, siment, semen, simen, sementi, sementdan, simentdan, semet'); syn('kafel', 'kafel, plitka, kafil, plita, kafelga, plitkaga, kafelniy, plitochniy'); syn('kley', 'kley, kleyi, kliy, yelim, yelimi, kleydan, klyey, klei, elim, kili'); syn('shpaklyovka', 'shpaklyovka, shpaklovka, shpatlyovka, shpaklevka, shpatlevka, shpatlovka, ishpaklovka, shpaklyofka, shpaklofka, shpaklyovkasi, shpaklyovkadan, shpakilyovka, shpaklyuvka');
  syn('start', 'start, startoviy, startovka, startovi, istart'); syn('finish', 'finish, finishniy, finishka, pinish, finushniy'); syn('gips', 'gips, gipsoviy, gipisli, gipsli, gibs, gipis'); syn('suvoq', 'suvoq, shtukaturka, shtukaturkasi, shtukatur, suvog, rotband, rodband, suvogi, shtukaturkadan, shutkaturka, ishtukaturka'); syn('alebastr', 'alebastr, alibastr, alibastir, alebastir, aliboster, albastr');
  syn('qum', 'qum, qumli, pesok, pisok'); syn('aralashma', 'aralashmasi, aralashma, smes'); syn('qumsement', 'qum sement, peskobeton, peskabeton, qum sementi, peskosement'); syn('quyma', 'quyma, nalivnoy, nalivnoypol, quymapol, nalivniy, nalevnoy, quyima'); syn('pol', 'pol, poli, polga'); syn('fuga', 'fuga, zatirka, fugasi, fugga, zatirkasi, fugadan'); syn('ohak', 'ohak, oxak, izvest, ohakdan, izvestka, oxag');
  syn('montaj', 'montaj, montajniy, muntaj, mantaj, mantajniy'); syn('kopik', 'kopik, kopigi, pena, pina, penasi, penadan, kopig, penka'); syn('pistoletli', 'pistoletli, pistoletniy, professionalniy, pistolet uchun, pistoletlik, proffpena'); syn('silikon', 'silikon, silikoniviy, silkon, selikon, silikonoviy'); syn('germetik', 'germetik, germetigi, germitik, girmetik, hermetik, germetikdan, germentik'); syn('shaffof', 'shaffof, prozrachniy, prazrachniy, shafof, tiniq, rangsiz, prozrachni');
  syn('akril', 'akril, akriloviy, akrilli, akrilaviy'); syn('suyuqmix', 'suyuq mix, jidkiy gvozd, jidkiye gvozdi, jidki gvozd, suyuq mixi, jitkiy gvozd'); syn('suyuq', 'suyuq, jidkiy'); syn('pva', 'pva, pe ve a, pi vi a, peva, pevea'); syn('universal', 'universal, universalniy, moment, univirsal'); syn('pistolet', 'pistolet, pistoleti, pistalet, pisalet, pistolit'); syn('tozalagich', 'tozalagich, ochistitel, tozalovchi, ochistitil, tozalagichi');
  syn('gipsokarton', 'gipsokarton, gipsakarton, gips karton, gipso karton, gipsikarton, gipskarton, gibsokarton, gipsakartondan, gipsokartoni, gips kardon, gipsakardon, gipsokardon'); syn('namga', 'namga, nam, vlaga, suvga'); syn('namgachidamli', 'namga chidamli, vlagostoykiy, vlagastoykiy, vlaga stoykiy, suvga chidamli'); syn('chidamli', 'chidamli, stoykiy, chidamlisi, yashil, zelyoniy, chidamlik'); syn('profil', 'profil, profili, pirofil, prafil, prafel, pirafil');
  syn('cd', 'cd, se de, si di, sede, sidi, potolochniy, ced, sdi, sd'); syn('ud', 'ud, u de, yu di, ude, yudi'); syn('cw', 'cw, se ve, si dabl yu, seve, si ve, stoyechniy, stoykasi, stoyka, sv'); syn('uw', 'uw, u ve, yu dabl yu, uve, yuve, uv, napravlyayushiy, napravlayushiy'); syn('togriosma', 'togri osma, togri osmasi, pryamoy podves, podves, padves, podvez, togri podves'); syn('osma', 'osma, osmasi'); syn('togri', 'togri, pryamoy'); syn('krab', 'krab, kirab, krap, krabi'); syn('birikma', 'birikma, birikmasi, soyedinitel');
  syn('serpyanka', 'setka, setka lenta, serpyanka, sirpyanka, serpanka, sirpanka, sepyanka, serpiyanka'); syn('penoplast', 'penoplast, pena plast, penaplast, peno plast, pinoplast, penopleks, penoplex, penaplex, penaplas, penoplas'); syn('mineral', 'mineral, mineralniy, bazalt, bazaltoviy, minirl'); syn('minvata', 'min vata, mineral paxta, mineral vata, minplita, min plita'); syn('paxta', 'paxta, vata, steklovata, paxtasi, pahta, isteklovata, paxtali'); syn('penofol', 'penofol, penafol, pinofol, penofil, penafo'); syn('gidroizolyatsiya', 'gidroizolyatsiya, gidro izolyatsiya, gidroizol, gidro, gidraizolyatsiya'); syn('mastika', 'mastika, mastikasi, bitum, bitumniy, mastikadan');
  syn('rubiroid', 'rubiroid, ruberoid, ruberoyd, ruboroid, rubiroyd, rubiroidi, ruberoit'); syn('bug', 'bug, paro, par, bugʻ'); syn('izolyatsiya', 'izolyatsiya, izolyatsiyasi, izolatsiya, izalyatsiya, uteplitel, merilon, energofleks, izalatsiya'); syn('bugizolyatsiya', 'paroizolyatsiya, paraizolyatsiya, bug izolyatsiya, parizolyatsiya'); syn('plyonka', 'plyonka, plyonkasi, plonka, sellofan, selofan, plyonkadan, plyoka');
  syn('qolqop', 'qolqop, perchatka, qoʻlqop, qolqob, perchatki, pirchatka, qolqopdan, qulqop'); syn('rezinali', 'rezinali, rezina, rezinoviy, rezinkali, rizinali, rezinaviy'); syn('himoya', 'himoya, zashitniy, zashita, ximoya'); syn('kozoynak', 'kozoynak, kozoynagi, ochki, achki, kozaynak, kuzoynak'); syn('respirator', 'respirator, rispirator, niqob, maska, respiratr'); syn('kaska', 'kaska, kaskasi, shlem, kaskadan'); syn('signal', 'signal, signalniy, signali'); syn('jilet', 'jilet, jiletka, jileti, jilit, jeletka');
  syn('chelak', 'chelak, vedro, chelaki, chilak, vidro, chelakdan, chelagi'); syn('togora', 'togora, togorasi, tazik, tos, korito, togara, tazikdan'); syn('qopmeshok', 'qop, meshok, qoplar, mishok, bosh qop, qopcha'); syn('supurgi', 'supurgi, venik, supirgi, supurgidan'); syn('sugorish', 'sugorish, poliv, palivnoy, polivnoy, polivochniy, sugoradigan'); syn('arqon', 'arqon, arqoni, veryovka, virofka, shpagat, arqondan, viryovka, arg'); syn('zambil', 'zambil, tachka, tashka, zambilgaltak, aravacha'); syn('arava', 'aravasi, arava, aravacha');
  syn('kesma', 'kesma'); syn('namuna', 'namuna');
  // yumshoq moslik: «chiroq» deganda lampa ham boʻlishi mumkin
  // qoʻshma nomlar: bitta ibora — bir nechta asosiy soʻz
  const COMP = { gibkiyshlang: ['egiluvchan', 'shlang'], fumlenta: ['fum', 'lenta'], zigirtola: ['zigir', 'tola'], fantruba: ['kanalizatsiya', 'truba'], almazniydisk: ['olmos', 'disk'], suvemulsiya: ['suv', 'emulsiya'], namgachidamli: ['namga', 'chidamli'], minvata: ['mineral', 'paxta'], setkabeli: ['internet', 'kabel'], kabelkanal: ['kabel', 'kanal'], raspredkorobka: ['taqsimlash', 'quti'], dyubelmix: ['dyubel', 'mix'], suyuqmix: ['suyuq', 'mix'], qumsement: ['qum', 'sement'], togriosma: ['togri', 'osma'], bugizolyatsiya: ['bug', 'izolyatsiya'] };
  // yolgʻiz oʻzi mahsulot boʻla olmaydigan aniqlovchi soʻzlar
  const ADJ = {};
  'oq qora jigarrang shaffof ichki tashqi metall start finish dumaloq chozinchoq sham sharli rezbali chuqur universal namga chidamli rezinali himoya qurilish signal elektr led ppr kuchlanish olmos kimyoviy perforirlangan egiluvchan togri quyma fasad montaj pistoletli gaz sugorish beton tom rakovina oshxona vanna unitaz parket malyar bug suyuq toplam nasadka aralashma birikma tola yigirma datchikli taqsimlash suv kesish kanalizatsiya'.split(' ').forEach((w) => { ADJ[w] = 1; });
  const SOFT = { chiroq: [['lampa', 0.8]], sim: [['kabel', 0.6]], kabel: [['sim', 0.6]], parma: [['burgu', 0.75]], burgu: [['parma', 0.75]], raspredkorobka: [['taqsimlash', 1]], dyubelmix: [['dyubel', 0.95], ['mix', 0.9]], suyuqmix: [['suyuq', 1], ['mix', 0.8]], qumsement: [['qum', 1], ['sement', 0.7]], togriosma: [['togri', 1], ['osma', 1]], bugizolyatsiya: [['bug', 1], ['izolyatsiya', 0.8]], qopmeshok: [['qop', 1]], skotch: [['lenta', 0.8], ['malyar', 0.5]], gips: [['alebastr', 0.5]], suvoq: [['gips', 0.3]], boyoq: [['emal', 0.7], ['emulsiya', 0.45]], lampa: [['chiroq', 0.45]], krug: [['disk', 1]], arava: [['zambil', 0.9]], paxta: [['mineral', 0.4]], kanal: [], qalpoq: [] };

  // ================================================================= 5. Yordamchi soʻzlar
  const set = (s) => { const o = {}; s.split(' ').forEach((w) => { o[w] = 1; }); return o; };
  const FILL = set('yoz yozing yozib yozvor yozvoring qoy qoying qoyvor qoyvoring ber bering bervor bervoring beringchi beraver beravering kerak keregu ol oling olaman olamiz olmoqchi olmoqchiman menga unga bunga bizga shunga ularga shu osha anavi anovi haligi iltimos ha mayli va ham esa xop xo hop qosh qoshing qoshib qoshvor qoshvoring qoshingchi bolsa boladi bopti e ee eee em emm anaqa davay tak znachit yaxshi marta ayt aytdi dedi deb degan bor bormi beraman hozir endi keyin yana aka opa uka tashla kel keling i s to nu vot dvay ok okey hammasi jami narxi narx soramoqda soradi savol faqat xolos rahmat assalomu alaykum salom u bu tepaga pastga royxatga royxatiga royxat yozaqol qani mana mana bu xullas demak kiritib kirit kiriting shunaqa bilan yonida atigi roppa rosa tez olib boring uyga ishlatamiz degani koproq kamroq');
  const CONN = set('x ga na karra kopaytirilgan kopaytirish kopaytiruv ku ka qa kopaytir umnojit umnoj');
  const XAR = set('xaridor xaridorga xaridorlar mijoz mijozga klient klientga kliyent kliyentga odam odamga kishi kishiga savat savatga zakaz zakazga xaridori haridor haridorga xaridorniki mijozniki korzina korzinaga');
  const NEWW = set('yangi keyingi boshqa navbatdagi yengi'), PREVW = set('oldingi avvalgi birinchigi');
  const KIN = set('aka akaga akam akamga akaniki aka opa opaga opam opamga uka ukaga usta ustaga xon xonga jon jonga boy boyga bek bekga hoji hojiga domla domlaga prorab prorabga hoka hokaga amaki amakiga togʻa toga togaga xola xolaga bobo boboga qizi ogli aya ayaga rais raisga mulla mullaga');
  const UCHUN = set('uchun ucun nomiga hisobiga hisobidan nomidan ga');
  const DEL = set('ochir ochirib ochiring ochirvor ochirvoring ochirgin tashla tashlang tashlavor bekor uber udali udalit ubiray ochirsin'), DEL2 = set('olib qil qiling tashla tashlang yubor yuboring vor bolsin');
  const LAST = set('oxirgisini oxirgi oxirgini oxirgisi songgisini songgi songgini posledniy');
  const SETW = set('qil qiling qilib qilvor qilvoring ozgartir ozgartiring almashtir almashtiring togrila togrilang bolsin bolsinchi qilgin');
  const CLR = set('tozala tozalang tozalab ochista'); const ALLW = set('hammasini barchasini hamma barcha butun');
  const SOM = set('som somdan somga sum sumdan');
  // koʻp uchraydigan ismlar: «Karimga 3 ta lampa» — yangi xaridor roʻyxati ochiladi. Kalitda x va h, q va k bir xil, qoʻsh harf bitta
  const nameKey = (w) => w.replace(/x/g, 'h').replace(/q/g, 'k').replace(/(.)\1+/g, '$1');
  const NAMES = {};
  (`abbos abdulla abdulaziz abdurahmon abror adham akbar akmal akram alisher aliya anvar asad aziz aziza azizbek azim bahodir bahrom baxtiyor behruz bekzod
    bobur bobir botir bunyod davron dilbar dildora dilfuza dilnoza dilshod diyor doniyor doston elbek eldor elmurod elyor erkin fakhriddin farhod farrux
    feruza fozil gulnora gulbahor hamid hamza hasan hikmat husan ibrohim ikrom ilhom iroda islom ismoil jahongir jalol jamol jamshid jasur javohir kamol
    kamola karim komil lola laziz lutfulla madina mahmud malika mansur maruf mavluda mirzo muhammad muhammadali munira murod mustafo muzaffar nargiza
    nasiba nodir nodira nozim nozima nurbek nurali odil oybek olim omon orif ortiq otabek oydin oygul ozod oktam qodir qobil rahim rahmon ravshan rustam
    sabina said saida sanjar sardor sarvar shahnoza shahzod shavkat sherali sherzod shoira shuhrat sobir sobit solih suhrob sunnat tohir temur toshpolat
    tolqin tursun ulugbek umar umid usmon vali vohid xurshid yoqub yorqin yulduz yusuf zafar zarina zebo zilola zokir zuhra gayrat golib hayot olmas azamat
    asror asqar ergash eshmat toshmat xolmat bekmurod nizom sulton farida zulfiya ozoda sevara barno mohira nigora gulchehra ruslan artur andrey sergey
    viktor abbosbek abdubosit abdugani abduhalil abduhamid abdujabbor abdukarim abdulatif abdullo abdulloh abdulhamid abdumajid abdumalik abdumannon
    abdumutal abdunabi abduqahhor abduqodir abdurahim abdurashid abdurauf abdurazzoq abdusalom abdusamad abdusattor abduvali abduvohid abduxoliq adiz afzal
    ahad ahliddin ahmad ahmadali ahror akbarali akmaljon alibek alijon ali alimardon alim amin amir anas arslon asadbek asadulla asilbek asliddin avaz
    avazbek ahtam ayub azizjon azizxon azimjon azamjon babur bahriddin bekjon behzod berdiyor bilol bobirjon bobomurod burhon davlatbek dilmurod diyorbek
    dostonbek elshod eshmurod eshonqul fahriddin farid faridun farmon fayzulla fayziddin fazliddin fotih furqat gafur gani gofur gulom habib habibulla
    hakim halim hamdam hamidulla hamro hasanboy hayitboy haydar hikmatilla hojiakbar hojimurod humoyun husniddin hoshim ibodulla idris ilyos imomali imron
    inoyat inomjon iqbol isfandiyor iskandar islombek ismat ismatilla isroil ishoq ixtiyor izzat izzatilla izzatulla jabbor jafar jaloliddin jamoliddin
    jasurbek javlon jonibek jorabek jora joraqul jumaboy kamoliddin kamron karimboy karimjon komiljon komron kozim lochin mahkam mahmudjon malik mamasharif
    mamat mamatqul maqsud mardon masud mashrab mehroj mehriddin mirjalol mirkomil mirsaid mirshod miraziz mirza mirzohid mizrob mohir mominjon mumin mubin
    muhiddin muhriddin muhsin muhtor munis murodali murodjon musa muso muslim muslimbek nabi nabijon najmiddin narzulla nasim nasriddin nasrulla nazar
    nazir nematilla nemat niyoz nizomiddin nodirbek normat normurod norqul nosir nuriddin nurmuhammad nurillo nurulla obid odilbek ogabek olimjon omonboy
    oqil orolboy otajon otamurod otkir pahlavon parpi polatjon polatbek qahhor qahramon qosim qudrat qurbon qurbonali quvondiq rahimjon rahmatilla
    rahmatulla rajab rasul rauf razzoq rihsi rizo rozi rozimurod roziboy sadriddin sadulla safar saidakbar saidkamol salim salohiddin samad samandar
    samariddin sanjarbek sardorbek sattor sayfiddin sayfulla sayyod shahboz shahriyor shamshod shamsiddin sharof sharofiddin sharif shermat sherbek sherqul
    shohruh shodi shodiyor shokir shomurod shukrullo shukur sirojiddin sodiq soyib sulaymon sultonbek suvon suyun temurbek tohirjon tolib tolmas toshtemir
    tohtamurod turdiali turgun tursunali tursunboy turob ubaydulla umarali umidjon umrzoq orinboy usmonjon uygun valijon valisher vahob habibullo hayrulla
    hayriddin holmurod holid hudoyberdi hudoyor yahyo yodgor yoldosh yunus yusufjon zafarbek zahid zahriddin zair zayniddin zarif ziyod ziyodulla
    ziyovuddin zohid zohir zubayr zuhriddin adiba adolat azima asila bahora bashorat charos diyora dilnavoz dilorom dilrabo dilshoda dinora durdona elnora
    farangiz farzona fotima firuza gavhar gozal guli gulandom gulchiroy gulhayo guljahon gulmira gulnoz gulnoza gulruh gulsara gulshan gulshoda gulzoda
    hadicha halima hafiza hilola hulkar husnora inobat jamila karima komila laylo latofat lobar mahbuba mahfuza mahliyo malohat marhabo marjona maryam
    mastura matluba mavjuda maftuna mehrangiz mehribon mehriniso mohichehra mohigul mohinur mubina muazzam mukarram muqaddas munavvar munisa muhabbat
    muhayyo muslima muhlisa nafisa nargis nigina nilufar oynisa oysha oliya parizoda parvina rahima rano robiya roza ruhshona ruqiya sabohat sadoqat salima
    salomat sanobar saodat sarvinoz savri sevinch shahlo shahzoda shahrizoda sharofat shirin sitora sojida soliha sumayya surayyo tamara tanzila umida
    holida hosiyat hurshida yasmina zamira zarifa zebiniso ziyoda zubayda zulayho zulfizar zumrad rayhona mahdi bonu aleksandr aleksey anna anton artyom boris vadim valentin
    valera vasiliy vitaliy vladimir slava gennadiy grigoriy dima dmitriy denis yevgeniy yegor yelena lena ivan igor irina kirill konstantin kostya larisa
    lyuda maksim marina mariya mihail misha natalya natasha nikita nikolay kolya oleg olga pavel svetlana seryoja stas stanislav tanya tatyana timur fyodor
    yuriy yulya`).split(/\s+/).forEach((w) => { NAMES[nameKey(w)] = 1; });
  // «qoʻshniga», «santexnikka»: ismi aytilmagan, lekin odam
  'qoshni qoshnim santexnik elektrik malyar svarshik svarchik shofyor haydovchi dost dostim ortogim oshna oshnam jiyan jiyanim dada dadam otam oyim onam ustam xojayin boshliq direktor tanishim brigadir duradgor gishtchi suvoqchi plitkachi kafelchi'.split(' ').forEach((w) => { NAMES[nameKey(w)] = 1; });
  const isNm = (w) => !!w && NAMES[nameKey(w)] === 1;
  // «-ga» bilan kelsa ham odam emas: joy, buyum, material, vaqt, olmosh («oshxonaga ikkita rozetka», «temirga emal»)
  const JOY = set(`uy xona vanna hammom tualet dush zal spalnya kuhnya kuxnya kuhniya kuxniya detskiy koridor yolak dahliz prihoj prixoj podval yertola tom krisha cherdak devor stena shift potolok pol fasad fundament poydevor hovli bog
    ogorod garaj kocha darvoza eshik deraza oyna rom balkon ayvon terassa lodjiya zina lestnitsa magazin dokon ofis maktab bogcha bolnitsa masjid kafe restoran obyekt stroyka qurilish kvartira dacha uchastka quduq hovuz basseyn suv gaz svet tok
    elektr kanalizatsiya isitish sovutish mashina moshina avtobus gruzovik labo damas damaz traktor etaj qavat padez podyezd lift sklad ombor baza bozor zavod fabrika sex ferma ogil tandir pech pechka kotyol kotel boyler batareya radiator
    konditsioner muzlatgich xolodilnik holodilnik televizor kompyuter noutbuk telefon lyustra stol stul shkaf divan mebel parda karniz gilam kamin mangal shiypon teplitsa parnik quvur panjara zabor ograda nasos dvigatel motor
    yogoch taxta temir metall metal beton gisht tosh gips shisha plastmassa plastik keramika kafel marmar granit mramor alyumin alyuminiy mis latun chugun polat stal fanera dsp mdf osb laminat parket linoleum gipsokarton penoplast penoblok gazoblok shlakoblok
    ert erta ertalab ertan bugun indin kech kechqurun tong tush peshin obed soat kun hafta oy yil dushanba seshanba chorshanba payshanba juma shanba yakshanba bayram navroz navruz hayit keyin hozir avval oxir bosh
    narx pul qarz nasiya naqd karta perechisleniye perechisleniya chegirma skidka tekin arzon qimmat optom dona kilo metr litr qop som ming million foiz razmer olcham rang sifat kafolat garantiya chek nakladnoy hisob schyot shot faktura royxat savat kassa
    zakaz buyurtma yuk dostavka ish toy remont tamir mehmon odam kishi bola hamma barcha boshqa boshqasi kim nima qaysi qayer qayoq bir ikkala ikkalasi har men sen siz biz ular un bun shun oshan osha u bu shu oz yer joy taraf tomon orqa old yon ust tag ich orta chet orn orin boy en tepa past katta kichik kichig yarm yarim ichkari tashqari
    rahmat davlat tilla oltin omad baxt baht hayr xayr mayli xohlagan hohlagan qancha shuncha bungacha hammasi narsa gap soz kallas bosma foto rasm xarita harita`);
  const joy = (d) => { const q = d.replace(/(lar)?(imiz|ingiz|im|ing|si|i|m)?$/, ''); return !!(JOY[d] || JOY[q]) || [d, q].some((w) => /(xona|shhona|qhona|thona|nhona|lik|lig|ish|lash|siz|roq|cha|dagi|dan|moq|gan|kan|lar)$/.test(w)); };

  // soʻz oʻzagi: kelishik, egalik va koʻplik qoʻshimchalarini olib tashlaydi
  const SUFX = ['larimizdan', 'laridan', 'larini', 'larning', 'larniki', 'lardan', 'larga', 'larda', 'larni', 'sidan', 'sining', 'siniki', 'sini', 'siga', 'sida', 'imiz', 'ning', 'niki', 'dagi', 'idan', 'larim', 'lar', 'dan', 'ini', 'iga', 'ida', 'ni', 'ga', 'ka', 'qa', 'da', 'si', 'cha', 'li', 'i', 'im', 'chi'];
  function stems(w) {
    const out = [w];
    for (let i = 0; i < SUFX.length; i++) {
      const s = SUFX[i];
      if (w.length - s.length >= 3 && w.slice(-s.length) === s) {
        const b = w.slice(0, -s.length);
        out.push(b);
        if (/^i/.test(s) && /g$/.test(b)) { out.push(b.slice(0, -1) + 'k'); out.push(b.slice(0, -1) + 'q'); }
      }
    }
    return out;
  }
  const bare = (w) => { const m = /^(.{3,}?)(lardan|larni|larga|dan|ni|lar)$/.exec(w); return m ? m[1] : w; }; // notanish soʻz: «qalamdan» → «qalam»
  // bitta sonni ikki tovarga boʻlish jarimasi: «bitta lampa yigirma besh metr kabel» da 20 lampaning oʻlchami emas (test/koplab.js, test/qoshma-son.js)
  const BIRSON = 2.4;
  // birligi bilan aytiladigan oʻlchamlar: «lampa yigirma beshta» — 25 ta lampa, 20 vattlidan 5 ta emas. Millimetr, diametr va amper yalangʻoch ham aytiladi: «profil cw ellik ikkita» — CW 50, 2 ta
  const BIRLIKLI = { w: 1, l: 1, ml: 1, kg: 1, g: 1, m: 1, sm: 1, deg: 1 };
  // miqdor nomdan oldin aytilganda («yigirma beshta lampa», «46 ta togʻora») sonni oʻlcham va miqdorga boʻlish jarimasi: oldinda oʻlcham «yigirmalik» deb aytiladi
  const OLDIN = 2;
  function dative(w) { const m = /^(.{2,}?)(ga|ka|qa)$/.exec(w); return m ? m[1] : null; }

  // ================================================================= 6. Katalogni tayyorlash
  const PUNIT = { mm: 'mm', mm2: 'mm', sm: 'sm', m: 'm', m2: 'm', kg: 'kg', g: 'g', l: 'l', ml: 'ml', w: 'w', a: 'a', p: 'pol', ma: 'ma', dona: 'cnt', mkm: 'mkm', gradus: 'deg', dyuym: 'inch', modulli: 'modul', klavishli: 'klav', simli: 'sim', orinli: 'orin', fazali: 'faza', rozetka: 'orin', v: 'v' };
  const PPRE = { e: 'e', ip: 'ip', pn: 'pn', d: 'd', m: 'mk', n: 'mk', t: 't', ph: 'mk', p: 'gr', pf: 'mk', rg: 'mk', utp: 'mk', pv: 'mk', cd: 'mk', ud: 'mk', cw: 'mk', uw: 'mk', erituvchi: 'mk' };
  const WEAK = { pn: 1, ip: 1, cnt: 1, ma: 1, e: 0.8, gr: 1, t: 0.7, v: 1, mkm: 0.7 };
  const DROP = set('uchun bilan uchi va oʻrinli orinli simli modulli klavishli fazali dona');

  function build(products, customers, opt) {
    opt = opt || {};
    const P = [], lexDf = {}, byLex = {}, forms = {}, formKeys = {};
    // savdo lugʻati shakllari
    const addForm = (f, c) => { const a = forms[f] || (forms[f] = []); if (a.indexOf(c) < 0) a.push(c); };
    Object.keys(SYN).forEach((f) => SYN[f].forEach((c) => addForm(f, c)));
    function canon(w) {
      const st = stems(w);
      for (let i = 0; i < st.length; i++) if (forms[st[i]]) return forms[st[i]];
      // katalogda yangi soʻz: oʻzagi oʻzi asosiy shakl boʻladi
      const b = st.length > 1 && /(si|i)$/.test(w) ? st[st.length - 1] : w;
      return [b];
    }
    products.forEach((p) => {
      const toks = fold(p.name).split(' ').filter((t) => t !== '|');
      const lex = [], nums = [], raw = [];
      let dims = [];
      for (let i = 0; i < toks.length; i++) {
        const t = toks[i], nt = toks[i + 1], pt = toks[i - 1];
        const isN = /^\d/.test(t);
        if (isN) {
          const v = t.indexOf('/') > 0 ? (+t.split('/')[0]) / (+t.split('/')[1]) : parseFloat(t);
          let k = nt === 'x' || pt === 'x' ? 'dim' : PUNIT[nt] || PPRE[pt] || 'n';
          if (pt === 'm' && (nt === 'x' || k === 'n')) k = nt === 'x' ? 'dim' : 'mk';
          if (nt === 'm' && toks[i + 2] === '2') k = 'm';
          const o = { v: v, k: k, i: nums.length };
          if (nt === 'x' || pt === 'x') dims.push(v);
          nums.push(o);
          if (PUNIT[nt] && !(nt === 'rozetka') && !(nt === 'm' && /^\d/.test(toks[i + 2] || ''))) i++;
          continue;
        }
        if (t === 'x' || t.length === 1 || DROP[t] || (PPRE[t] && /^\d/.test(nt || '') && t.length < 3 && t !== 'pf' && t !== 'rg' && t !== 'pv' && t !== 'cd' && t !== 'ud' && t !== 'cw' && t !== 'uw' && t !== 'ph') || t === 'mm' || t === 'sm') continue;
        raw.push(t);
      }
      // ikki soʻzli asosiy shakl («kabel kanal» emas, «dyubel mix» → dyubel+mix) alohida soʻzlar boʻlib qoladi
      raw.forEach((t) => canon(t).forEach((c) => { if (lex.indexOf(c) < 0 && c !== 'qopmeshok') lex.push(c); }));
      if (raw.length === 2 && raw[0] === 'qop' && raw[1] === 'meshok') { lex.length = 0; lex.push('qopmeshok'); }
      const tags = [];
      (p.tags || []).forEach((g) => { const f = fold(g); if (f) tags.push(f); });
      const cx = [];
      if (opt.cats && opt.cats[p.cat]) fold(opt.cats[p.cat]).split(' ').forEach((t) => { if (t.length > 3) canon(t).forEach((c) => { if (lex.indexOf(c) < 0 && !/^(quruq|asbob|sarfi|vosita|mol)/.test(c)) cx.push(c); }); });
      const o = { cx: cx, id: p.id, name: p.name, unit: p.unit, price: p.price, cat: p.cat, d: +p.d || 0, lex: lex, nums: nums, dims: dims.length === 2 ? dims : null, tags: tags, pack: p.pack || '', p: p };
      // uzunligi yoki ogʻirligi nomida yozilgan («3 m», «50 kg»): birlik mos kelmasa hisoblab beramiz
      const last = {};
      nums.forEach((x) => { if (x.k === 'm' || x.k === 'kg' || x.k === 'l' || x.k === 'cnt') last[x.k] = x.v; });
      const bm = /(\d+)\s*m\b/.exec(fold(p.pack || ''));
      o.per = { m: last.m || 0, kg: last.kg || 0, l: last.l || 0, cnt: last.cnt || 0, baraban: bm ? +bm[1] : 0 };
      P.push(o);
    });
    P.forEach((p, i) => {
      p.i = i;
      p.lex.forEach((c) => { lexDf[c] = (lexDf[c] || 0) + 1; (byLex[c] = byLex[c] || []).push(i); addForm(c, c); });
    });
    const N = Math.max(1, P.length);
    const idf = {};
    Object.keys(lexDf).forEach((c) => { idf[c] = Math.min(3.5, 0.7 + 0.55 * Math.log(N / lexDf[c])); });
    // bosh soʻz (eng koʻp mahsulotni birlashtiruvchi) ichida farqlovchi sonlar
    P.forEach((p) => {
      p.w = 0; p.lex.forEach((c) => { p.w += idf[c]; });
      const sib = {};
      p.lex.forEach((c) => byLex[c].forEach((j) => { if (j !== p.i) sib[j] = 1; }));
      const S = Object.keys(sib).map((j) => P[j]);
      p.nums.forEach((x) => {
        const same = S.filter((q) => q.nums.some((y) => y.v === x.v && y.k === x.k)).length;
        x.disc = S.length ? 1 - same / S.length : 0.5;
        x.weak = WEAK[x.k] || 0;
      });
    });
    Object.keys(forms).forEach((f) => {
      // «krandan» kabi qoʻshimchali shakl taxminiy qidiruvga kirmaydi: umumiy «-dan» begona soʻzni oʻxshatib qoʻyadi
      if (/(dan|ga|ni|niki)$/.test(f) && stems(f).slice(1).some((b) => forms[b] && forms[b].some((c) => forms[f].indexOf(c) >= 0))) return;
      const k = key(f); (formKeys[k] = formKeys[k] || []).push(f);
    });
    const allKeys = Object.keys(formKeys);

    // soʻz → [{c, s}] mos asosiy shakllar
    const cache = {};
    function lookup(w) {
      if (cache[w]) return cache[w];
      if (/^kelma(y|gan|di$|dim|ding|dik|sin|sa)/.test(w)) return (cache[w] = []); // «kelmaydi» — feʼl, «kelma» esa asbob
      const res = {};
      const put = (c, s) => { if (COMP[c]) COMP[c].forEach((q) => { if (q in idf && (!res[q] || res[q] < s)) res[q] = s; }); if (!(c in idf) && !SOFT[c]) return; if (!res[c] || res[c] < s) res[c] = s; };
      const st = stems(w);
      let exact = false;
      for (let i = 0; i < st.length; i++) if (forms[st[i]]) { forms[st[i]].forEach((c) => put(c, i ? 0.98 : 1)); if (Object.keys(res).length) { exact = true; break; } }
      if (!exact && w.length >= 3) {
        const ks = st.map(key);
        let best = 0;
        const hits = [];
        allKeys.forEach((k) => {
          let s = 0;
          // chegara soʻz oʻzagining uzunligiga qarab: qisqa soʻzda bitta harf ham maʼnoni oʻzgartiradi
          for (let i = 0; i < ks.length; i++) { const v = sim(ks[i], k) - (i ? 0.02 : 0), L = st[i].length; if (v > s && v >= (L <= 5 ? 0.83 : L <= 7 ? 0.77 : 0.73)) s = v; }
          if (s > 0) { hits.push([k, s]); if (s > best) best = s; }
        });
        hits.forEach((h) => { if (h[1] >= best - 0.08) formKeys[h[0]].forEach((f) => forms[f].forEach((c) => put(c, h[1] * 0.97))); });
      }
      Object.keys(res).forEach((c) => { (SOFT[c] || []).forEach((q) => { if (q[0] in idf && (!res[q[0]] || res[q[0]] < res[c] * q[1])) res[q[0]] = res[c] * q[1]; }); });
      const out = Object.keys(res).filter((c) => c in idf).map((c) => ({ c: c, s: res[c] })).sort((a, b) => b.s - a.s);
      out.exact = exact && out.length > 0;
      return (cache[w] = out);
    }

    // tuzatishlardan oʻrganish: ibora → mahsulot
    const learned = {}, learnedW = {};
    function learn(k, pid) { if (!k || !pid) return; learned[k] = pid; const w = k.split('|')[0]; (learnedW[w] = learnedW[w] || {})[pid] = 1; }
    Object.keys(opt.learned || {}).forEach((k) => learn(k, opt.learned[k]));

    // xaridorlar
    let CUS = [];
    function setCustomers(list) {
      CUS = (list || []).map((c) => ({ id: c.id, name: c.name, t: fold(c.name).split(' ').filter((x) => x && x !== '|' && !/^(mchj|ooo|tjm|yatt|xk|mfy)$/.test(x)) }));
    }
    setCustomers(customers);

    // ================================================================= 7. Matn → belgilar
    function lex(text) {
      // har belgi asl matndagi qaysi soʻzdan chiqqanini eslab qoladi (ekranda «oʻn oltilik» koʻrinsin, «on oltilik» emas)
      const parts = String(text == null ? '' : text).trim().split(/\s+/), words = [], src = [];
      parts.forEach((w, k) => fold(w).split(' ').forEach((t) => { if (t) { words.push(t); src.push(k); } }));
      const toks = [];
      toks.parts = parts;
      for (let i = 0; i < words.length; i++) {
        const w = words[i];
        if (w === '|') { toks.push({ s: w, sep: 1 }); continue; }
        // 2–4 boʻlak bitta soʻz: «ve ve ge», «gips karton», «dif avtomat»
        let joined = null;
        for (let L = Math.min(5, words.length - i); L >= 2; L--) {
          const part = words.slice(i, i + L);
          if (part.some((x) => x === '|' || /^\d/.test(x))) continue;
          let j = part.join('');
          if (!forms[j]) { const h = part.slice(0, -1).join(''), q = stems(part[L - 1]).slice(1).map((x) => h + x).find((x) => forms[x] && x.length >= 5); if (q) j = q; }
          if (forms[j] && !part.every((x) => forms[x] && x.length > 3 && lookup(x).exact && forms[j].some((c) => forms[x].indexOf(c) >= 0))) {
            const lx = lookup(j);
            if (lx.length) { joined = { s: j, L: L, lx: lx, raw: part.join(' ') }; break; }
          }
        }
        if (joined) { toks.push({ s: joined.s, raw: joined.raw, o: [src[i], src[i + joined.L - 1]], lx: joined.lx, j: joined.L, c0: (forms[joined.s] || []).find((c) => COMP[c]) }); i += joined.L - 1; continue; }
        const t = { s: w, raw: w, o: [src[i], src[i]] };
        const n = numTok(w), isBita = w === 'bita' && ((words[i + 1] && (numTok(words[i + 1]) || /^(nabor|ph|toplam)/.test(words[i + 1]))) || (words[i - 1] && numTok(words[i - 1])));
        if (n && !isBita) t.num = n;
        const w0 = w.length > 4 ? w.replace(/(dan|ni|ga|da)$/, '') : w;
        if (UN[w] || UN[w0]) t.unit = UN[w] || UN[w0];
        else if (w0 === 'kop' && toks.length && toks[toks.length - 1].num) t.unit = UN.qop; // «oʻn koʻp»: nutq dvigateli «qop»ni shunday eshitishi mumkin
        if (LIK[w] || LIK[w0]) { t.kind = LIK[w] || LIK[w0]; t.li = 1; }
        if (KD[w] || KD[w0]) t.kind = KD[w] || KD[w0];
        if (CONN[w]) t.x = 1;
        if (SOM[w]) t.som = 1;
        if (FILL[w]) t.fill = 1;
        if (KIN[w]) t.kin = 1;
        if (!t.num || w === 'pol' || w === 'bita' || w === 'tom') {
          let lx = lookup(w);
          // yordamchi soʻz va birliklar faqat aniq yozilganda mahsulot soʻzi boʻla oladi («kerak» ≠ «qora»)
          if (!lx.exact && (t.fill || t.unit || t.kind || t.x || t.kin || t.som || XAR[w] || NEWW[w] || DEL[w] || SETW[w] || LAST[w] || w === 'emas' || w === 'olib' || w === 'uchun')) { toks.push(t); continue; }
          // qoʻshni boʻlaklar bilan qoʻshilganda yaxshiroq mos kelsa («izo lenta», «peno plast»)
          if (!lx.exact && !t.unit && !t.kind && !t.x) {
            for (let L = 2; L <= 3 && i + L <= words.length; L++) {
              const part = words.slice(i, i + L);
              if (part.some((x) => x === '|' || /^\d/.test(x) || numTok(x))) break;
              const l2 = lookup(part.join(''));
              if (l2.length && l2[0].s >= 0.86 && (!lx.length || l2[0].s > lx[0].s + 0.04) && !part.slice(1).some((x) => lookup(x).exact && lookup(x)[0].s === 1 && !UN[x])) { lx = l2; t.s = part.join(''); t.raw = part.join(' '); t.j = L; }
            }
            if (t.j) { i += t.j - 1; t.o[1] = src[i]; }
          }
          if (lx.length) {
            t.lx = lx; t.c0 = stems(t.s).map((q) => (forms[q] || []).find((c) => COMP[c])).find(Boolean);
            // «lampa patroni», «dush shlangi»: egalik qoʻshimchasi — oldingi ot shu mahsulotning aniqlovchisi
            const m = /^(.{3,}?)(si|i)(dan|ni|ga)?$/.exec(t.s);
            if (m && lx.exact) { const b0 = m[1], c0 = lx[0].c; if ([b0, b0.replace(/g$/, 'k'), b0.replace(/g$/, 'q')].some((q) => forms[q] && forms[q].indexOf(c0) >= 0)) t.poss = 1; }
          }
        }
        toks.push(t);
      }
      // «16 a», «1 p» dagi yakka harflar; «sakkiz lik», «3 ta lik» kabi ajralgan qoʻshimchalar
      for (let i = 1; i < toks.length; i++) {
        const t = toks[i], p = toks[i - 1];
        if (!p || !p.num) continue;
        const cut = (k) => { const x = toks[i + k - 1]; if (p.o && x && x.o) p.o = [p.o[0], x.o[1]]; toks.splice(i, k); i--; };
        if (t.s === '000' && p.num.dig && !p.num.suf) { p.num = Object.assign({}, p.num, { v: p.num.v * 1000 }); cut(1); continue; } // «26 000 dan»
        if (/^\d{3}$/.test(t.s) && p.num.dig && !p.num.suf && p.num.v < 1000 && p.num.v % 1 === 0 && toks[i + 1] && (toks[i + 1].s === 'dan' || SOM[toks[i + 1].s])) { p.num = Object.assign({}, p.num, { v: p.num.v * 1000 + +t.s }); cut(1); continue; } // «19 500 dan»
        if (/^(ta)?(lik|lig|lk)(dan|ni|ka|ga|lar)?$/.test(t.s)) { p.num = Object.assign({}, p.num, { suf: 'lik' }); cut(1); continue; }
        if (/^(nchi|inchi|chi)$/.test(t.s)) { p.num = Object.assign({}, p.num, { suf: 'nchi' }); cut(1); continue; }
        if (t.s === 'ta' && !p.num.suf) { p.num = Object.assign({}, p.num, { suf: 'ta' }); cut(1); continue; }
        if (t.s === 'tadan' && !p.num.suf) { p.num = Object.assign({}, p.num, { suf: 'tadan' }); cut(1); continue; }
        if (t.s === 'dan' && !p.num.suf) { p.num = Object.assign({}, p.num, { suf: 'dan' }); cut(1); continue; }
        // «ikki butun besh», «ikki nuqta besh», «ikki vergul besh» → 2,5
        if (/^(butun|nuqta|vergul|tselix|selix)$/.test(t.s) && toks[i + 1] && toks[i + 1].num && !p.num.suf) {
          let r = '', k = i + 1, suf = '';
          const run = [];
          while (toks[k] && toks[k].num) { run.push(Object.assign({ at: k }, toks[k].num)); suf = toks[k].num.suf; k++; if (suf) break; }
          const g = groupings(run)[0];
          if (g && g.g.length) { r = String(g.g[0].v); const used = g.g[0].n; p.num = { cls: 'N', v: parseFloat(p.num.v + '.' + r), suf: g.g[0].suf }; cut(1 + used); }
        }
      }
      return toks;
    }

    // ================================================================= 8. Bitta boʻlak → mahsulot + miqdor
    const KOK = { mm: { mm: 1, dim: 1, d: 1, mk: 0.5 }, w: { w: 1 }, a: { a: 1 }, sm: { sm: 1, dim: 0.7 }, kg: { kg: 1 }, g: { g: 1, kg: 0 }, l: { l: 1 }, ml: { ml: 1 }, m: { m: 1 }, inch: { inch: 1, dim: 0.8 }, deg: { deg: 1 }, sim: { sim: 1, dim: 0.9 }, klav: { klav: 1 }, orin: { orin: 1 }, modul: { modul: 1 }, faza: { faza: 1, pol: 0.8 }, pol: { pol: 1 }, mk: { mk: 1 }, cnt: { cnt: 1 } };
    // soʻralgan son mahsulotning qaysi soniga mos: {g: ball, i: indeks}
    function numMatch(q, p, used) {
      let best = null;
      const kk = q.k && KOK[q.k];
      let hasKind = false;
      for (let i = 0; i < p.nums.length; i++) {
        const x = p.nums[i];
        if (kk && kk[x.k]) hasKind = true;
        if (used & (1 << i)) continue;
        let v = x.v === q.v;
        // 3,5×35 samorez «o'ttiz beshlik»; 7,5 m; 2,7 kg «uch kiloli» emas
        if (!v && x.k === 'mm' && q.k === 'sm' && x.v === q.v * 10) v = true;
        if (!v && x.k === 'sm' && q.k === 'mm' && x.v * 10 === q.v) v = true;
        if (!v && x.k === 'g' && q.k === 'kg' && x.v === q.v * 1000) v = true;
        if (!v && x.k === 'ml' && q.k === 'l' && x.v === q.v * 1000) v = true;
        if (!v) continue;
        let g = 1.1 + 1.1 * x.disc;
        if (kk) { const m = kk[x.k]; if (m === undefined) g *= x.weak ? 0.1 : 0.35; else g *= m; } else { if (x.weak) g *= x.weak >= 1 ? 0.12 : 0.45; if (q.lik && (x.k === 'dim' || x.k === 'd' || x.k === 'mm' || x.k === 'mk' || x.k === 'w' || x.k === 'a')) g += 0.12; }
        if (q.frac && x.k === 'inch') g += 0.3;
        if (!best || g > best.g) best = { g: g, i: i };
      }
      if (best) return best;
      // son mos kelmadi: shu turdagi boshqa qiymat bor — kuchli jarima
      if (kk) return { g: hasKind ? -2.4 : -1.1, i: -1 };
      return { g: q.lik ? -1.9 : -1.6, i: -1 };
    }
    function scoreP(p, words, Q) {
      let s = 0, cov = 0, inhS = 0;
      const got = {};
      for (let i = 0; i < words.length; i++) {
        const w = words[i];
        if (!w.lx) { s -= 0.35; continue; }
        let b = 0, bc = null;
        for (let j = 0; j < w.lx.length; j++) { const e = w.lx[j]; if (p.lex.indexOf(e.c) >= 0 && idf[e.c] * e.s > b) { b = idf[e.c] * e.s; bc = e.c; } if (p.lex.indexOf(e.c) >= 0) got[e.c] = Math.max(got[e.c] || 0, e.s); }
        if (!bc && p.cx.length && w.lx.some((e) => p.cx.indexOf(e.c) >= 0)) { s += 0.7; continue; }
        if (!bc && words[i + 1] && words[i + 1].poss) { s -= 0.3; continue; }
        if (bc) { const dup = w.seen && w.seen[bc]; s += b * (dup ? 0.2 : 1); cov += b; if (w.inh) inhS += b * (dup ? 0.2 : 1); }
        else { const e = w.lx[0]; s -= Math.min(1.9, idf[e.c] * e.s * (ADJ[e.c] ? 0.4 : 0.75)); }
      }
      if (cov <= 0) return null;
      let miss = 0;
      p.lex.forEach((c) => { if (!got[c]) { miss += idf[c]; s -= idf[c] * Math.max(0.08, 0.3 - 0.075 * Math.log(lexDf[c])); } });
      let used = 0, ns = 0, dm = 0;
      const mp = [];
      for (let i = 0; i < Q.length; i++) { const m = numMatch(Q[i], p, used); ns += m.g; if (m.i >= 0) used |= 1 << m.i; mp.push(m.i); }
      // 3×2,5 tartibi: ikkala oʻlcham ham mos
      if (p.dims && Q.length >= 2) {
        for (let i = 0; i + 1 < Q.length; i++) if (Q[i].v === p.dims[0] && Q[i + 1].v === p.dims[1]) { dm = 1; ns += Q[i].x || Q[i + 1].x ? 0.9 : 0.6; break; }
          else if (Q[i].v === p.dims[1] && Q[i + 1].v === p.dims[0] && p.dims[0] !== p.dims[1]) { ns -= 0.6; break; }
      }
      return { s: s + ns, ns: ns, inh: inhS, used: used, miss: miss, dm: dm };
    }

    function cands(words) {
      const c = {};
      words.forEach((w) => { (w.lx || []).forEach((e) => { (byLex[e.c] || []).forEach((i) => { c[i] = 1; }); }); });
      return Object.keys(c).map((i) => P[+i]);
    }

    // inh — oldingi mahsulotning bosh soʻzlari: «avtomat 16 lik ikkita, yigirma beshlikdan bitta»
    function evalItem(toks, a, b, inh) {
      const T = toks.slice(a, b);
      // ichida xaridor yoki buyruq soʻzi boʻlsa, bu mahsulot emas
      let sepIn = 0;
      const seq = [];
      for (let i = 0; i < T.length; i++) {
        const t = T[i];
        if (t.sep) { if (i > 0 && i < T.length - 1) sepIn++; seq.push({ t: 's' }); continue; }
        if (XAR[t.s] || t.cmd) return null;
        if (t.num) { seq.push({ t: 'n', n: Object.assign({ at: i }, t.num), tok: t }); continue; }
        if (t.som) { seq.push({ t: 'som' }); continue; }
        if (t.x && seq.length && seq[seq.length - 1].t === 'n') { seq.push({ t: 'x' }); continue; }
        const afterNum = seq.length && seq[seq.length - 1].t === 'n';
        if (t.kind && afterNum) { seq.push({ t: 'k', k: t.kind, li: t.li }); continue; }
        if (t.unit && afterNum && !(t.lx && !hasOtherWord(T, i))) { seq.push({ t: 'u', u: t.unit }); continue; }
        if (t.unit && afterNum) { seq.push({ t: 'f', cost: 4 }); } // «oʻn qop» yakka: mahsulot «qop» boʻlishi ehtimoli past
        if (t.lx && COMP[t.c0]) { COMP[t.c0].forEach((c) => { if (c in idf) seq.push({ t: 'w', w: { lx: [{ c: c, s: 1 }], s: t.s } }); }); continue; }
        if (t.lx) { seq.push({ t: 'w', w: { lx: t.lx, s: t.s, poss: t.poss } }); continue; }
        if (t.unit || t.kind) { seq.push({ t: 'f', cost: 0.25 }); continue; }
        if (t.fill || t.x || t.kin) { seq.push({ t: 'f', cost: t.kin ? 0.3 : 0.05 }); continue; }
        if (t.s.length === 1) { seq.push({ t: 'f', cost: 0.1 }); continue; }
        seq.push({ t: 'w', w: { lx: null, s: t.s } });
      }
      let words = seq.filter((x) => x.t === 'w').map((x) => x.w);
      let known = words.filter((w) => w.lx);
      let ell = 0;
      if (inh && known.every((w) => ADJ[w.lx[0].c]) && words.length === known.length && (known.length || seq.some((x) => x.t === 'n' && (x.n.suf === 'lik' || x.n.suf === 'ga' || x.n.suf === 'dan')) || seq.some((x) => x.t === 'k' || x.t === 'x') || seq.filter((x) => x.t === 'n').length >= 2)) {
        ell = known.length ? 2 : 1;
        words = inh.words.map((w) => ({ lx: w.lx, s: w.s, inh: 1 })).concat(words); known = words;
      }
      const wk = words.map((w) => (w.lx ? w.lx[0].c : key(bare(w.s)))).join(' ');
      if (!wk || (!known.length && !learnedW[wk])) return null;
      // bir xil asosiy soʻz ikki marta aytilgan boʻlsa (kabel … kabel)
      const seen = {};
      words.forEach((w) => { if (w.lx) { w.seen = Object.assign({}, seen); seen[w.lx[0].c] = 1; } });
      let fcost = 0;
      seq.forEach((x) => { if (x.t === 'f') fcost += x.cost; });
      let C = cands(words);
      if (ell) { C = C.filter((p) => inh.words.every((w) => w.lx.some((e) => p.lex.indexOf(e.c) >= 0))); }
      Object.keys(learnedW[wk] || {}).forEach((id) => { const p = P.find((x) => x.id === id); if (p && C.indexOf(p) < 0) C.push(p); });
      if (!C.length) return null;
      // son guruhlari
      const runs = [], nom = (x) => x.t === 'w' && x.w.lx;
      for (let i = 0; i < seq.length; i++) {
        if (seq[i].t !== 'n') continue;
        let j = i;
        const run = [];
        while (j < seq.length && seq[j].t === 'n') { run.push(Object.assign({}, seq[j].n, { at: j })); j++; if (run[run.length - 1].suf) break; }
        const G = groupings(run), oldin = !ell && !seq.slice(0, i).some(nom) && seq.slice(j).some(nom);
        runs.push(oldin ? G.map((r) => (r.g.some((g) => g.cut) ? { cost: r.cost + OLDIN, g: r.g } : r)) : G); i = j - 1;
      }
      let combos = [{ cost: 0, g: [] }];
      runs.forEach((R) => { const nx = []; combos.forEach((c) => R.forEach((r) => nx.push({ cost: c.cost + r.cost, g: c.g.concat(r.g) }))); nx.sort((p, q) => p.cost - q.cost); combos = nx.slice(0, 16); });
      let best = null;
      combos.forEach((cb) => {
        const ns = cb.g.map((g, gi) => {
          const nx = g.half === 1 ? { t: 'n' } : seq[g.end + 1], nx2 = g.half === 1 ? null : seq[g.end + 2], pv = g.half === 2 ? { t: 'n' } : seq[g.at - 1];
          const o = { v: g.v, suf: g.suf, frac: g.frac, ming: g.ming, role: '', k: '', x: 0, cut: g.cut };
          if (g.suf === 'nchi') o.role = 'ord';
          if (g.suf === 'lik') { o.role = 'spec'; o.lik = 1; }
          if (nx && nx.t === 'k') { o.k = nx.k; o.role = 'spec'; }
          if (nx && nx.t === 'u') { o.u = nx.u; if (!o.role) o.role = nx.u === 'dona' ? 'qty!' : 'qty'; if (o.lik) { o.k = nx.u === 'm²' ? 'mm' : nx.u; } }
          if (nx && nx.t === 'x' && nx2 && nx2.t === 'n') { o.x = 1; if (!o.role) o.role = 'spec'; }
          if (g.suf === 'ga') { o.x = 1; o.role = 'spec'; }
          if (pv && pv.t === 'x') { o.x = 1; if (!o.role || o.role === 'qty') o.maybeDim = 1; if (!o.role) o.role = 'dim'; }
          if (gi > 0 && cb.g[gi - 1].suf === 'ga') { o.x = 1; if (!o.role) o.role = 'dim'; o.maybeDim = 1; }
          if (g.suf === 'ta' || g.suf === 'tadan') { o.role = 'qty!'; o.each = g.suf === 'tadan'; }
          if ((g.ming && g.v >= 500 && (g.suf === 'dan' || g.suf === '' || g.suf === 'ga')) || (nx && nx.t === 'som')) o.price = 1;
          if (g.suf === 'dan' && g.v >= 1000) o.price = 1;
          return o;
        });
        // «5 ta emas 3 ta» oldinroq hal qilingan. Miqdorni tanlash:
        const opts = [];
        const must = ns.filter((n) => n.role === 'qty!');
        if (must.length > 1) return;
        ns.forEach((n, i) => {
          if (n.role === 'ord' || n.role === 'spec' || n.price) return;
          if (must.length && n !== must[0]) return;
          let c = n.role === 'qty!' ? 1.6 : n.role === 'qty' ? 1.45 : n.role === 'dim' ? -0.6 : 0.75;
          if (n.maybeDim && n.role !== 'qty!') c -= 0.9;
          if (n.role === '' && n.v % 1) c -= 0.7;
          opts.push({ i: i, c: c });
        });
        if (!must.length) opts.push({ i: -1, c: -0.8 });
        // «5 metr» — miqdor ham, oʻlcham ham boʻlishi mumkin (ruletka 5 metr 1 ta)
        opts.forEach((op) => {
          const Q = [];
          let bad = 0, price = 0;
          ns.forEach((n, i) => {
            if (i === op.i) return;
            if (n.price) { price = n.v; return; }
            if (n.role === 'ord') { bad += 1; return; }
            if (n.u && !n.lik && !/^(m|kg|l|m²|g)$/.test(n.u)) { bad += 2.6; return; } // ikkita «qop/pachka» bitta mahsulotda boʻlmaydi
            const q = { v: n.v, lik: n.lik, k: n.k || (n.role === 'qty' && n.u ? (n.u === 'm²' ? 'mm' : n.u) : ''), x: n.x, frac: n.frac };
            Q.push(q);
          });
          const qn = op.i >= 0 ? ns[op.i] : null;
          const pk = wk + (Q.length ? '|' + Q.map((q) => q.v).join(',') : ''), L = learned[pk];
          C.forEach((p) => {
            let r = scoreP(p, words, Q);
            if (!r && L === p.id) r = { s: 2, ns: 0, inh: 0, used: 0, miss: 0, dm: 0 };
            if (!r) return;
            if (ell && (r.ns <= 0.3 && ell < 2)) return; // oʻlcham mos kelmasa, qisqartma emas
            if (ell) r.s -= r.inh + (qn ? 0.9 : 2.4);
            let s = r.s + op.c - cb.cost - bad - fcost - 1.1 * sepIn;
            let conv = null, flag = '';
            if (qn && qn.u) {
              const cu = unitFit(p, qn.u, qn.v);
              s += cu.g; conv = cu.q; flag = cu.f;
            } else if (qn && qn.role === '' ) {
              // birliksiz son: mahsulot oʻlchamida ham shunday son boʻlsa, miqdor ekani shubhali
              if (p.nums.some((x) => x.v === qn.v && !x.weak)) s -= 0.25;
            }
            s += 0.12 * Math.log(1 + p.d);
            // «truba yigirma besh metr» — 25 metr, «yigirmalik truba besh metr» emas; «olti qirq ikki pachka» esa 6×40, 2 pachka
            if (qn && qn.cut && !r.dm) {
              const o = ns[op.i - 1], z = o && !o.k && !o.lik && !o.u && p.nums.find((x) => x.v === o.v);
              s -= z && BIRLIKLI[z.k] ? 2 * CUT : CUT;
            }
            const qv = conv != null ? conv : qn ? qn.v : 0, typ = Math.max(p.unit === 'm' || p.unit === 'm²' || p.unit === 'm2' ? 100 : 12, 4 * p.d);
            if (qv > typ) s -= QP * Math.log(qv / typ); // odatdagidan juda katta miqdor kamroq ehtimol
            if (price && ns[0].price) s -= 0.5; // narx odatda mahsulotdan keyin aytiladi
            if (ell && inh.p) { let m = 0; inh.p.lex.forEach((c) => { if (p.lex.indexOf(c) >= 0) m++; }); s += 0.8 * (m / inh.p.lex.length - 1); }
            if (L === p.id) s += 2.5;
            const it = { p: p, s: s, q: conv != null ? conv : qn ? qn.v : null, u: qn && qn.u ? qn.u : '', flag: flag, each: qn && qn.each, price: price, qs: qn ? qn.role : '', pk: pk };
            if (!best) best = { top: [], qa: [] };
            best.qa.push(it);
            const f = best.top.findIndex((y) => y.p === p);
            if (f >= 0) { if (best.top[f].s < s) best.top[f] = it; } else best.top.push(it);
          });
        });
      });
      if (!best || !best.top.length) return null;
      best.top.sort((x, y) => y.s - x.s);
      best.top = best.top.slice(0, 6);
      best.head = words.filter((w) => w.lx && !ADJ[w.lx[0].c]); best.ell = ell;
      best.words = words; best.known = known.length; best.unk = words.filter((w) => !w.lx).map((w) => w.s);
      best.s = best.top[0].s - 1.2 - (!ell && known.every((w) => ADJ[w.lx[0].c]) ? 3.5 : 0);
      return best;
    }
    function hasOtherWord(T, i) { return T.some((t, j) => j !== i && t.lx && !t.num && !(t.unit && T[j - 1] && T[j - 1].num)); }

    // j — narx sonining oʻrtasimi: «lampa oʻn ikki | mingdan», «lampa yigirma | besh ming soʻmdan». Bunday joyda tovar tugamaydi
    function narxIchi(T, j) {
      if (!T[j - 1].num || T[j - 1].num.suf) return false;
      for (let k = j; T[k] && T[k].num; k++) {
        if (/^M/.test(T[k].num.cls)) return groupings(T.slice(j - 1, k + 1).map((t, n) => Object.assign({ at: n }, t.num))).some((r) => r.g.length === 1);
        if (T[k].num.suf) return false;
      }
      return false;
    }

    // aytilgan birlik mahsulot birligiga mosmi; kerak boʻlsa hisoblab beradi
    function unitFit(p, u, v) {
      const pu = p.unit === 'm2' ? 'm²' : p.unit;
      if (u === pu) return { g: 0.35, q: v, f: '' };
      if (u === 'dona') return pu === 'm' || pu === 'kg' || pu === 'm²' ? { g: -0.7, q: v, f: 'birlik' } : { g: 0.1, q: v, f: '' };
      if (u === 'm' && p.per.m && pu === 'dona') { const k = v / p.per.m; return { g: 0.1, q: Math.ceil(k - 1e-9), f: Math.abs(k - Math.round(k)) < 1e-9 ? 'hisob' : 'birlik' }; }
      if (u === 'kg' && p.per.kg && pu !== 'kg') { const k = v / p.per.kg; if (v > p.per.kg || Math.abs(k - Math.round(k)) < 1e-9) return { g: Math.abs(k - Math.round(k)) < 1e-9 ? 0 : -0.3, q: Math.ceil(k - 1e-9), f: Math.abs(k - Math.round(k)) < 1e-9 ? 'hisob' : 'birlik' }; return { g: -0.5, q: v, f: 'birlik' }; }
      if (u === 'l' && p.per.l && pu === 'dona') { const k = v / p.per.l; return { g: 0, q: Math.ceil(k - 1e-9), f: Math.abs(k - Math.round(k)) < 1e-9 ? 'hisob' : 'birlik' }; }
      if (u === 'baraban' && p.per.baraban && pu === 'm') return { g: 0.3, q: v * p.per.baraban, f: 'hisob' };
      if (u === 'paket' && (pu === 'dona' || pu === 'quti' || pu === 'qop')) return { g: p.per.cnt ? 0.2 : -0.35, q: v, f: p.per.cnt ? '' : 'birlik' };
      if (u === 'qop' && pu === 'dona') return { g: p.per.kg >= 10 ? 0.1 : -0.6, q: v, f: p.per.kg >= 10 ? '' : 'birlik' };
      if (u === 'm²' && pu === 'm') return { g: -0.4, q: v, f: 'birlik' };
      if (u === 'g' && pu === 'kg') return { g: 0.2, q: v / 1000, f: '' };
      if (u === 'juft' && pu === 'dona') return { g: -0.2, q: v * 2, f: 'birlik' };
      return { g: -0.8, q: v, f: 'birlik' };
    }

    // ================================================================= 9. Xaridor
    function custAt(toks, i, first) {
      const t = toks[i];
      if (!t || t.sep) return null;
      const out = [];
      const next = toks[i + 1], nn = toks[i + 2];
      // «ikkinchi xaridorga», «2 xaridor», «yangi mijoz», «keyingi klientga», «bir kishiga … yana bir kishiga …»
      if (next && XAR[next.s]) {
        if (NEWW[t.s]) out.push({ len: 2, s: 3.4, c: { k: 'new' } });
        if (PREVW[t.s]) out.push({ len: 2, s: 3.4, c: { k: 'prev' } });
        if (/^(bir|bitta)$/.test(t.s)) out.push({ len: 2, s: 3.4, c: { k: 'new' } });
        else if (t.num && t.num.v >= 1 && t.num.v < 100 && t.num.v % 1 === 0 && (t.num.suf === 'nchi' || t.num.suf === '')) out.push({ len: 2, s: 3.4, c: { k: 'n', n: t.num.v } });
      }
      if (t.num && !t.num.suf && next && next.num && next.num.suf === 'nchi' && nn && XAR[nn.s]) { // «oʻn ikkinchi xaridorga»
        const g = groupings([t, next].map((x, n) => Object.assign({ at: n }, x.num))).find((r) => r.g.length === 1);
        if (g && g.g[0].v < 100) out.push({ len: 3, s: 4.6, c: { k: 'n', n: g.g[0].v } });
      }
      if (t.s === 'yana' && nn && XAR[nn.s] && (NEWW[next.s] || /^(bir|bitta)$/.test(next.s))) out.push({ len: 3, s: 4.2, c: { k: 'new' } });
      if (XAR[t.s] && next && next.num && next.num.v >= 1 && next.num.v <= 20 && /^(ga)?$/.test(next.num.suf) && !(nn && (nn.unit || nn.kind || nn.num))) out.push({ len: 2, s: 2.6, c: { k: 'n', n: next.num.v } });
      if (NEWW[t.s] && next && /^royxat/.test(next.s)) out.push({ len: 2, s: 3.2, c: { k: 'new' } });
      if (t.num && t.num.suf === 'nchi' && next && /^(royxat|siga|sига)/.test(next.s)) out.push({ len: 2, s: 3, c: { k: 'n', n: t.num.v } });
      const nchi = /^(.+?)(i?nchi)(si)?ga$/.exec(t.s), son = nchi && (NW[nchi[1]] || NW[nchi[1] + 'i']);          // «ikkinchisiga», «toʻrtinchiga»
      if (son && son.v >= 1 && son.v <= 20) out.push({ len: 1, s: 2.6, c: { k: 'n', n: son.v } });
      if (/^(boshqasiga|keyingisiga|yangisiga|navbatdagisiga)$/.test(t.s)) out.push({ len: 1, s: 2.6, c: { k: 'new' } });
      // tanish mijozlar
      CUS.forEach((c) => {
        let k = 0, got = 0, dat = 0, sc = 0, j = i;
        while (j < toks.length && j - i < 4) {
          const u = toks[j];
          if (u.sep || (u.num && !c.t[k])) break;
          const d = dative(u.s);
          let hit = 0;
          for (let q = k; q < Math.min(c.t.length, k + 2) && !hit; q++) {
            const kk = key(c.t[q]);
            const s1 = u.s === c.t[q] ? 1 : sim(key(u.s), kk), s2 = d ? (d === c.t[q] ? 1 : sim(key(d), kk)) : 0;
            if (Math.max(s1, s2) >= 0.8) { hit = Math.max(s1, s2); if (s2 >= s1 && s2 > 0) dat = 1; k = q + 1; }
          }
          if (hit) { got++; sc += hit; j++; if (dat) break; continue; }
          if (got && u.kin) { j++; sc += 0.3; if (/ga$/.test(u.s)) { dat = 1; break; } continue; }
          break;
        }
        if (!got || (c.t[0] && sim(key(dative(t.s) || t.s), key(c.t[0])) < 0.8 && key(t.s) !== key(c.t[0]))) return;
        if (toks[j] && UCHUN[toks[j].s]) { dat = 1; j++; }
        // «sardor qurilish…» — ikkinchi soʻz mahsulotga ham mos kelishi mumkin, shuning uchun yoʻnalish qoʻshimchasi kerak
        if (dat) out.push({ len: j - i, s: 1.9 + 0.9 * sc, c: { k: 'id', id: c.id, name: c.name } });
        else if (first || (toks[i - 1] && toks[i - 1].sep)) out.push({ len: j - i, s: 0.9 + 0.8 * sc, c: { k: 'id', id: c.id, name: c.name } });
      });
      // ism: «Karimga», «Karim akaga», «Karim aka uchun», «Karimniki», «Karim: ikkita …». Lugʻatda yoʻq ism ham, joy yoki buyum boʻlmasa, xaridor
      if (!t.num && !t.unit && !t.kind && !(t.x && t.s.length < 3)) {
        const nk = /^(.{2,}?)niki$/.exec(t.s), d = dative(t.s) || (nk && isNm(nk[1]) ? nk[1] : null), base = d && (isNm(d) || !isNm(t.s)) ? d : t.s;
        const isName = isNm(base);
        const lx = t.lx && t.lx[0] && t.lx[0].s > 0.9;
        // yozilishi aytilganidek qolsin: «Gʻayrat», «Oʻtkir»
        const cap = (w) => {
          let r = String((toks.parts && t.o && t.o[0] === t.o[1] && toks.parts[t.o[0]]) || '').replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '').replace(/([oOgG])['’‘`ʼʻ]/g, '$1ʻ');
          for (let k = 0; k <= 4 && r.length > 2; k++, r = r.slice(0, -1)) if (fold(r) === w && !/[а-яё]/i.test(r)) return r.charAt(0).toUpperCase() + r.slice(1);
          return w.charAt(0).toUpperCase() + w.slice(1);
        };
        const word = !FILL[t.s] && !XAR[t.s] && base.length >= 3 && !CONN[t.s] && !DEL[t.s] && !SETW[t.s] && !LAST[t.s] && !NEWW[t.s];
        const past = (k, f) => { while (toks[k] && (toks[k].sep || (toks[k].fill && !toks[k].lx))) k++; return f(toks[k]); };
        const opens = (k) => past(k, (u) => !!u && (!!u.num || !!(u.lx && u.lx[0].s > 0.8))), ends = (k) => past(k, (u) => !u);
        const odam = (w) => w.length >= 4 && w.length <= 14 && !lx && !joy(w) && !OQSOZ[t.s] && !OQSOZ[w] && !stems(w).some((q) => forms[q]);
        if ((isName || !lx) && word) {
          if (next && KIN[next.s]) {
            const kb = (/^(.{2,}?)niki$/.exec(next.s) || [])[1] || dative(next.s) || next.s, isD = /(ga|niki)$/.test(next.s) && next.s !== 'toga';
            const uc = nn && UCHUN[nn.s];
            if (isD || uc) out.push({ len: uc ? 3 : 2, s: (isName ? 2.9 : 2.2), c: { k: 'name', name: cap(base) + ' ' + kb } });
            else if (first || (isName && opens(i + 2))) out.push({ len: 2, s: isName ? 1.9 : 1.0, c: { k: 'name', name: cap(base) + ' ' + kb } });
          }
          if (d && isName) out.push({ len: 1, s: 2.5, c: { k: 'name', name: cap(d) } });
          else if (d && odam(d) && (first || opens(i + 1) || ends(i + 1))) out.push({ len: 1, s: first ? 0.9 : 0.7, c: { k: 'name', name: cap(d) } });
          if (next && UCHUN[next.s] && (isName || (odam(base) && (opens(i + 2) || ends(i + 2))))) out.push({ len: 2, s: isName ? 2.5 : 0.9, c: { k: 'name', name: cap(base) } });
          // «Karim ikkita rozetka»: qoʻshimchasiz, faqat tanish ism va undan keyin tovar boshlansa
          if (!d && isName && !lx && t.s !== 'ortiq' && opens(i + 1)) out.push({ len: 1, s: first || toks[i - 1].sep ? 1.3 : 0.7, c: { k: 'name', name: cap(base) } });
        }
      }
      if (!out.length) return null;
      return out;
    }

    // «Karimning roʻyxatiga», «birinchi xaridorning savatiga» → «Karimga», «birinchi xaridorga»
    function egalik(toks) {
      for (let i = 0; i + 1 < toks.length; i++) {
        const t = toks[i], n = toks[i + 1], m = !t.sep && !n.sep && /^(.{2,}?)(ning|ni)$/.exec(t.s), r = m && /^(royxat|savat|hisob|zakaz|buyurtma|chek)(i|iga|ga|iga)?$/.exec(n.s);
        if (!r || (m[2] === 'ni' && !/^i/.test(r[2] || '')) || (t.lx && t.lx[0].s > 0.9) || (!KIN[m[1]] && !XAR[m[1]] && !isNm(m[1]) && (FILL[m[1]] || joy(m[1])))) continue;
        toks.splice(i, 2, { s: m[1] + 'ga', raw: m[1] + 'ga', o: [t.o[0], n.o[1]] });
      }
      return toks;
    }
    // «sement Karimga oʻn qop, Dilshodga besh qop»: tovar bir marta, xaridor va miqdor ketma-ket. Tovarni har xaridorning miqdori oldiga koʻchiramiz
    function ulash(toks) {
      const cust = (i) => { let b = null; (toks[i] && !toks[i].sep && custAt(toks, i, false) || []).forEach((x) => { if (x.s >= 2.2 && (!b || x.s > b.s)) b = x; }); return b ? b.len : 0; };
      const skip = (k) => { while (toks[k] && (toks[k].sep || (toks[k].fill && !toks[k].lx))) k++; return k; };
      for (let i = 1; i < toks.length; i++) {
        const p = toks[i - 1];
        if (p.sep || p.num || p.unit || !p.lx || !cust(i)) continue;
        const L = [];
        let k = i, end = i;
        for (;;) {
          const c = cust(k); let e = k + c;
          if (!c || !toks[e] || !toks[e].num) break;
          while (toks[e] && toks[e].num) e++;
          if (toks[e] && (toks[e].unit || /^(ta|dona)$/.test(toks[e].s))) e++;
          const z = skip(e);
          if (toks[z] && e === z && !toks[z].cmd && !cust(z)) break; // «lampa Karimga ikkita rozetka»: miqdor keyingi tovarniki
          L.push([k, k + c, e]); end = e; k = z;
        }
        if (!L.length) continue;
        let a = -1, bs = 1;
        for (let j = i - 1; j >= 0 && i - j <= 8 && !toks[j].sep && !toks[j].cmd; j--) { const e = evalItem(toks, j, i, null); if (e && e.top[0].q == null && e.s > bs) { bs = e.s; a = j; } }
        if (a < 0) continue;
        const P = toks.slice(a, i), n = toks.slice(0, a);
        L.forEach((x) => n.push(...toks.slice(x[0], x[1]), ...P, ...toks.slice(x[1], x[2]), { s: '|', sep: 1 }));
        const r = n.concat(toks.slice(end)); r.parts = toks.parts;
        return r;
      }
      return toks;
    }

    // ================================================================= 10. Butun gap
    // ================================================================= 10a. Begona gapni oʻtkazmaslik
    // Doʻkonda odamlar yonma-yon gaplashadi: mikrofon hamma gapni eshitadi, roʻyxatga faqat buyurtmaga oʻxshagani yozilsin.
    // Chegaralar 1612 ta begona jumla (FLEURS train va dev) va buyurtma gaplarida tanlangan, FLEURS test da tekshirilgan (test/begona.js).
    const ASK = /^(qancha|qanchadan|qancha turadi|necha|nechpul|nechadan|nechidan|narxi|narx|qanaqa|qanday|qaysi|skolko|bormi|bormikan|boladimi|turadi)$|.{2,}(mi|mikan)$/;
    // katalogda yoʻq narsa deb yozilmaydigan soʻzlar: vaqt, joy, odam, pul va feʼllar («ikki kundan keyin», «besh yuz ming berdim»)
    const VAQT = /^(kun|hafta|oy|yil|soat|minut|daqiqa|sekund|marta|kishi|odam|bola|qavat|uy|kvartira|som|sum|ming|dollar|foiz|protsent|kilometr|bozor|mashina|telefon|nomer|raqam|chi)(lar|im|ing|i|si|ni|ga|da|dan|ning|lik|cha|lardan|larda)*$|.{2,}(dim|ding|dik|dingiz|dilar|aman|yman|amiz|ymiz|asiz|ysiz|adi|ydi|gan|ganman|gin|ngiz)$/;
    function gate(ops, toks, lost) {
      const T = toks.filter((t) => !t.sep), N = T.filter((t) => !t.fill && !t.x && !t.kin && !t.num && !t.unit && !t.kind && !t.cmd).length;
      const f = ops.map((o) => {
        const r = { st: 0, fz: 0, cm: 0, el: 0 };
        ((o.g && o.g.w) || []).forEach((w) => { if (w.inh) r.el = 1; else if (w.lx) { if (w.lx.exact && w.lx[0].s >= 0.97) r.st++; else if (OQSOZ[w.s]) r.cm++; else r.fz++; } });
        return r;
      });
      const cov = N ? f.reduce((a, r) => a + r.st + r.fz, 0) / N : 1, ask = T.some((t) => !t.lx && !t.num && ASK.test(t.s)), nLost = lost.reduce((a, l) => a + (l.j - l.i), 0);
      const item = (o, r) => {
        const g = o.g;
        if (o.op === 'unk') return !g.ws.some((t) => VAQT.test(t.s)) && !g.nchi && o.qty < 1000 && nLost <= 1 && g.u <= 3 && !g.bir && !(o.qty >= 1900 && o.qty < 2100) && g.ws.some((t) => !OQSOZ[t.s]) && (T.length <= 7 || cov >= 0.5);
        if (g.kn && (g.q || (!ask && N <= 3))) return true; // egasi bir marta oʻrgatgan ibora
        if (g.q) {
          if (r.st || r.el) return g.u <= 2 || cov >= 0.5;
          if (r.fz) return !g.u || (g.u === 1 && cov >= 0.25) || (g.u === 2 && cov >= 0.5);
          return !g.u && N <= 2;
        }
        if (ask) return false;
        if (r.st) return (!g.u && cov >= 0.5) || (g.u === 1 && cov >= 0.6 && N <= 3);
        return !!r.fz && !g.u && cov >= 0.75;
      };
      const ok = ops.map((o, i) => {
        if (o.op === 'add' || o.op === 'unk') return item(o, f[i]);
        if (o.op === 'del' || o.op === 'set') return (f[i].st || f[i].fz || f[i].el) && o.g.u <= 1 && (cov >= 0.4 || N <= 2);
        return null;
      });
      const good = ok.some((x) => x === true);
      const res = ops.filter((o, i) => {
        if (ok[i] != null) return ok[i];
        if (o.op === 'cust') return ok.slice(i + 1).some((x) => x === true) || (i === ops.length - 1 && good && nLost <= 1) || (!ok.some((x) => x === false) && nLost <= 1);
        if (o.op === 'more' || o.op === 'setlast') return good || nLost <= 1;
        return nLost <= 1; // oʻchirish va tozalash buyruqlari: atrofida begona soʻz boʻlmasin
      });
      res.forEach((o) => { delete o.g; });
      return { ops: res, rej: ops.length - res.length };
    }

    function parse(text, ctx) {
      ctx = ctx || {};
      const t0 = Date.now();
      let toks = egalik(lex(text));
      // buyruqlar
      for (let i = 0; i < toks.length; i++) {
        const t = toks[i], n = toks[i + 1];
        if (t.sep) continue;
        if (DEL[t.s] || (t.s === 'olib' && n && DEL[n.s]) || (t.s === 'kerak' && n && n.s === 'emas')) {
          let k = 1;
          while (toks[i + k] && !toks[i + k].sep && (DEL2[toks[i + k].s] || DEL[toks[i + k].s] || toks[i + k].s === 'emas')) k++;
          toks.splice(i, k, { s: 'DEL', cmd: 'del' });
        } else if (LAST[t.s]) t.cmd = 'last';
        else if (CLR[t.s]) t.cmd = 'clear';
        else if (ALLW[t.s] && n && (DEL[n.s] || CLR[n.s] || (n.s === 'olib'))) t.cmd = 'all';
        else if (SETW[t.s] && !t.lx) t.cmd = 'set';
      }
      // «5 ta emas 3 ta» — birinchi son bekor
      for (let i = 1; i < toks.length; i++) {
        if (toks[i].s !== 'emas') continue;
        let a = i - 1;
        while (a >= 0 && (toks[a].num || toks[a].unit || toks[a].kind)) a--;
        if (a < i - 1 && toks.slice(i + 1).some((t) => t.num)) { toks.splice(a + 1, i - a); i = a + 1; } else toks[i].fill = 1;
      }
      toks = ulash(toks);
      const n = toks.length, best = new Array(n + 1), back = new Array(n + 1);
      best[0] = 0;
      for (let i = 1; i <= n; i++) best[i] = -1e9;
      const upd = (j, v, b) => { if (v > best[j]) { best[j] = v; back[j] = b; } };
      const firstAt = (i) => { for (let k = i - 1; k >= 0; k--) if (!toks[k].sep && !toks[k].fill) return false; return true; };
      for (let i = 0; i < n; i++) {
        const t = toks[i], v0 = best[i];
        if (v0 < -1e8) continue;
        // tashlab ketish
        let c = t.sep || t.fill ? 0 : t.cmd ? 0 : t.lx ? -1.5 : t.num ? -1.5 : t.unit || t.kind ? -0.8 : t.x ? -0.1 : t.kin ? -0.2 : (toks[i - 1] && toks[i - 1].num) || (toks[i + 1] && toks[i + 1].num) ? -1.6 : -0.7;
        upd(i + 1, v0 + c, { i: i, t: 'skip', lost: c < -0.6 });
        if (t.sep) continue;
        // katalogda yoʻq narsa: «ikkita qalam» — yoʻqolmasin, alohida koʻrsatamiz
        if (t.num || (!t.lx && !t.fill && !t.unit && !t.kind && !t.x && !t.kin && !t.cmd)) {
          let nN = 0, nU = 0, k = i, ph = 0; // ph: 1 — son oldin, 2 — soʻz oldin, 3 — «ikkita qalam», 4 — «qalam ikkita»
          for (; k < Math.min(n, i + 6); k++) {
            const u = toks[k];
            if (u.sep || u.cmd || u.lx || XAR[u.s]) break;
            if (u.num) { if (ph === 3) break; ph = ph === 2 || ph === 4 ? 4 : 1; nN++; } else if (u.unit || u.kind) { /* birlik */ } else if (!u.fill && !u.x && !u.kin && u.s.length > 2) { if (ph === 4) break; ph = ph === 1 || ph === 3 ? 3 : 2; nU++; } else break;
            if (nN && nU && nU <= 3 && (toks[k + 1] === undefined || !toks[k + 1].unit)) upd(k + 1, v0 - 0.9 - 0.25 * nU - 0.1 * nN, { i: i, t: 'unk' });
          }
        }
        // «yana beshta» — oxirgi mahsulotga qoʻshiladi; «uchta qil», «yoʻq, uchta» — oxirgisining miqdori
        {
          const more = t.s === 'yana', no = /^(yoq|net|notogri)$/.test(t.s), la = t.cmd === 'last';
          let k = i + (more || no || la ? 1 : 0);
          while ((more || no || la) && toks[k] && toks[k].sep) k++;
          const run = [];
          while (toks[k] && toks[k].num && run.length < 5) { run.push(Object.assign({ at: k }, toks[k].num)); k++; }
          if (run.length) {
            const g0 = groupings(run)[0];
            if (toks[k] && (toks[k].unit || /^(ta|dona)$/.test(toks[k].s))) k++;
            const setw = toks[k] && toks[k].cmd === 'set';
            if (setw) k++;
            let e = k;
            while (toks[e] && toks[e].fill && !toks[e].lx) e++;
            const end = !toks[e] || toks[e].sep;
            if (g0 && g0.g.length === 1 && end && (more || no || setw)) upd(e, v0 + 0.9, { i: i, t: more ? 'more' : 'setlast', qty: g0.g[0].v });
          }
        }
        const cu = custAt(toks, i, firstAt(i));
        if (cu) cu.forEach((x) => upd(i + x.len, v0 + x.s, { i: i, t: 'cust', c: x.c }));
        if (t.fill && !t.lx) continue;
        let inh = null;
        for (let k = i; k > 0;) { const bk = back[k]; if (!bk) break; if (bk.t === 'item') { if (bk.e.head && bk.e.head.length) inh = { words: bk.e.head, p: bk.e.top[0].p }; break; } if (bk.t === 'cust') break; k = bk.i; }
        // «kabel oʻttiz besh metr, metall diski …»: bitta sonning oʻrtasidan boʻlinmasin
        const pvT = toks[i - 1], bir = pvT && pvT.num && t.num && !pvT.num.suf && groupings([Object.assign({ at: 0 }, pvT.num), Object.assign({ at: 1 }, t.num)]).some((r) => r.g.length === 1);
        const cut = (t.poss && pvT && pvT.lx && !pvT.num ? -2.4 : 0) + (t.unit && t.lx && pvT && pvT.num ? -3 : 0) - (bir ? BIRSON : 0);
        for (let j = i + 1; j <= Math.min(n, i + 16); j++) {
          if (toks[j - 1].sep) continue;
          if (toks[j - 1].cmd) break;
          if (narxIchi(toks, j)) continue;
          let e = evalItem(toks, i, j, null);
          if (inh) { const e2 = evalItem(toks, i, j, inh); if (e2 && e2.ell && (!e || e2.s > e.s)) e = e2; }
          if (!e) continue;
          // miqdorsiz mahsulot faqat gap oxirida, vergul yoki «va» oldida tabiiy
          const nxT = toks[j], open = !nxT || nxT.sep || nxT.cmd || /^(va|bilan|yana|keyin)$/.test(nxT.s);
          const lone = pvT && !pvT.sep && !/^(va|bilan|yana|keyin)$/.test(pvT.s) && back[i] && back[i].t === 'item';
          const v = e.s + cut + (e.top[0].q == null ? (open ? 0 : -1.1) + (lone ? -1 : 0) : 0);
          if (v > -2.2) upd(j, v0 + v, { i: i, t: 'item', e: e, j: j });
        }
      }
      // orqaga qarab yigʻish
      const segs = [];
      for (let j = n; j > 0;) { const b = back[j]; segs.push(Object.assign({ j: j }, b)); j = b.i; }
      segs.reverse();
      const raw = (a, b) => { const o = toks.slice(a, b).filter((t) => !t.sep && t.o).map((t) => t.o); return o.length ? toks.parts.slice(Math.min(...o.map((x) => x[0])), Math.max(...o.map((x) => x[1])) + 1).join(' ').replace(/^[\s.,;:!?«»"]+|[\s.,;:!?«»"]+$/g, '') : ''; };
      const spanOf = (a, b) => { const o = toks.slice(a, b).filter((t) => !t.sep && t.o).map((t) => t.o); return o.length ? [Math.min(...o.map((x) => x[0])), Math.max(...o.map((x) => x[1]))] : null; };
      const ops = [], lost = [];
      let cust = null, prev = ctx.prev && P.find((x) => x.id === ctx.prev);
      const put = (o, g) => { o.sp = spanOf(g.i, g.j); ops.push(o); };
      segs.forEach((g) => {
        if (g.t === 'unk') { const nt = toks.slice(g.i, g.j).filter((t) => t.num).map((t, k) => Object.assign({ at: k }, t.num)); const gr = nt.length ? groupings(nt)[0] : null, ws = toks.slice(g.i, g.j).filter((t) => !t.sep && !t.num && !t.unit && !t.kind && !t.fill); put({ op: 'unk', text: ws.map((t) => bare(t.raw || t.s)).join(' '), qty: gr ? gr.g[0].v : 1, raw: raw(g.i, g.j), key: ws.map((t) => key(bare(t.s))).join(' '), g: { u: ws.length, ws: ws, nchi: nt.some((t) => t.suf === 'nchi'), bir: nt.length === 1 && /^bir$/.test(nt[0].w || (toks.slice(g.i, g.j).find((t) => t.num) || {}).s || '') } }, g); return; }
        if (g.t === 'more') { put({ op: 'more', qty: g.qty }, g); return; }
        if (g.t === 'setlast') { put({ op: 'setlast', qty: g.qty, price: g.price || 0 }, g); return; }
        if (g.t === 'cust') { cust = g.c; put({ op: 'cust', c: g.c }, g); return; }
        if (g.t === 'skip') {
          const t = toks[g.i];
          if (t.cmd) { put({ op: t.cmd }, g); return; }
          if (g.lost && !t.sep) { const l = lost[lost.length - 1]; if (l && l.j === g.i) { l.j = g.j; l.t += ' ' + (t.raw || t.s); if (t.num) l.n = (l.n || 0) + 1; } else lost.push({ i: g.i, j: g.j, t: t.raw || t.s, n: t.num ? 1 : 0, at: ops.length }); }
          return;
        }
        // «yigirmalik truba …, troynik beshta»: noaniq boʻlsa, oldingi mahsulotning turkumi va oʻlchamiga yaqinini tanlaymiz
        if (prev && g.e.top.length > 1 && g.e.top[0].s - g.e.top[1].s < 0.9) {
          const pn = prev.nums.filter((x) => /^(d|dim|mm|inch)$/.test(x.k)).map((x) => x.v);
          // «Karimga sement oʻn qop, Dilshodga sement besh qop»: soʻzlari bir xil mos kelsa, oʻsha tovarning oʻzi
          const mx = g.e.top[0].s, same = g.e.top.find((x) => x.p === prev && mx - x.s <= 0.15);
          let up = 0;
          g.e.top.forEach((x) => { if (x.p === prev || x.p.cat !== prev.cat) return; const b = 0.45 + (x.p.nums.some((y) => /^(d|dim|mm|inch)$/.test(y.k) && pn.indexOf(y.v) >= 0) ? 0.5 : 0); x.s += b; up = Math.max(up, b); });
          if (same) same.s = Math.max(same.s, mx) + up + 0.05;
          g.e.top.sort((x, y) => y.s - x.s);
        }
        const T = g.e.top, a = T[0];
        prev = a.p;
        // noaniq: boshqa mahsulot deyarli bir xil ball olgan
        const alts = T.slice(1).filter((x) => a.s - x.s < 1.1).map((x) => x.p.id);
        const gapS = T[1] ? a.s - T[1].s : 9;
        const conf = gapS >= 0.45 && !g.e.unk.length && a.s > 1.6 ? 'ok' : gapS >= 0.2 && a.s > 1.6 ? 'ok' : 'amb';
        // «oltmish beshta»: 60 lik 5 ta yoki 65 ta — ikkinchi oʻqilishini ham koʻrsatamiz
        const y = (g.e.qa || []).filter((x) => x.q != null && a.q != null && x.q !== a.q && x.p === a.p).sort((x, z) => z.s - x.s)[0];
        const qalt = y && a.s - y.s < 1.6 ? y.q : null;
        put({ op: 'add', pid: a.p.id, qty: a.q, unit: a.p.unit, said: a.u, each: a.each || false, price: a.price || 0, conf: a.flag === 'birlik' ? 'unit' : conf, flag: a.flag, alts: alts, gap: Math.round(gapS * 100) / 100, score: Math.round(a.s * 100) / 100, raw: raw(g.i, g.j), key: a.pk, unk: g.e.unk, qalt: qalt, g: { w: g.e.words, u: g.e.unk.length, q: a.q != null, kn: !!(learned[a.pk] === a.p.id || (learnedW[a.pk.split('|')[0]] || {})[a.p.id]) } }, g);
      });
      // «rozetka va vilkadan ikkitadan» — miqdorsiz oldingilarga ham tarqaladi
      for (let i = 0; i < ops.length; i++) {
        if (ops[i].op !== 'add' || !ops[i].each) continue;
        for (let k = i - 1; k >= 0 && ops[k].op === 'add' && ops[k].qty == null; k--) ops[k].qty = ops[i].qty;
      }
      // buyruqlarni mahsulotga bogʻlash
      const out = [];
      for (let i = 0; i < ops.length; i++) {
        const o = ops[i], nx = ops[i + 1], pv = out[out.length - 1];
        if (o.op === 'del') {
          if (pv && pv.op === 'last') { out[out.length - 1] = { op: 'dellast' }; continue; }
          if (pv && pv.op === 'all') { out[out.length - 1] = { op: 'clear' }; continue; }
          if (pv && pv.op === 'add') { pv.op = 'del'; continue; }
          out.push({ op: 'dellast' }); continue;
        }
        if (o.op === 'set') { if (pv && pv.op === 'add' && pv.qty != null) pv.op = 'set'; continue; }
        if (o.op === 'last') { if (nx && nx.op === 'del') out.push(o); continue; }
        if (o.op === 'all') { if (nx && (nx.op === 'del' || nx.op === 'clear')) out.push(o); continue; }
        if (o.op === 'clear') { if (pv && pv.op === 'all') out.pop(); out.push({ op: 'clear' }); continue; }
        if (o.op === 'add' && o.qty == null) { o.qty = 1; o.noqty = 1; }
        out.push(o);
      }
      // pauzadan keyingi gap shu gapning davomimi (session): oxirgi mahsulot, ochiq qolgan son, faqat sondan iborat gap
      const li = out.filter((o) => o.op === 'add' || o.op === 'unk' || o.op === 'set' || o.op === 'del'), z = li[li.length - 1], real = toks.filter((t) => !t.sep && !t.fill && !t.x && !t.kin && t.cmd !== 'set');
      const qt = (t) => t.num || t.unit || t.kind, isLost = (t) => { const i = toks.indexOf(t); return lost.some((l) => l.i <= i && l.j > i); };
      const more = { items: li.length, last: z ? { pid: z.pid || '', noqty: !!z.noqty, said: z.said || '', qty: z.qty } : null, lostN: lost.reduce((a, l) => a + (l.j - l.i), 0), lead: !!real.length && isLost(real[0]), pure: !!real.length && real.every(qt), num: real.some((t) => t.num), lik: real.some((t) => t.num && t.num.suf === 'lik'), unit: !!real.length && !!real[0].unit, dang: -1 };
      for (let k = real.length - 1; k >= 0 && qt(real[k]) && isLost(real[k]); k--) if (real[k].num && real[k].num.suf !== 'nchi') more.dang = real[k].o[0];
      const G = gate(out, toks, lost);
      // «oʻn qop sement Karimga yoz»: yagona xaridor gap oxirida aytilgan. 2 — «yoz» bor, 1 — yoʻq
      const cs = G.ops.filter((o) => o.op === 'cust'), oxir = cs.length === 1 && G.ops[G.ops.length - 1] === cs[0] && G.ops.some((o) => o.op === 'add' || o.op === 'unk') ? (toks.some((t) => /^(yoz|qosh|kirit|tushir)/.test(t.s)) ? 2 : 1) : 0;
      return { oxir: oxir, more: more, ops: G.ops, rej: G.rej, lost: lost.filter((l) => l.n || l.t.length > 3).map((l) => l.t), score: Math.round(best[n] * 100) / 100, ms: Date.now() - t0, toks: toks };
    }

    return { parse: parse, lookup: lookup, setCustomers: setCustomers, learn: learn, learned: learned, P: P, idf: idf, lex: lex, prod: (id) => P.find((p) => p.id === id) };
  }

  // ================================================================= 11. Roʻyxatlar (bir nechta xaridor birdaniga)
  // S: {lists:[{id,name,cid,items:[{n,pid,name,qty,price,conf,flag,alts,qalt,raw,key}]}], cur, seq, n, undo:[]}
  function newState() { return { lists: [{ id: 1, name: '1-xaridor', cid: '', items: [] }], cur: 1, seq: 1, n: 0, undo: [] }; }
  function listOf(S, c, seen) {
    // «N-xaridor» dagi N — roʻyxatning ekranda koʻrinib turgan raqami. Telefonda u sotilganidan keyin ham oʻsib boradi: «Xaridor 6»
    const oxir = Math.max(0, ...S.lists.map((l) => +(/^(\d+)-xaridor$/.exec(l.name) || [])[1] || 0));
    const add = (name, cid) => { const id = ++S.seq; const l = { id: id, name: name || Math.max(id, oxir + 1) + '-xaridor', cid: cid || '', items: [] }; S.lists.push(l); return l; };
    const cur = S.lists.find((l) => l.id === S.cur) || S.lists[0];
    if (!c) return cur;
    const reuse = (name, cid) => { // boʻsh va nomsiz roʻyxat ochiq turgan boʻlsa, oʻshani ishlatamiz
      if (cur && !cur.items.length && !cur.cid && /-xaridor$/.test(cur.name)) { cur.name = name; cur.cid = cid || ''; return cur; }
      return add(name, cid);
    };
    if (c.k === 'id') return S.lists.find((l) => l.cid === c.id) || reuse(c.name, c.id);
    if (c.k === 'name') {
      const ism = (n) => key(fold(n).split(' ').filter((w, i) => !i || !KIN[w]).join(' ')), same = S.lists.filter((l) => ism(l.name) === ism(c.name));
      return S.lists.find((l) => key(fold(l.name)) === key(fold(c.name))) || (same.length === 1 ? same[0] : null) || reuse(c.name, ''); // «Karim aka» va «Karim» bitta odam
    }
    if (c.k === 'new') return cur && !cur.items.length && !cur.cid && S.lists.length > 1 ? cur : (!cur || cur.items.length || cur.cid ? add() : cur);
    if (c.k === 'prev') { const i = S.lists.indexOf(cur); return S.lists[Math.max(0, i - 1)]; }
    if (c.k === 'n') { // avval koʻrinib turgan raqami, keyin ochilish tartibi
      const z = S.lists.find((l) => l.name === c.n + '-xaridor') || S.lists[c.n - 1]; if (z) return z;
      if (c.n === oxir + 1 || c.n > S.lists.length + 3) return add(); // «sakkizinchi xaridorga», ekranda ikkita roʻyxat: oltita boʻshi ochilmasin
      while (S.lists.length < c.n) add();
      return S.lists[c.n - 1];
    }
    return cur;
  }
  // R.ops ni roʻyxatlarga qoʻllaydi; qaytaradi: [{l, i, op}] — qaysi roʻyxatning qaysi satri oʻzgargani (yangi satrni ajratib koʻrsatish uchun)
  function apply(S, R, priceOf) {
    const before = JSON.stringify({ lists: S.lists, cur: S.cur, seq: S.seq, n: S.n });
    const ch = [], r3 = (v) => Math.round(v * 1000) / 1000;
    const push = (l, o, qty) => {
      const x = { n: (S.n = (S.n || 0) + 1), pid: o.pid || '', name: o.pid ? '' : o.text, qty: r3(qty), price: o.price || (o.pid && priceOf ? priceOf(o.pid) : 0), conf: o.pid ? (o.noqty ? 'qty' : o.conf) : 'unk', flag: o.flag || '', alts: o.alts || [], qalt: o.qalt || null, raw: o.raw || o.text || '', key: o.key || '' };
      l.items.push(x); return x;
    };
    const near = (l, o) => { let k = l.items.findIndex((x) => x.pid && x.pid === o.pid); if (k < 0) k = l.items.findIndex((x) => x.pid && (o.alts || []).indexOf(x.pid) >= 0); return k; };
    // gap xaridor bilan tugasa, tovarlar shu xaridorga. moved — oldin boshqa xaridor ochiq edi: tez davom etilsa, session qayta oʻqiydi
    const cur = S.lists.find((l) => l.id === S.cur) || S.lists[0];
    R.moved = R.oxir === 1 && !!cur && !!(cur.items.length || cur.cid || !/-xaridor$/.test(cur.name));
    (R.oxir ? R.ops.slice(-1).concat(R.ops.slice(0, -1)) : R.ops).forEach((o) => {
      if (o.op === 'cust') { const c = listOf(S, o.c); S.cur = c.id; ch.push({ l: c.id, op: 'cust' }); return; }
      const l = listOf(S, null);
      if (o.op === 'add') {
        const x = l.items.find((y) => y.pid === o.pid);
        if (x) { x.qty = r3(x.qty + o.qty); if (o.price) x.price = o.price; x.raw = o.raw; ch.push({ l: l.id, n: x.n, op: 'more', by: o.qty }); } else ch.push({ l: l.id, n: push(l, o, o.qty).n, op: 'add' });
      } else if (o.op === 'unk') ch.push({ l: l.id, n: push(l, o, o.qty).n, op: 'unk' });
      else if (o.op === 'set') {
        const k = near(l, o);
        if (k >= 0) { l.items[k].qty = r3(o.qty); if (o.price) l.items[k].price = o.price; ch.push({ l: l.id, n: l.items[k].n, op: 'set' }); } else ch.push({ l: l.id, n: push(l, o, o.qty).n, op: 'add' });
      } else if (o.op === 'del') {
        const k = near(l, o);
        if (k >= 0) { ch.push({ l: l.id, n: 0, op: 'del', what: l.items[k] }); l.items.splice(k, 1); }
      } else if (o.op === 'more' || o.op === 'setlast') {
        const x = l.items[l.items.length - 1];
        if (x) { x.qty = r3(o.op === 'more' ? x.qty + o.qty : o.qty); if (x.conf === 'qty') x.conf = 'ok'; ch.push({ l: l.id, n: x.n, op: o.op === 'more' ? 'more' : 'set', by: o.qty }); }
      } else if (o.op === 'dellast') { const x = l.items.pop(); if (x) ch.push({ l: l.id, n: 0, op: 'del', what: x }); } else if (o.op === 'clear') { if (l.items.length) ch.push({ l: l.id, n: 0, op: 'clear' }); l.items = []; }
    });
    if (ch.length) { S.undo.push(before); if (S.undo.length > 40) S.undo.shift(); }
    return ch;
  }
  function undo(S) { const u = S.undo.pop(); if (!u) return false; const o = JSON.parse(u); S.lists = o.lists; S.cur = o.cur; S.seq = o.seq; S.n = o.n; return true; }

  // ================================================================= 12. Pauza bilan aytilgan gaplar
  // Odam oʻylab gapiradi: «sement … oʻn qop». Nutq dvigateli pauzada gapni boʻladi, shuning uchun yangi gap oldingisining davomimi, shu yerda tekshiriladi.
  // say() gapni roʻyxatga yozadi: davomi boʻlsa, oldingi gapning yozuvi qaytarib olinib, ikkalasi birga oʻqiladi. Tekshiruvi: test/pauza.js
  function session(E, priceOf) {
    const DAVOM = 9000, SON = 25000, MARJA = 0.3; // ms: gap boʻlagini va faqat miqdorni kutish; birga oʻqish shuncha ball yaxshi boʻlsa, gap bitta
    let tail = null, bit = null; // tail — roʻyxatga yozilgan yoki soni ochiq qolgan oxirgi gap; bit — hech narsa bermagan qisqa gap («rezina …», «Karim …»)
    const sig = (S) => S.cur + '|' + JSON.stringify(S.lists), nParts = (t) => String(t).trim().split(/\s+/).length;
    const lastPid = (S) => { const l = S.lists.find((x) => x.id === S.cur) || S.lists[0], x = l && l.items[l.items.length - 1]; return x ? x.pid : ''; };
    const cat = (id) => { const p = id && E.prod(id); return p ? p.cat : ''; };
    const best = (alts, f) => { let b = null; alts.slice(0, 5).forEach((a, i) => { const R = f(a.t); if (!R) return; const v = R.score - 0.4 * i; if (!b || v > b.v + (i ? 0.3 : 0)) b = { v: v, R: R, t: a.t, i: i }; }); return b; };
    // ctx — faqat maʼno uchun oldingi gap: «yigirmalik truba oʻttiz metr», keyin «yigirma beshlikdan oʻn metr»
    function read(ctx, t, prev) {
      if (!ctx) return E.parse(t, { prev: prev });
      const R = E.parse(ctx.replace(/[\s.,;:!?]+$/, '') + ', ' + t, { prev: prev }), B = nParts(ctx), A = E.parse(t, { prev: prev }).more, C = E.parse(ctx, { prev: prev }), ops = R.ops.filter((o) => o.sp && o.sp[0] >= B);
      ops.forEach((o) => { o.sp = [o.sp[0] - B, o.sp[1] - B]; });
      return Object.assign({}, R, { ops: ops, score: R.score - C.score, more: Object.assign({}, A, { items: R.more.items - C.more.items, last: R.more.items > C.more.items ? R.more.last : null, lostN: R.more.lostN - C.more.lostN, dang: R.more.dang >= B ? R.more.dang - B : -1 }) });
    }
    function joins(o, R1, RJ, gap) {
      const T = o.R, B = nParts(o.t), m1 = R1.more, mj = RJ.more, tl = T.more.last, X = RJ.ops.find((q) => q.sp && q.sp[0] < B && q.sp[1] >= B);
      if (T.moved && gap <= 5000) { const f = R1.ops[0]; if (f && (f.op === 'add' || f.op === 'unk') && !R1.oxir) return true; } // «… Karimga … ikkita rozetka»
      const lostS = T.more.lostN + m1.lostN, less = mj.lostN < lostS, better = mj.lostN <= lostS && RJ.score > T.score + R1.score + MARJA;
      if (o === bit) return !!X && less && better && gap <= DAVOM;                                                            // «rezina … perchatka oʻnta», «Karim … akaga»
      if (!X) return !!tl && tl.noqty && gap <= DAVOM && !!tl.pid && RJ.ops.some((q) => q.sp && q.sp[1] < B && q.pid === tl.pid && !q.noqty); // «rozetka … va vilkadan beshtadan»
      const f1 = R1.ops.find((q) => q.op === 'add' || q.op === 'unk'), item = X.op !== 'cust';
      if (item && T.more.dang < 0 && m1.pure) {
        if (tl && tl.noqty) return gap <= SON;                                                                        // «sement … oʻn qop»
        if (!tl || gap > DAVOM) return false;
        if (!m1.num) return !tl.said && mj.items === T.more.items;                                                    // «mix ikki … kilo»
        if (mj.items > T.more.items) return better;                                                                   // «silikon oq ikkita shaffof … uchta»
        return less && !(m1.lik && T.more.lik) && (better || (m1.lik ? X.qty === tl.qty : !X.noqty));                 // «avtomat ikkita … oʻn oltilik», «samorez ellik … birlik ikki kilo»
      }
      if (gap > DAVOM) return false;
      if (item && T.more.dang >= 0 && less && !X.noqty && (!f1 || f1.noqty)) return true;                             // «besh … rulon mineral paxta»
      if (better || (item && !o.ctx && RJ.toks.some((t) => t.lx && t.o[0] < B && t.o[1] >= B))) return true;           // «ikki yarimdan yuz metr yoz, uchga … bir yarimdan», «gips … karton»
      if (!item || !tl || !X.pid || mj.items >= T.more.items + m1.items) return false;
      if (tl.noqty) return X.pid === tl.pid || (!!f1 && (X.pid === f1.pid || cat(X.pid) === cat(f1.pid)));            // «kabel … vvg uchga ikki yarim»
      return m1.unit && !tl.said && X.pid === tl.pid;                                                                 // «rotband oʻn beshta … qop, gruntovka ikkita»
    }

    // mode: yangi — alohida gap, davom — oldingi gapga qoʻshiladi, ctx — oldingi mahsulot nazarda tutilgan
    function plan(S, alts, now) {
      const prev = lastPid(S), one = best(alts, (t) => E.parse(t, { prev: prev }));
      if (!one) return { b: null, mode: 'yangi' };
      const L = [bit, tail].filter((o) => o && o.sig === sig(S)); // roʻyxat qoʻlda oʻzgartirilgan boʻlsa, oldingi gapga qaytilmaydi
      for (let k = 0; k < L.length; k++) {
        const o = L[k], b = best(alts, (t) => { const RJ = read(o.ctx, o.t + ' ' + t, o.prev); return joins(o, E.parse(t, { prev: prev }), RJ, now - o.at) ? RJ : null; });
        if (b) return { b: b, mode: 'davom', o: o };
      }
      const o = L.find((x) => x === tail), tl = o && o.R.more.last, m = one.R.more, f1 = one.R.ops.find((q) => q.op === 'add' || q.op === 'unk');
      if (!tl) return { b: one, mode: 'yangi' };
      // «sement oʻn qop … oʻn besh qop»: «qop» mahsuloti emas, sementning miqdori tuzatilyapti
      const tp = E.prod(tl.pid), un = tp && UN[fold(tp.unit)];
      if (m.pure && f1 && un && f1.pid !== tl.pid && o.R.more.dang < 0 && now - o.at <= SON && one.R.toks.some((t) => t.unit === un)) return { b: Object.assign({}, one, { R: Object.assign({}, one.R, { ops: [{ op: 'setlast', qty: f1.qty, price: 0, sp: f1.sp }] }) }), mode: 'yangi' };
      if (now - o.at <= DAVOM && m.lostN && (m.lead || !m.items)) {
        const ctx = o.ctx || o.t, c = best(alts, (t) => { const R = read(ctx, t, o.prev), a = R.ops.filter((q) => q.op === 'add'); return a.length && !a[a.length - 1].noqty && a[0].sp[0] <= 1 && R.more.lostN < m.lostN ? R : null; });
        if (c) return { b: c, mode: 'ctx', ctx: ctx };
      }
      return { b: one, mode: 'yangi' };
    }
    function say(S, alts, now) {
      now = now || Date.now();
      const p = plan(S, alts, now), b = p.b, o = p.o;
      if (!b) return { b: { t: '', R: { ops: [] }, i: 0 }, ch: [], mode: 'yangi', t: '' };
      const prev = o ? o.prev : lastPid(S), t = o ? o.t + ' ' + b.t : b.t;
      if (o && o.push) undo(S);
      const ch = apply(S, b.R, priceOf), m = b.R.more, g = sig(S), mk = (q) => Object.assign({ t: t, ctx: '', R: b.R, prev: prev, push: ch.length > 0, sig: g, at: now }, q);
      const old = tail && tail.sig === g && !ch.length && !o && now - tail.at <= DAVOM ? tail : null;
      if (o === undefined && old && m.pure && old.R.more.dang >= 0) tail = mk({ t: old.t + ' ' + t, ctx: old.ctx, R: read(old.ctx, old.t + ' ' + t, old.prev), prev: old.prev, push: old.push }); // «yigirma … beshta … rozetka»
      else if (b.R.ops.length || m.items || m.dang >= 0 || m.pure) tail = mk({ ctx: p.mode === 'ctx' ? p.ctx : o ? o.ctx : old && old.R.more.last ? old.ctx || old.t : '' });
      else { bit = nParts(t) <= 5 ? mk({}) : null; return { b: b, ch: ch, mode: p.mode, t: t }; } // begona gap oldingisini unuttirmaydi: «sement … (gap-soʻz) … oʻn qop»
      bit = null;
      return { b: b, ch: ch, mode: p.mode, t: t };
    }
    const peek = (S, t, now) => { const p = plan(S, [{ t: t }], now || Date.now()); return { ops: p.b ? p.b.R.ops : [], t: p.o ? p.o.t + ' ' + t : t }; };
    return { say: say, peek: peek, reset: () => { tail = bit = null; } };
  }

  return { session: session, build: build, fold: fold, key: key, sim: sim, numTok: numTok, groupings: groupings, newState: newState, apply: apply, undo: undo, UN: UN };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = QOV;
/*qo-ovoz:end*/
