<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ATTESTATSIYA AI PRO</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>

<style>
:root{
--bg:#080f1e;
--panel:#111d32;
--card:#192944;
--blue:#3679f6;
--text:#f1f5ff;
--muted:#a9b8d0;
--green:#16a579;
}
*{box-sizing:border-box}
body{
margin:0;
background:var(--bg);
color:var(--text);
font-family:Arial,sans-serif;
}
header{
padding:24px 16px;
background:linear-gradient(135deg,#102b60,#522c91);
text-align:center;
}
header h1{margin:0;font-size:23px}
header p{color:#d4e2ff;font-size:13px}
.container{max-width:900px;margin:auto;padding:15px}
.panel{display:none}
.panel.active{display:block}
.grid{
display:grid;
grid-template-columns:repeat(2,1fr);
gap:12px;
}
.card{
background:var(--panel);
border:1px solid #293d5d;
border-radius:14px;
padding:16px;
margin-bottom:12px;
}
.menu-card{
background:linear-gradient(145deg,#192c4b,#111d32);
border:1px solid #30466a;
border-radius:15px;
padding:17px;
}
.menu-card h3{margin:0 0 8px}
.menu-card p{font-size:13px;color:var(--muted);min-height:30px}
button{
background:var(--blue);
color:white;
border:0;
padding:12px 15px;
border-radius:9px;
font-size:14px;
cursor:pointer;
}
button:active{opacity:.8}
.menu-card button{width:100%}
.back{background:#35465f;margin-bottom:12px}
h2{color:#91baff}
h3{color:#b8d2ff}
.muted{color:var(--muted);font-size:13px}
.search{
width:100%;
padding:14px;
background:#14223a;
border:1px solid #354b6c;
border-radius:10px;
color:white;
margin:10px 0 15px;
}
.topic{
background:var(--card);
padding:15px;
border-radius:11px;
margin:10px 0;
border:1px solid #2b4265;
cursor:pointer;
}
.topic-content{
display:none;
background:#101b2e;
padding:16px;
border-radius:10px;
line-height:1.7;
margin-bottom:12px;
}
.topic-content p{color:#dbe5f5}
.topic-content li{margin-bottom:7px}
.tag{
display:inline-block;
background:#203c69;
padding:5px 9px;
border-radius:20px;
font-size:11px;
margin:3px;
}
button.option{
display:block;
width:100%;
text-align:left;
background:#20304b;
margin:8px 0;
}
button.option.selected{background:#126a54}
button.option.correct{background:#087a50}
button.option.wrong{background:#9b303b}
#timer{font-size:23px;color:#facc15;font-weight:bold}
.progress{
height:7px;
background:#293b56;
border-radius:10px;
overflow:hidden;
margin:10px 0;
}
.progress div{height:100%;background:#3984ff;width:0}
footer{text-align:center;color:#71839f;padding:25px;font-size:12px}
@media(max-width:550px){
.grid{grid-template-columns:1fr}
}
</style>
</head>

<body>

<header>
<h1>🧠 ATTESTATSIYA AI PRO</h1>
<p>Psixologlar uchun bilim, tayyorgarlik va nazorat platformasi</p>
</header>

<div class="container">

<!-- BOSH SAHIFA -->
<section id="home" class="panel active">

<div class="card">
<h2>Assalomu alaykum!</h2>
<p>Attestatsiyaga tayyorgarlik platformasiga xush kelibsiz.</p>
<p class="muted">Nazariy bilimlarni o‘rganing, test ishlang va natijalaringizni kuzating.</p>
</div>

<input class="search" id="globalSearch" placeholder="🔎 Mavzularni qidirish..." oninput="searchTopics()">

<div class="grid">

<div class="menu-card">
<h3>🧠 Psixologiya</h3>
<p>Umumiy, yosh davrlari, shaxs va psixodiagnostika.</p>
<button onclick="openPage('psych')">O‘rganish</button>
</div>

<div class="menu-card">
<h3>📚 Pedagogika</h3>
<p>Ta’lim, tarbiya, metodlar va pedagogik mahorat.</p>
<button onclick="openPage('ped')">O‘rganish</button>
</div>

<div class="menu-card">
<h3>📋 Kasbiy standart</h3>
<p>Psixologning kasbiy faoliyati va vazifalari.</p>
<button onclick="openPage('standard')">O‘rganish</button>
</div>

<div class="menu-card">
<h3>📝 Attestatsiya testlari</h3>
<p>Bilimingizni sinab ko‘ring.</p>
<button onclick="startTest()">Testni boshlash</button>
</div>

<div class="menu-card">
<h3>📊 Natijalar</h3>
<p>Oldingi test natijalaringiz.</p>
<button onclick="showHistory()">Natijalarni ko‘rish</button>
</div>

<div class="menu-card">
<h3>👤 Profil</h3>
<p>Telegram hisobingiz ma’lumotlari.</p>
<button onclick="openPage('profile')">Profilga kirish</button>
</div>

</div>
</section>

<!-- PSIXOLOGIYA -->
<section id="psych" class="panel">
<button class="back" onclick="home()">← Bosh sahifa</button>
<h2>🧠 PSIXOLOGIYA</h2>
<p class="muted">Nazariy bilimlar majmuasi</p>
<div id="psychTopics"></div>
</section>

<!-- PEDAGOGIKA -->
<section id="ped" class="panel">
<button class="back" onclick="home()">← Bosh sahifa</button>
<h2>📚 PEDAGOGIKA</h2>
<p class="muted">Pedagogik bilimlar va ta’lim-tarbiya nazariyasi</p>
<div id="pedTopics"></div>
</section>

<!-- KASBIY STANDART -->
<section id="standard" class="panel">
<button class="back" onclick="home()">← Bosh sahifa</button>
<h2>📋 KASBIY STANDART</h2>
<p class="muted">Maktab psixologining kasbiy faoliyati</p>
<div id="standardTopics"></div>
</section>

<!-- QIDIRUV -->
<section id="searchPage" class="panel">
<button class="back" onclick="home()">← Bosh sahifa</button>
<h2>🔎 Qidiruv natijalari</h2>
<div id="searchResults"></div>
</section>

<!-- TEST -->
<section id="test" class="panel">
<button class="back" onclick="home()">← Chiqish</button>
<h2>📝 ATTESTATSIYA TESTI</h2>
<div id="timer">60:00</div>
<div class="progress"><div id="progressBar"></div></div>
<p id="questionNumber"></p>
<h3 id="questionText"></h3>
<div id="options"></div>
<button onclick="previousQuestion()">⬅ Oldingi</button>
<button onclick="nextQuestion()">Keyingi ➡</button>
<br>
<button onclick="finishTest()" style="background:#12845d">Testni yakunlash</button>
</section>

<!-- NATIJA -->
<section id="result" class="panel">
<h2>📊 TEST NATIJASI</h2>
<div class="card">
<h2 id="resultScore"></h2>
<h3 id="resultPercent"></h3>
<p id="resultMessage"></p>
</div>
<button onclick="showReview()">Javoblarni ko‘rish</button>
<button onclick="home()">Bosh sahifa</button>
</section>

<!-- TAHLIL -->
<section id="review" class="panel">
<button class="back" onclick="openPage('result')">← Natijaga qaytish</button>
<h2>Javoblar tahlili</h2>
<div id="reviewList"></div>
</section>

<!-- TARIX -->
<section id="history" class="panel">
<button class="back" onclick="home()">← Bosh sahifa</button>
<h2>📊 NATIJALAR TARIXI</h2>
<div id="historyList"></div>
</section>

<!-- PROFIL -->
<section id="profile" class="panel">
<button class="back" onclick="home()">← Bosh sahifa</button>
<h2>👤 MENING PROFILIM</h2>
<div class="card">
<h3 id="profileName">Foydalanuvchi</h3>
<p id="profileId" class="muted"></p>
<p id="profileUsername" class="muted"></p>
</div>
</section>

</div>

<footer>ATTESTATSIYA AI PRO • Ta’lim va rivojlanish platformasi</footer>

<script>

/* =========================
   TELEGRAM
========================= */

const tg=window.Telegram?.WebApp;
if(tg){
tg.ready();
tg.expand();
}

/* =========================
   SAHIFA BOSHQARUVI
========================= */

function openPage(id){
document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
document.getElementById(id).classList.add('active');
if(id==='profile')loadProfile();
}

function home(){openPage('home')}

function toggleTopic(id){
let el=document.getElementById(id);
el.style.display=el.style.display==='block'?'none':'block';
}

/* =========================
   PSIXOLOGIYA MA’LUMOTLARI
========================= */

const psychData=[

{
title:"1. UMUMIY PSIXOLOGIYA",
text:`
<h3>Psixologiya fanining predmeti</h3>
<p>Psixologiya — psixika va psixik hodisalarning vujudga kelishi, rivojlanishi hamda faoliyat ko‘rsatish qonuniyatlarini o‘rganuvchi fan.</p>
<h3>Asosiy tushunchalar</h3>
<ul>
<li><b>Psixika:</b> borliqning miya tomonidan aks ettirilishi.</li>
<li><b>Ong:</b> insonning voqelikni anglash va o‘z faoliyatini boshqarish qobiliyati.</li>
<li><b>Faoliyat:</b> ehtiyoj va motivlar bilan boshqariladigan maqsadli jarayon.</li>
<li><b>Muloqot:</b> insonlar o‘rtasida axborot, fikr va hissiyot almashish jarayoni.</li>
</ul>
<h3>Psixik hodisalar</h3>
<p><b>Psixik jarayonlar:</b> sezgi, idrok, diqqat, xotira, tafakkur, xayol, nutq.</p>
<p><b>Psixik holatlar:</b> kayfiyat, stress, affekt, ruhiy zo‘riqish.</p>
<p><b>Psixik xususiyatlar:</b> temperament, xarakter, qobiliyat.</p>
<h3>Psixologiya metodlari</h3>
<ul>
<li>Kuzatish</li><li>Eksperiment</li><li>Suhbat</li><li>Test</li><li>Anketa</li><li>Faoliyat mahsulini tahlil qilish</li>
</ul>
<h3>Olimlar</h3>
<p><b>V. Vundt</b> — eksperimental psixologiya rivojiga asos solgan olimlardan biri.</p>
<p><b>I.M. Sechenov</b> — reflektor faoliyat haqidagi qarashlari bilan tanilgan.</p>
<p><b>I.P. Pavlov</b> — shartli reflekslar ta’limoti.</p>
<p><b>S.L. Rubinshteyn</b> — ong va faoliyat birligi tamoyili.</p>
`
},

{
title:"2. BILISH JARAYONLARI",
text:`
<h3>Sezgi</h3>
<p>Sezgi — narsa va hodisalarning alohida xususiyatlarini sezgi a’zolari orqali aks ettirish jarayoni.</p>
<p>Sezgilar: ko‘rish, eshitish, hid bilish, ta’m bilish, teri-tuyush, harakat va muvozanat sezgilari.</p>
<h3>Idrok</h3>
<p>Idrok — narsa va hodisalarni yaxlit holda aks ettirish jarayoni.</p>
<p>Idrokning xususiyatlari: predmetlilik, yaxlitlik, konstantlik, ma’nolilik, tanlovchanlik.</p>
<h3>Diqqat</h3>
<p>Diqqat — ongning muayyan obyektga yo‘naltirilishi va jamlanishi.</p>
<p>Diqqat turlari: ixtiyorsiz, ixtiyoriy, ixtiyoriydan keyingi.</p>
<p>Xususiyatlari: hajm, barqarorlik, ko‘chish, taqsimlanish, jamlanish.</p>
<h3>Xotira</h3>
<p>Xotira — ma’lumotni esda olib qolish, saqlash, esga tushirish va unutish jarayoni.</p>
<p>Turlari: obrazli, so‘z-mantiqiy, harakat, emotsional; qisqa muddatli va uzoq muddatli.</p>
<h3>Tafakkur</h3>
<p>Tafakkur — voqelikni umumlashtirilgan va bilvosita aks ettirish jarayoni.</p>
<p>Amallari: analiz, sintez, taqqoslash, umumlashtirish, abstraksiyalash, konkretlashtirish.</p>
<h3>Xayol</h3>
<p>Xayol — avvalgi tajriba asosida yangi obrazlar yaratish jarayoni.</p>
<p>Turlari: ixtiyoriy, ixtiyorsiz, qayta tiklovchi va ijodiy xayol.</p>
`
},

{
title:"3. SHAXS PSIXOLOGIYASI",
text:`
<h3>Shaxs tushunchasi</h3>
<p>Shaxs — ijtimoiy munosabatlar va ongli faoliyat subyekti sifatida shakllangan inson.</p>
<p><b>Individ:</b> inson zotining alohida vakili.</p>
<p><b>Individuallik:</b> insonning o‘ziga xos psixologik xususiyatlari.</p>
<h3>Temperament</h3>
<p>Temperament — psixik faoliyatning dinamik xususiyatlari.</p>
<ul>
<li><b>Sangvinik:</b> faol, kirishimli, tez moslashuvchan.</li>
<li><b>Xolerik:</b> jo‘shqin, tez ta’sirlanuvchan, kuchli emotsional.</li>
<li><b>Flegmatik:</b> vazmin, bosiq, barqaror.</li>
<li><b>Melanxolik:</b> sezgir, ta’sirchan, ichki kechinmalari kuchli.</li>
</ul>
<h3>Xarakter</h3>
<p>Xarakter — shaxsning munosabatlari va xulq-atvorida namoyon bo‘ladigan barqaror xususiyatlar majmui.</p>
<h3>Qobiliyat</h3>
<p>Qobiliyat — faoliyatni muvaffaqiyatli bajarishga yordam beradigan individual xususiyat.</p>
<p>Qobiliyatlar umumiy va maxsus turlarga ajratiladi.</p>
<h3>Motiv va ehtiyoj</h3>
<p>Ehtiyoj — insonning muayyan narsaga bo‘lgan zarurati.</p>
<p>Motiv — faoliyatni boshlash va yo‘naltirishga undovchi sabab.</p>
`
},

{
title:"4. YOSH DAVRLARI PSIXOLOGIYASI",
text:`
<h3>Ontogenez</h3>
<p>Ontogenez — insonning tug‘ilishidan umrining oxirigacha bo‘lgan individual rivojlanish jarayoni.</p>
<h3>Asosiy yosh davrlari</h3>
<ul>
<li>Chaqaloqlik davri</li>
<li>Go‘daklik davri</li>
<li>Ilk bolalik davri</li>
<li>Maktabgacha yosh davri</li>
<li>Kichik maktab yoshi</li>
<li>O‘smirlik davri</li>
<li>O‘spirinlik davri</li>
<li>Yetuklik davri</li>
<li>Keksalik davri</li>
</ul>
<h3>Rivojlanish nazariyalari</h3>
<p><b>L.S. Vigotskiy:</b> madaniy-tarixiy rivojlanish nazariyasi va yaqin rivojlanish zonasi.</p>
<p><b>J. Piaje:</b> kognitiv rivojlanish bosqichlari.</p>
<p><b>E. Erikson:</b> psixososial rivojlanish bosqichlari.</p>
<p><b>Z. Freyd:</b> psixoseksual rivojlanish nazariyasi.</p>
<h3>O‘smirlik xususiyatlari</h3>
<p>O‘zligini anglash, mustaqillikka intilish, tengdoshlar bilan muloqotning ahamiyati ortishi va kasbiy qiziqishlarning shakllanishi kuzatiladi.</p>
<h3>Yosh davri inqirozlari</h3>
<p>Inqiroz — rivojlanish jarayonidagi sifat o‘zgarishlari bilan bog‘liq murakkab davr.</p>
`
},

{
title:"5. PEDAGOGIK PSIXOLOGIYA",
text:`
<h3>Pedagogik psixologiya</h3>
<p>Ta’lim-tarbiya jarayonida psixik rivojlanish qonuniyatlarini o‘rganuvchi soha.</p>
<h3>Ta’lim psixologiyasi</h3>
<p>Bilim, ko‘nikma va malakalarni egallash, o‘quv motivatsiyasi va o‘quv faoliyati qonuniyatlarini o‘rganadi.</p>
<h3>Tarbiya psixologiyasi</h3>
<p>Shaxsning axloqiy, ijtimoiy va irodaviy sifatlarini shakllantirish jarayonlarini o‘rganadi.</p>
<h3>Pedagogik muloqot</h3>
<p>O‘qituvchi va o‘quvchi o‘rtasidagi maqsadli, kasbiy va tarbiyaviy muloqot.</p>
<h3>Pedagogik qobiliyatlar</h3>
<ul>
<li>Didaktik qobiliyat</li><li>Kommunikativ qobiliyat</li><li>Tashkilotchilik qobiliyati</li><li>Perseptiv qobiliyat</li><li>Nutq qobiliyati</li>
</ul>
<h3>Motivatsiya</h3>
<p>Ichki motivatsiya — faoliyatning o‘ziga qiziqish.</p>
<p>Tashqi motivatsiya — mukofot, baho yoki tashqi talab ta’sirida faoliyatga kirishish.</p>
`
},

{
title:"6. PSIXODIAGNOSTIKA",
text:`
<h3>Psixodiagnostika tushunchasi</h3>
<p>Psixodiagnostika — shaxsning individual-psixologik xususiyatlarini aniqlash va baholash usullari tizimi.</p>
<h3>Asosiy metodlar</h3>
<ul>
<li>Psixologik test</li><li>Kuzatish</li><li>Suhbat</li><li>Anketa</li><li>Sotsiometriya</li><li>Eksperiment</li></ul>
<h3>Asosiy sifat mezonlari</h3>
<p><b>Validlik:</b> metodikaning aynan o‘lchashi kerak bo‘lgan xususiyatni o‘lchashi.</p>
<p><b>Ishonchlilik:</b> natijalarning barqarorligi va takroriy o‘lchashda yaqin chiqishi.</p>
<p><b>Reprezentativlik:</b> tanlanmaning bosh to‘plamni qay darajada ifodalashi.</p>
<p><b>Standartlashtirish:</b> o‘tkazish va baholash shartlarining bir xilligi.</p>
<h3>Psixologik diagnostika etikasi</h3>
<p>Maxfiylik, rozilik, xolislik, zarar yetkazmaslik va natijalarni mas’uliyat bilan talqin qilish muhim hisoblanadi.</p>
`
}

];

/* =========================
   PEDAGOGIKA MA’LUMOTLARI
========================= */

const pedData=[
{
title:"1. PEDAGOGIKA FANINING PREDMETI",
text:`
<p>Pedagogika — ta’lim va tarbiya qonuniyatlari, mazmuni, shakllari va metodlarini o‘rganuvchi fan.</p>
<p><b>Ta’lim:</b> bilim, ko‘nikma va malakalarni egallash jarayoni.</p>
<p><b>Tarbiya:</b> shaxsning ijtimoiy, axloqiy va ma’naviy sifatlarini shakllantirish jarayoni.</p>
<p><b>Rivojlanish:</b> insondagi miqdoriy va sifat o‘zgarishlari.</p>
`
},
{
title:"2. TA’LIM METODLARI",
text:`
<p>Ta’lim metodi — o‘qituvchi va o‘quvchining ta’lim maqsadiga erishishga qaratilgan hamkorlikdagi faoliyat usuli.</p>
<ul>
<li><b>Og‘zaki:</b> hikoya, suhbat, ma’ruza, tushuntirish.</li>
<li><b>Ko‘rgazmali:</b> namoyish, illyustratsiya, kuzatish.</li>
<li><b>Amaliy:</b> mashq, laboratoriya ishi, amaliy topshiriq.</li>
<li><b>Muammoli:</b> muammoli vaziyat yaratish va yechim izlash.</li>
</ul>
`
},
{
title:"3. TA’LIM TAMOYILLARI",
text:`
<p>Ta’lim tamoyillari — ta’lim jarayonini tashkil etishda amal qilinadigan asosiy qoidalar.</p>
<ul>
<li>Ilmiylik</li><li>Tizimlilik va izchillik</li><li>Onglilik va faollik</li><li>Ko‘rgazmalilik</li><li>Mustahkamlik</li><li>O‘quvchilarning yosh va individual xususiyatlarini hisobga olish</li>
</ul>
`
},
{
title:"4. PEDAGOGIK MAHORAT",
text:`
<p>Pedagogik mahorat — pedagogning kasbiy bilim, ko‘nikma va shaxsiy sifatlarining yuqori darajada namoyon bo‘lishi.</p>
<p>Asosiy tarkibiy qismlari: pedagogik qobiliyat, pedagogik texnika, pedagogik muloqot, nutq madaniyati, kasbiy kompetentlik.</p>
`
},
{
title:"5. INKLYUZIV TA’LIM",
text:`
<p>Inklyuziv ta’lim — barcha bolalarning individual ehtiyojlari va imkoniyatlarini hisobga olgan holda birgalikda ta’lim olishini ta’minlashga qaratilgan yondashuv.</p>
<p>Asosiy tamoyillar: teng imkoniyat, kamsitmaslik, individual yondashuv, qulay ta’lim muhiti va hamkorlik.</p>
<p>Psixologning vazifalari: ehtiyojlarni o‘rganish, psixologik qo‘llab-quvvatlash, ota-ona va pedagoglar bilan hamkorlik.</p>
`
}
];

/* =========================
   KASBIY STANDART
========================= */

const standardData=[
{
title:"1. FAOLIYATNI REJALASHTIRISH",
text:`
<p>Psixologik xizmat faoliyatini rejalashtirish — maktabdagi psixologik ehtiyojlarni aniqlash va ish yo‘nalishlarini belgilash jarayoni.</p>
<p>Rejalashtirishda o‘quvchilar yoshi, muassasa ehtiyojlari, muammolar, ustuvor yo‘nalishlar va mavjud resurslar hisobga olinadi.</p>
`
},
{
title:"2. PSIXOLOGIK DIAGNOSTIKA",
text:`
<p>O‘quvchilarning individual-psixologik xususiyatlari, qiziqishlari, qobiliyatlari va rivojlanish ehtiyojlarini o‘rganish.</p>
<p>Diagnostika natijalari ehtiyotkorlik bilan talqin qilinadi va maxfiy saqlanadi.</p>
`
},
{
title:"3. PSIXOLOGIK PROFILAKTIKA",
text:`
<p>Psixologik profilaktika — muammolar yuzaga kelishining oldini olishga qaratilgan faoliyat.</p>
<p>Yo‘nalishlar: zo‘ravonlikning oldini olish, sog‘lom muhit yaratish, moslashuvni qo‘llab-quvvatlash va xavf omillarini kamaytirish.</p>
`
},
{
title:"4. PSIXOLOGIK KORREKSIYA",
text:`
<p>Psixologik korreksiya — aniqlangan qiyinchiliklarni kamaytirish yoki tegishli psixologik ko‘nikmalarni rivojlantirishga qaratilgan rejalashtirilgan ish.</p>
<p>Individual va guruhiy shakllarda tashkil etilishi mumkin.</p>
`
},
{
title:"5. PSIXOLOGIK MASLAHAT",
text:`
<p>Psixologik maslahat — murojaat qilgan shaxsga muammosini tushunish va maqbul yechimlarni izlashda professional yordam ko‘rsatish jarayoni.</p>
<p>Maslahatda faol tinglash, aniqlashtiruvchi savollar va maxfiylik tamoyillari muhim.</p>
`
},
{
title:"6. RIVOJLANTIRUVCHI FAOLIYAT",
text:`
<p>O‘quvchilarning ijtimoiy-emotsional, kommunikativ, kognitiv va shaxsiy rivojlanishini qo‘llab-quvvatlashga qaratilgan mashg‘ulotlar.</p>
<p>Masalan: muloqot ko‘nikmalari, o‘zini boshqarish, stressni yengish, jamoada ishlash mashqlari.</p>
`
},
{
title:"7. HAMKORLIK VA HUJJATLAR",
text:`
<p>Psixolog faoliyatida o‘quvchilar, ota-onalar, pedagoglar, sinf rahbarlari va maktab rahbariyati bilan hamkorlik muhim.</p>
<p>Hujjatlar amaldagi me’yoriy talablar va muassasaning tasdiqlangan tartiblariga muvofiq yuritiladi.</p>
<p>Asosiy tamoyillar: qonuniylik, maxfiylik, xolislik va kasbiy mas’uliyat.</p>
`
}
];

/* =========================
   MA’LUMOTLARNI CHIQARISH
========================= */

function renderTopics(data,containerId,prefix){
const box=document.getElementById(containerId);
box.innerHTML='';

data.forEach((item,index)=>{
const id=prefix+index;
const topic=document.createElement('div');
topic.className='topic';
topic.innerHTML='<b>'+item.title+'</b><br><span class="muted">Batafsil o‘qish uchun bosing</span>';
topic.onclick=()=>toggleTopic(id);

const content=document.createElement('div');
content.className='topic-content';
content.id=id;
content.innerHTML=item.text;

box.appendChild(topic);
box.appendChild(content);
});
}

renderTopics(psychData,'psychTopics','psych');
renderTopics(pedData,'pedTopics','ped');
renderTopics(standardData,'standardTopics','std');

/* =========================
   QIDIRUV
========================= */

function searchTopics(){
const query=document.getElementById('globalSearch').value.toLowerCase().trim();
if(!query)return;

let all=[
...psychData.map(x=>({...x,group:'Psixologiya'})),
...pedData.map(x=>({...x,group:'Pedagogika'})),
...standardData.map(x=>({...x,group:'Kasbiy standart'}))
];

let found=all.filter(x=>(x.title+' '+x.text).toLowerCase().includes(query));

openPage('searchPage');
const box=document.getElementById('searchResults');
box.innerHTML='';

if(found.length===0){
box.textContent='Mos ma’lumot topilmadi.';
return;
}

found.forEach(item=>{
const div=document.createElement('div');
div.className='card';
div.innerHTML='<span class="tag">'+item.group+'</span><h3>'+item.title+'</h3>'+item.text;
box.appendChild(div);
});
}

/* =========================
   TEST SAVOLLARI
========================= */

const questions=[
{q:"Psixologiya fanining predmeti nima?",a:["Anatomiya","Psixika va psixik hodisalar","Faqat xulq-atvor","Ijtimoiy muhit"],c:1},
{q:"Yaqin rivojlanish zonasi kim tomonidan asoslangan?",a:["J. Piaje","L.S. Vigotskiy","Z. Freyd","A. Maslou"],c:1},
{q:"Validlik nimani anglatadi?",a:["Testning uzunligini","O‘lchanishi kerak bo‘lgan xususiyatni o‘lchashini","Savollar sonini","Natijalar tezligini"],c:1},
{q:"Idrok nima?",a:["Ayrim xususiyatlarni aks ettirish","Narsalarni yaxlit aks ettirish","Esda saqlash","Yangi obraz yaratish"],c:1},
{q:"Klassik temperament turlari nechta?",a:["2","3","4","5"],c:2},
{q:"Xotiraning asosiy jarayonlaridan biri qaysi?",a:["Tormozlanish","Esda olib qolish","Refleks","Idrok"],c:1},
{q:"Shartli reflekslar ta’limoti qaysi olim bilan bog‘liq?",a:["I.P. Pavlov","J. Piaje","E. Erikson","A. Adler"],c:0},
{q:"Psixodiagnostikaning asosiy metodlaridan biri qaysi?",a:["Sotsiometriya","Geometriya","Hisoblash","Chizmachilik"],c:0},
{q:"Reprezentativlik nimani bildiradi?",a:["Testning tezligini","Tanlanmaning bosh to‘plamni ifodalashini","Savolning qiyinligini","Baholash mezonini"],c:1},
{q:"Ixtiyoriy diqqat qanday yuzaga keladi?",a:["Maqsadli boshqarish orqali","Faqat tashqi ta’sir orqali","Uyqu vaqtida","Tasodifan"],c:0},
{q:"Ontogenez nima?",a:["Jamiyat tarixi","Individning individual rivojlanishi","Faqat bolalik","Ta’lim jarayoni"],c:1},
{q:"Erikson qaysi nazariya bilan tanilgan?",a:["Psixososial rivojlanish","Refleks nazariyasi","Temperament nazariyasi","Gestalt nazariyasi"],c:0},
{q:"Tafakkur jarayoniga qaysi amal kiradi?",a:["Analiz","Uyqu","Nafas olish","Eshitish"],c:0},
{q:"Sangvinik temperamentga xos belgi qaysi?",a:["Tez moslashuvchanlik","Doimiy sustlik","Haddan tashqari tortinchoqlik","Harakatsizlik"],c:0},
{q:"Pedagogik psixologiya nimani o‘rganadi?",a:["Ta’lim-tarbiyaning psixologik qonuniyatlarini","Faqat anatomiya","Iqtisodiy munosabatlarni","Tabiat hodisalarini"],c:0},
{q:"Psixologik profilaktikaning maqsadi nima?",a:["Muammoni oldini olish","Faqat baholash","Jazo berish","Tashxisni yashirish"],c:0},
{q:"Pedagogik muloqotning muhim jihati qaysi?",a:["Hamkorlik va o‘zaro hurmat","Faqat buyruq berish","Muloqotdan qochish","Bir tomonlama aloqa"],c:0},
{q:"Ishonchlilik nimani ifodalaydi?",a:["Natijalarning barqarorligini","Savol uzunligini","Ranglar sonini","Test narxini"],c:0},
{q:"Inklyuziv ta’limning muhim tamoyili qaysi?",a:["Teng imkoniyat","Ajratib qo‘yish","Kamsitish","Faqat saralash"],c:0},
{q:"Psixologik maslahatda maxfiylik nimani anglatadi?",a:["Ma’lumotlarni himoya qilish","Barcha ma’lumotni tarqatish","Natijalarni e’lon qilish","Murojaatni rad etish"],c:0}
];

let current=0;
let answers=[];
let seconds=3600;
let timer=null;
let finished=false;

/* =========================
   TESTNI BOSHLASH
========================= */

function startTest(){
current=0;
answers=Array(questions.length).fill(null);
seconds=3600;
finished=false;

openPage('test');
showQuestion();

clearInterval(timer);

timer=setInterval(()=>{
seconds--;
let m=Math.floor(seconds/60);
let s=seconds%60;
document.getElementById('timer').textContent=
String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');

if(seconds<=0)finishTest();
},1000);
}

function showQuestion(){
const q=questions[current];
document.getElementById('questionNumber').textContent=
'Savol '+(current+1)+' / '+questions.length;

document.getElementById('questionText').textContent=q.q;

document.getElementById('progressBar').style.width=
((current+1)/questions.length*100)+'%';

const box=document.getElementById('options');
box.innerHTML='';

q.a.forEach((option,index)=>{
const btn=document.createElement('button');
btn.className='option';
btn.textContent=String.fromCharCode(65+index)+') '+option;

if(answers[current]===index)btn.classList.add('selected');

btn.onclick=()=>{
answers[current]=index;
showQuestion();
};

box.appendChild(btn);
});
}

function nextQuestion(){
if(current<questions.length-1){
current++;
showQuestion();
}
}

function previousQuestion(){
if(current>0){
current--;
showQuestion();
}
}

/* =========================
   NATIJA
========================= */

function saveResult(score,total){
let history=JSON.parse(localStorage.getItem('attestationResults')||'[]');

history.push({
score,
total,
percentage:Math.round(score/total*100),
date:new Date().toLocaleString('uz-UZ')
});

localStorage.setItem('attestationResults',JSON.stringify(history));
}

function finishTest(){
if(finished)return;
finished=true;
clearInterval(timer);

let score=questions.filter((q,i)=>answers[i]===q.c).length;
let total=questions.length;
let percent=Math.round(score/total*100);

saveResult(score,total);

document.getElementById('resultScore').textContent=
score+' / '+total+' ta to‘g‘ri javob';

document.getElementById('resultPercent').textContent=percent+'%';

document.getElementById('resultMessage').textContent=
percent>=86?'Ajoyib natija!':percent>=70?'Yaxshi natija.':'Yana tayyorgarlikni davom ettiring.';

openPage('result');
}

function showReview(){
openPage('review');
const box=document.getElementById('reviewList');
box.innerHTML='';

questions.forEach((q,i)=>{
const div=document.createElement('div');
div.className='card';

let userAnswer=answers[i];
div.innerHTML='<b>'+(i+1)+'. '+q.q+'</b><br>';

q.a.forEach((a,j)=>{
let color=j===q.c?'#2dd4a0':j===userAnswer?'#fb7185':'#dbe5f5';
div.innerHTML+='<p style="color:'+color+'">'+
String.fromCharCode(65+j)+') '+a+
(j===q.c?' ✓':j===userAnswer?' — Sizning javobingiz':'')+
'</p>';
});

box.appendChild(div);
});
}

/* =========================
   NATIJALAR TARIXI
========================= */

function showHistory(){
openPage('history');

let history=JSON.parse(localStorage.getItem('attestationResults')||'[]');
let box=document.getElementById('historyList');
box.innerHTML='';

if(history.length===0){
box.innerHTML='<div class="card">Hozircha test natijalari mavjud emas.</div>';
return;
}

history.slice().reverse().forEach(item=>{
let div=document.createElement('div');
div.className='card';
div.innerHTML=
'<b>'+item.score+'/'+item.total+' — '+item.percentage+'%</b>'+
'<p class="muted">'+item.date+'</p>';
box.appendChild(div);
});
}

/* =========================
   PROFIL
========================= */

function loadProfile(){
let user=tg?.initDataUnsafe?.user;

if(user){
document.getElementById('profileName').textContent=
(user.first_name||'')+' '+(user.last_name||'');
document.getElementById('profileId').textContent=
'Telegram ID: '+user.id;
document.getElementById('profileUsername').textContent=
user.username?'@'+user.username:'';
}else{
document.getElementById('profileName').textContent='Telegram foydalanuvchisi';
document.getElementById('profileId').textContent='Telegram ma’lumoti topilmadi';
}
}

loadProfile();

</script>
</body>
</html>
