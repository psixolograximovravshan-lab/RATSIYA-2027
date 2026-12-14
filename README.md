<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#ffffff">
<title>PSIXOLOGIYA RAXIMOV</title>

<script src="https://telegram.org/js/telegram-web-app.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

<style>
:root{
 --purple:#6256e8;
 --purple2:#8176ff;
 --light:#f0efff;
 --bg:#f5f6f8;
 --text:#292a32;
 --muted:#92939a;
 --green:#37a875;
}
*{box-sizing:border-box}
html,body{width:100%;min-height:100%;margin:0}
body{
 background:var(--bg);
 color:var(--text);
 font-family:Arial,Helvetica,sans-serif;
 padding-bottom:90px;
 overflow-x:hidden;
}
button,input{font:inherit}
button{cursor:pointer;border:0}

.top{
 background:white;padding:13px 16px;
 display:flex;align-items:center;gap:11px;
 position:sticky;top:0;z-index:10;
 box-shadow:0 2px 8px #00000008;
}
.logo{
 width:43px;height:43px;flex-shrink:0;
 border-radius:15px;background:var(--light);
 color:var(--purple);display:grid;
 place-items:center;font-size:25px;font-weight:bold;
}
.brand{flex:1;min-width:0}
.brand h2{font-size:15px;margin:0 0 4px}
.brand p{font-size:11px;color:var(--muted);margin:0}
.points{
 background:#fff0f5;color:#d84e86;
 border-radius:25px;padding:11px 14px;
 font-weight:bold;white-space:nowrap;
}
.container{
 padding:20px 16px;max-width:760px;margin:auto;
}
h1{font-size:28px;margin:8px 0 10px}
.subtitle{
 color:var(--muted);font-size:14px;
 line-height:1.6;margin:0 0 23px;
}
.page{display:none}
.page.active{display:block}
.panel{
 background:white;border-radius:22px;
 padding:19px;margin-bottom:15px;
 box-shadow:0 3px 12px #00000004;
}
.hero{
 background:linear-gradient(135deg,#6559eb,#9187ff);
 color:white;border-radius:25px;
 padding:24px 20px;margin-bottom:18px;
}
.hero h2{font-size:23px;margin:0 0 10px}
.hero p{font-size:14px;line-height:1.6;opacity:.9}
.hero button{
 background:white;color:var(--purple);
 padding:13px 19px;border-radius:14px;font-weight:bold;
}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.subject-card{
 background:white;border-radius:19px;
 padding:17px 13px;min-height:112px;
 text-align:left;color:var(--text);
 border:1px solid #f0f0f0;
}
.subject-card .symbol{font-size:25px;margin-bottom:12px}
.subject-card b{display:block;font-size:14px}
.subject-card small{
 color:var(--muted);display:block;margin-top:6px;
}
.tabs{
 display:flex;background:#ececee;
 border-radius:30px;padding:5px;
 margin-bottom:20px;gap:4px;
}
.tab{
 flex:1;padding:13px 5px;border-radius:25px;
 background:transparent;color:#85858a;font-weight:bold;
}
.tab.active{
 background:white;color:#333;
 box-shadow:0 2px 5px #00000012;
}
.search{
 width:100%;border:2px solid #e5e5e7;
 border-radius:17px;padding:15px 17px;
 background:white;font-size:15px;
 outline:none;margin-bottom:17px;
}
.search:focus{border-color:#aaa2ff}
.categories{
 display:flex;gap:9px;overflow-x:auto;
 padding-bottom:14px;margin-bottom:8px;
 scrollbar-width:none;
}
.categories::-webkit-scrollbar{display:none}
.chip{
 white-space:nowrap;padding:12px 16px;
 border-radius:28px;background:#efeff1;
 color:#777;font-weight:bold;font-size:13px;
 flex-shrink:0;
}
.chip.active{background:var(--purple);color:white}
.test-card{
 background:white;border-radius:23px;
 padding:19px;margin:0 0 16px;
}
.tags{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.tag{
 background:#f0f0f1;color:#888;
 border-radius:22px;padding:8px 11px;
 font-size:12px;font-weight:bold;
}
.tag.open{background:#e7f6ee;color:#36966b}
.test-card h3{font-size:18px;margin:0 0 9px}
.test-desc{
 color:#92939a;line-height:1.5;
 font-size:14px;margin:0 0 17px;
}
.details{
 display:flex;gap:13px;flex-wrap:wrap;
 color:#85858c;font-size:13px;margin-bottom:18px;
}
.start{
 width:100%;padding:15px;border-radius:16px;
 background:#f0f0f1;color:#333;
 font-weight:bold;font-size:16px;
}
.start:active{background:#e4e1ff}
.primary{
 background:var(--purple);color:white;
 border-radius:15px;padding:14px 19px;font-weight:bold;
}
.secondary{
 background:var(--light);color:var(--purple);
 border-radius:14px;padding:12px 17px;font-weight:bold;
}
.big-number{font-size:36px;font-weight:bold;color:var(--purple)}
.bottom{
 position:fixed;bottom:0;left:0;right:0;width:100%;
 background:white;display:flex;justify-content:space-around;
 padding:8px 3px 7px;z-index:20;
 box-shadow:0 -3px 12px #00000008;
}
.nav{
 flex:1;min-width:0;background:transparent;color:#999;
 display:flex;flex-direction:column;align-items:center;
 gap:4px;font-size:11px;font-weight:bold;padding:5px 0;
}
.nav .ico{font-size:22px}
.nav.active{color:var(--purple)}
.nav.active .ico{
 background:var(--light);border-radius:14px;padding:6px 18px;
}
.question-head{
 display:flex;justify-content:space-between;
 align-items:center;gap:8px;margin-bottom:17px;
 color:#777;font-size:14px;
}
#quizTimer{
 color:#e34e5b;font-weight:bold;
 white-space:nowrap;font-size:15px;
}
.progress{
 height:7px;background:#eee;
 border-radius:10px;margin-bottom:24px;
}
.progress-bar{
 height:7px;background:var(--purple);
 border-radius:10px;width:0%;
}
.question{
 font-size:19px;line-height:1.5;
 font-weight:bold;margin-bottom:20px;
}
.option{
 display:block;width:100%;text-align:left;
 padding:15px;border:2px solid #eee;
 border-radius:15px;background:white;
 margin:10px 0;color:#444;line-height:1.5;
}
.option.selected{border-color:var(--purple);background:var(--light)}
.option.correct{border-color:#36ad79;background:#e9f8f0}
.option.wrong{border-color:#e35d68;background:#fff0f1}
.feedback{
 padding:13px;border-radius:13px;
 margin:14px 0;display:none;line-height:1.5;
}
.feedback.show{display:block}
.empty{text-align:center;color:#999;padding:35px 10px}
.stat-row{
 display:flex;justify-content:space-between;
 padding:12px 0;border-bottom:1px solid #eee;
}

@media(min-width:650px){
 .container{padding-top:28px}
 .test-card{padding:23px}
}
@media(max-width:600px){
 body{padding-bottom:85px;overflow-x:hidden}
 .top{padding:10px 11px;gap:8px}
 .logo{width:38px;height:38px;font-size:22px;border-radius:12px}
 .brand h2{font-size:13px}
 .brand p{font-size:10px}
 .points{padding:9px 11px;font-size:13px}
 .container{width:100%;padding:14px 12px}
 h1{font-size:23px}
 .subtitle{font-size:13px;margin-bottom:17px}
 .hero{padding:19px 15px;border-radius:20px}
 .hero h2{font-size:20px}
 .hero p{font-size:13px}
 .hero button{padding:12px 15px;font-size:13px}
 .grid{grid-template-columns:1fr 1fr;gap:8px}
 .subject-card{padding:13px 10px;min-height:100px;border-radius:15px}
 .subject-card .symbol{font-size:22px;margin-bottom:8px}
 .subject-card b{font-size:13px}
 .subject-card small{font-size:11px}
 .panel{padding:14px;border-radius:17px}
 .tabs{gap:3px;margin-bottom:15px}
 .tab{padding:11px 3px;font-size:12px}
 .search{padding:13px;font-size:14px}
 .categories{gap:7px}
 .chip{padding:10px 13px;font-size:12px}
 .test-card{padding:15px;border-radius:17px}
 .test-card h3{font-size:16px}
 .test-desc{font-size:13px}
 .details{font-size:12px;gap:9px}
 .start{padding:13px;font-size:14px}
 .bottom{padding:6px 2px calc(6px + env(safe-area-inset-bottom))}
 .nav{min-width:0;padding:4px 0;font-size:10px;gap:3px}
 .nav .ico{font-size:19px}
 .nav.active .ico{padding:5px 8px}
 .question{font-size:17px}
 .option{padding:12px;font-size:14px;margin:8px 0}
 .question-head{font-size:12px}
 #quizTimer{font-size:14px}
 .big-number{font-size:30px}
 .primary{padding:13px 15px;font-size:14px}
 .secondary{padding:11px 13px;font-size:13px}
 .stat-row{font-size:13px}
}
.premium-box{
 background:linear-gradient(145deg,#24104d,#5525a5);
 color:white;padding:22px;border-radius:20px;
 text-align:center;margin:15px;
 box-shadow:0 8px 25px #0002;
}
.premium-box h1{font-size:34px;margin:12px 0}
.premium-box button{
 width:100%;padding:14px;border:0;
 border-radius:12px;margin-top:12px;
 font-size:16px;font-weight:bold;cursor:pointer;
}
.pay-btn{background:#fff;color:#5525a5}
.receipt-btn{background:#20c77a;color:white}
.premium-info{
 background:white;color:#222;border-radius:14px;
 padding:15px;margin-top:18px;
}
.premium-info input{
 width:100%;padding:12px;box-sizing:border-box;
 border:1px solid #ddd;border-radius:10px;margin-top:8px;
}
</style>

<script>
const SUPABASE_URL = "https://dyoogynrsdgsesavhkox.supabase.co";
const SUPABASE_KEY = "sb_publishable_nEC-OJeXl7h8C_UFcbpLTg_PCx49IWA";

const supabaseClient = window.supabase.createClient(
 SUPABASE_URL,
 SUPABASE_KEY
);
</script>
</head>

<body>

<header class="top">
 <div class="logo">✿</div>
 <div class="brand">
  <h2>PSIXOLOGIYA RAXIMOV</h2>
  <p>Bilim • Tajriba • Natija</p>
 </div>
 <div class="points">✿ <span id="points">0</span></div>
</header>

<main class="container">

<section id="homePage" class="page active">
 <div class="hero">
  <h2>Assalomu alaykum!</h2>
  <p>
   PSIXOLOGIYA RAXIMOV platformasiga xush kelibsiz.
   Bilimingizni sinang va attestatsiyaga puxta tayyorlaning.
  </p>
  <button onclick="showPage('testsPage',1)">Test ishlash →</button>
 </div>

 <h2>O‘quv bo‘limlari</h2>
 <p class="subtitle">Kerakli yo‘nalishni tanlang.</p>

 <div class="grid">
  <button class="subject-card" onclick="openCategory('Psixologiya')">
   <div class="symbol">🧠</div>
   <b>Psixologiya</b>
   <small>Fan materiallari va testlar</small>
  </button>
  <button class="subject-card" onclick="openCategory('Pedagogika')">
   <div class="symbol">📚</div>
   <b>Pedagogika</b>
   <small>Pedagogik bilimlar</small>
  </button>
  <button class="subject-card" onclick="openCategory('Kasb standarti')">
   <div class="symbol">📋</div>
   <b>Kasbiy standart</b>
   <small>Kasbiy talablar</small>
  </button>
  <button class="subject-card" onclick="showPage('testsPage',1)">
   <div class="symbol">📝</div>
   <b>Attestatsiya testlari</b>
   <small>Bilimingizni tekshiring</small>
  </button>
 </div>

 <div class="panel" style="margin-top:18px">
  <h3>📊 Mening ko‘rsatkichlarim</h3>
  <div class="stat-row"><span>Ishlangan testlar</span><b id="homeCompleted">0</b></div>
  <div class="stat-row"><span>To‘plangan ball</span><b id="homePoints">0</b></div>
  <div class="stat-row"><span>Jami testlar</span><b id="homeTests">0</b></div>
 </div>
</section>

<section id="testsPage" class="page">
 <h1>Testlar</h1>
 <p class="subtitle">Fan bo‘yicha saralang yoki test nomidan qidiring.</p>

 <div class="tabs">
  <button class="tab active" id="allTab" onclick="setTab('all')">Barchasi</button>
  <button class="tab" id="mineTab" onclick="setTab('mine')">
   Mening testlarim <span id="mineCount">0</span>
  </button>
 </div>

 <input class="search" id="search"
  placeholder="⌕ Test nomi bo‘yicha qidirish..."
  oninput="renderTests()">

 <div class="categories">
  <button class="chip active" onclick="setCategory('Barchasi',this)">Barchasi</button>
  <button class="chip" onclick="setCategory('Psixologiya',this)">Psixologiya</button>
  <button class="chip" onclick="setCategory('Pedagogika',this)">Pedagogika</button>
  <button class="chip" onclick="setCategory('Kasb standarti',this)">Kasb standarti</button>
 </div>

 <div id="testList"></div>
</section>

<section id="seasonPage" class="page">
 <h1>Mavsum</h1>
 <p class="subtitle">Attestatsiya mavsumlariga oid materiallar.</p>
 <div class="panel">
  <div class="big-number">2026–2027</div>
  <h3>O‘quv yili</h3>
  <p class="subtitle">Mavsumga oid testlar va tayyorgarlik materiallari shu bo‘limda joylashtiriladi.</p>
 </div>
</section>

<section id="ratingPage" class="page">
 <h1>Reyting</h1>
 <p class="subtitle">Sizning test natijalaringiz.</p>
 <div class="panel">
  <div class="big-number" id="ratingScore">0</div>
  <p>Jami to‘plangan ball</p>
  <div class="stat-row"><span>Ishlangan testlar</span><b id="ratingTests">0</b></div>
 </div>
</section>

<section id="profilePage" class="page">
 <h1>Mening profilim</h1>
 <div class="panel">
  <div class="logo">👤</div>
  <h3 id="profileName">Foydalanuvchi</h3>
  <p class="subtitle">PSIXOLOGIYA RAXIMOV ishtirokchisi</p>
  <div class="stat-row"><span>Ishlangan testlar</span><b id="profileTests">0</b></div>
  <div class="stat-row"><span>To‘plangan ball</span><b id="profilePoints">0</b></div>
 </div>
</section>

<section id="quizPage" class="page">
 <button class="secondary" onclick="showPage('testsPage',1)">← Testlarga qaytish</button>

 <div class="panel" style="margin-top:16px">
  <div class="question-head">
   <span id="questionNumber">1-savol</span>
   <span id="questionCount">5 ta</span>
   <span id="quizTimer" style="display:none">30:00</span>
  </div>

  <div class="progress">
   <div class="progress-bar" id="progressBar"></div>
  </div>

  <div class="question" id="questionText"></div>
  <div id="options"></div>
  <div class="feedback" id="feedback"></div>

  <button class="primary" style="width:100%;margin-top:12px"
   id="nextBtn" onclick="nextQuestion()">Javobni tasdiqlash</button>
 </div>
</section>

<section id="resultPage" class="page">
 <h1>Test natijasi</h1>
 <div class="panel" style="text-align:center">
  <div class="big-number" id="resultPercent">0%</div>
  <h3 id="resultTitle">Test yakunlandi!</h3>
  <p id="resultText" class="subtitle"></p>
  <button class="primary" onclick="showPage('testsPage',1)">Yana test ishlash</button>
 </div>
</section>

</main>

<nav class="bottom">
 <button class="nav active" onclick="showPage('homePage',0)"><span class="ico">⌂</span>Bosh</button>
 <button class="nav" onclick="showPage('testsPage',1)"><span class="ico">▤</span>Testlar</button>
 <button class="nav" onclick="showPage('seasonPage',2)"><span class="ico">♙</span>Mavsum</button>
 <button class="nav" onclick="showPage('ratingPage',3)"><span class="ico">🏆</span>Reyting</button>
 <button class="nav" onclick="showPage('profilePage',4)"><span class="ico">PR</span>Profil</button>
</nav>

<script>
/* TELEGRAM */
if(window.Telegram && Telegram.WebApp){
 Telegram.WebApp.ready();
 Telegram.WebApp.expand();
}

/* TESTLAR */
const tests=[

{
 id:6,
 title:"Psixologiya – murakkablashtirilgan 25 ta savol",
 category:"Psixologiya",
 desc:"Psixologiya tarixi, nazariyalari, sohalari va metodlari bo‘yicha murakkab test.",
 tag:"Murakkab test",
 time:30,
 questions:[
  {
   q:"1. Qadimgi dunyo mutafakkirlarining ruh haqidagi qarashlarini ularga mos g‘oyalar bilan to‘g‘ri juftlang: 1) Demokrit; 2) Platon; 3) Aristotel; 4) Epikur va Lukretsiy. a) Ruhni aql (boshda), jasorat (ko‘krakda) va istak (qorinda) kabi uch qismga ajratgan; b) Ruh ham moddiy deb hisoblab, atomizm va gilozoizm g‘oyalariga tayangan; c) Ruh va tana ajralmasligini ta’kidlab, psixologiyani biologiya bilan bog‘lagan; d) Ruhni atomlardan tashkil topgan deb tushuntirgan.",
   a:["1-d, 2-a, 3-c, 4-b","1-b, 2-d, 3-a, 4-c","1-d, 2-c, 3-a, 4-b","1-a, 2-b, 3-d, 4-c"],
   correct:0
  },
  {
   q:"2. Quyidagi ta’riflardan qaysi biri gilozoizm va dualizm tushunchalarining izohiga to‘liq mos keladi?",
   a:["Gilozoizm — ruhning tanadan mustaqilligi; dualizm — materiyaning jonliligi.","Gilozoizm — materiyaning jonliligi; dualizm — ruh va tananing bir-biridan alohida mavjudligi.","Gilozoizm — ruhning nafas bilan bog‘liqligi; dualizm — ruh va tananing ajralmasligi.","Gilozoizm — psixikaning mexanik harakati; dualizm — bilishning sezgidan boshlanishi."],
   correct:1
  },
  {
   q:"3. O‘rta asr va yangi davr olimlarining psixologiya rivojiga qo‘shgan hissasi noto‘g‘ri ko‘rsatilgan qatorni toping.",
   a:["René Descartes — refleks tushunchasini fanga kiritgan.","Baruch Spinoza — determinizm g‘oyasini ilgari surgan.","Thomas Hobbes — tajriba asosida bilim hosil bo‘lishini tushuntirgan.","Ivan Sechenov — psixikaning reflektor tabiatini ilmiy asoslab bergan."],
   correct:2
  },
  {
   q:"4. Ivan Sechenovning reflektor nazariyasiga ko‘ra, psixikaning asosiy mohiyati nimadan iborat?",
   a:["Barcha psixik jarayonlar faqat irsiy omillar bilan belgilanadi.","Psixik jarayonlar reflekslar bilan bog‘liq bo‘lib, tashqi muhit ta’siriga javobdir.","Psixika — inson miyasidan mustaqil ravishda mavjud bo‘lgan ichki energiyadir.","Psixik holatlar faqat o‘z-o‘zini kuzatish orqali o‘rganiladi."],
   correct:1
  },
  {
   q:"5. Psixologiyaning mustaqil fan sifatida shakllanishida burilish yasagan voqea va uning natijasini aniqlang.",
   a:["Aristotelning «Jon haqida» asari yozilishi — psixologiyaning falsafadan ajralib chiqishi.","1879-yilda Vilgelm Vundt tomonidan Leypsigda birinchi eksperimental laboratoriya ochilishi — fanning tajriba va kuzatishga asoslanishi.","Ivan Sechenovning reflektor nazariyasi yaratilishi — psixologiyaning tibbiyot tarkibiga kirishi.","Lewis Termanning 50 yillik tadqiqotlari — longityud metodining kashf etilishi."],
   correct:1
  },
  {
   q:"6. Nima sababdan psixologiya fanlar tizimida oraliq (integrativ) fan deb ataladi?",
   a:["Chunki u ham kundalik, ham ilmiy bilimlarni o‘zida birlashtiradi.","Chunki u bir vaqtning o‘zida tabiiy fanlar (biologiya, fiziologiya) va gumanitar fanlar (falsafa, sotsiologiya) bilan bog‘liq.","Chunki u inson va hayvonlar psixikasini qiyosiy o‘rganadi.","Chunki uning o‘z mustaqil predmeti yo‘q, u boshqa fanlar metodlaridan foydalanadi."],
   correct:1
  },
  {
   q:"7. Psixikaning tarkibiy qismlari to‘g‘ri tasniflangan javobni belgilang.",
   a:["Bilish jarayonlari: kayfiyat, hissiyot; psixik holatlar: sezgi, idrok; psixik xususiyatlar: tafakkur, xotira.","Bilish jarayonlari: temperament, xarakter; psixik holatlar: xayol, nutq; psixik xususiyatlar: qobiliyat, hissiyot.","Bilish jarayonlari: sezgi, idrok, xotira, tafakkur; psixik holatlar: kayfiyat, hissiyot; psixik xususiyatlar: temperament, xarakter, qobiliyat.","Bilish jarayonlari: xulq-atvor, faoliyat; psixik holatlar: refleks, ong; psixik xususiyatlar: neyron, akson."],
   correct:2
  },
  {
   q:"8. Animistik tasavvurlarga ko‘ra, qaysi hodisa ruhning tanani vaqtincha tark etishi bilan izohlangan?",
   a:["O‘lim","Uyqu","Tush ko‘rish","Ruhiy kasallik"],
   correct:1
  },
  {
   q:"9. Psixika — miyaning faoliyati mahsuli. Fiziologik asosi: bosh miya, orqa miya va nerv tizimi. Asosiy birligi nima?",
   a:["Refleks (shartli va shartsiz)","Neyron (dendrit va aksonlari bilan)","Sezgi va idrok organlari","Ong va tafakkur mexanizmlari"],
   correct:1
  },
  {
   q:"10. Qaysi psixologiya sohasi vaznsizlik, yolg‘izlik, ortiqcha zo‘riqish va xavf sharoitidagi psixologik holatlarni tadqiq qiladi?",
   a:["Ekstremal psixologiya","Harbiy psixologiya","Kosmik psixologiya","Tibbiy psixologiya"],
   correct:2
  },
  {
   q:"11. Ekstremal psixologiya va kosmik psixologiyaning o‘rganish obyektidagi asosiy farq nimada?",
   a:["Ekstremal psixologiya faqat tabiiy ofatlarni, kosmik psixologiya esa texnogen falokatlarni o‘rganadi.","Kosmik psixologiya aynan kosmos sharoitidagi o‘zgarishlarni, ekstremal psixologiya esa umumiy favqulodda va og‘ir sharoitlardagi psixik xususiyatlarni o‘rganadi.","Ekstremal psixologiya jamoaviy, kosmik psixologiya esa faqat individual psixikani o‘rganadi.","Ularning o‘rganish obyektida farq yo‘q."],
   correct:1
  },
  {
   q:"12. Tibbiy psixologiya tarkibiga kiruvchi qaysi yo‘nalish miya faoliyati bilan psixik jarayonlar o‘rtasidagi bog‘lanishni o‘rganadi?",
   a:["Patologik psixologiya","Somatopsixologiya","Neyropsixologiya","Psixoterapiya"],
   correct:2
  },
  {
   q:"13. Yuridik psixologiyaning asosiy yo‘nalishlari qatoriga kirmaydigan tarmoqni aniqlang.",
   a:["Kriminal psixologiya","Penitentsiar psixologiya","Sud psixologiyasi","Somatopsixologiya"],
   correct:3
  },
  {
   q:"14. Yosh psixologiyasi qamrab oladigan davrlar ketma-ketligi to‘g‘ri berilgan qatorni toping.",
   a:["Bolalar → o‘smirlar → kattalar → gerontopsixologiya","Go‘daklik → o‘spirinlik → yetuklik → patopsixologiya","Bolalar → yoshlar → o‘rta yosh → sotsiometriya","Maktabgacha → o‘smirlar → kattalar → ekstremal davr"],
   correct:0
  },
  {
   q:"15. Differensial psixologiyada mashhur nazariyalar yaratgan olimlar va ularning yondashuvlari to‘g‘ri ko‘rsatilgan javobni toping.",
   a:["Charles Spearman — ko‘p faktorli yondashuv; Joy Paul Guilford — umumiy va maxsus faktor nazariyasi.","Charles Spearman — umumiy va maxsus faktor nazariyasi; Joy Paul Guilford — ko‘p faktorli yondashuv.","Louis Thurstone — determinizm nazariyasi; William McDougall — reflektor nazariya.","Edward Alsworth Ross — test nazariyasi; Lewis Terman — sotsiometriya metodi."],
   correct:1
  },
  {
   q:"16. Ijtimoiy (sotsial) psixologiya sohasida muhim tadqiqotlar olib borgan olimlar kimlar?",
   a:["Vilgelm Vundt va Ivan Sechenov","Lev Vygotsky va Sergey Rubinshteyn","William McDougall va Edward Alsworth Ross","Boris Ananyev va Boris Teplov"],
   correct:2
  },
  {
   q:"17. An’anaviy psixologiya qaysi holatni noilmiy (parapsixologik) deb hisoblaydi?",
   a:["Guruhiy izolyatsiya va vaqt bosimi ostidagi stress","Telepatiya, ekstrasensorika va spiritizm","Kasallik va ruhiy holat o‘rtasidagi bog‘liqlik","Kompyuter va texnologiyalarning inson psixikasiga ta’siri"],
   correct:1
  },
  {
   q:"18. «Ong va faoliyat birligi» prinsipining mazmuni bo‘yicha NOTO‘G‘RI hukmni toping.",
   a:["Ong faoliyat jarayonida shakllanadi, faoliyat esa ong orqali boshqariladi.","Insonning ichki rejasi — faoliyat, tashqi ko‘rinishi esa — ong hisoblanadi.","Lev Vygotsky: Ta’lim psixik rivojlanishni boshqaradi.","Boris Teplov: Qobiliyat faqat faoliyat jarayonida rivojlanadi."],
   correct:1
  },
  {
   q:"19. Boris Ananyev psixologik metodlarni nechta guruhga ajratgan va ular qaysilar?",
   a:["2 guruhga: kundalik va ilmiy metodlar.","3 guruhga: tashkiliy, nazariy va amaliy metodlar.","4 guruhga: tashkiliy, empirik (amaliy), ma’lumotlarni qayta ishlash va sharhlash metodlari.","5 guruhga: kuzatish, eksperiment, test, anketa va suhbat."],
   correct:2
  },
  {
   q:"20. Tashkiliy metodlar tarkibidagi qiyoslash, longityud va kompleks metodlarining asosiy farqi nimada?",
   a:["Qiyoslash — bir odamni uzoq yil kuzatish; longityud — turli guruhlarni taqqoslash; kompleks — faqat test o‘tkazish.","Qiyoslash — turli guruhlarni taqqoslash; longityud — bir insonni uzoq yillar davomida kuzatish; kompleks — psixologiyani boshqa fanlar bilan birga o‘rganish.","Qiyoslash — faoliyat mahsulini tahlil qilish; longityud — biografik metod; kompleks — sotsiometriya.","Ularning barchasi empirik metodlar bo‘lib, tashxis qo‘yish uchun xizmat qiladi."],
   correct:1
  },
  {
   q:"21. Amerikalik olim Lewis Termanning psixologiya tarixida rekord natija sifatida qayd etilgan tadqiqoti qaysi metodga asoslangan?",
   a:["Qiyoslash metodi","Longityud metodi (50 yillik izlanishlar)","Kompleks metod","Sotsiometriya metodi"],
   correct:1
  },
  {
   q:"22. Empirik (amaliy) metodlar qatoriga kirmaydigan usulni belgilang.",
   a:["Sotsiometriya va biografik metod","Faoliyat mahsulini tahlil qilish va intervyu","Longityud va kompleks metodlar","Kuzatish, eksperiment va anketa"],
   correct:2
  },
  {
   q:"23. Hayvonlar tafakkuri va inson tafakkurining tub farqi nimada namoyon bo‘ladi?",
   a:["Hayvonlarda umuman tafakkur mavjud emas, ularda faqat shartsiz reflekslar bor.","Hayvonlarda sodda amaliy tafakkur mavjud, ular ayrim vaziyatlarni yecha oladi, lekin abstrakt fikrlay olmaydi va tajribani boshqalarga uzata olmaydi.","Inson tafakkuri faqat tushuncha bilan ishlaydi, amaliy vaziyatlarni yecha olmaydi.","Hayvonlar natijani oldindan bashorat qila oladi, lekin reja tuza olmaydi."],
   correct:1
  },
  {
   q:"24. Psixikaning eng yuqori shakli bo‘lib, faqat insonga xos. O‘zini anglash, maqsad qo‘yish, nutq va til bilan bog‘liq. Bu nima?",
   a:["Temperament","Ong","Determinizm","Empirik metod"],
   correct:1
  },
  {
   q:"25. Psixologiya fanining shakllanish bosqichlarini xronologik ketma-ketlikda joylashtiring: 1) Tabiiy fanlar bilan boyish davri; 2) Diniy va mifologik tasavvurlar (animizm) davri; 3) Ilmiy metodlarga asoslangan mustaqil fan bosqichi; 4) Falsafa tarkibida rivojlanish bosqichi.",
   a:["2 → 4 → 1 → 3","4 → 2 → 1 → 3","2 → 1 → 4 → 3","1 → 2 → 3 → 4"],
   correct:0
  }
 ]
},

{
 id:1,
 title:"Psixologiya – umumiy tushunchalar",
 category:"Psixologiya",
 desc:"Umumiy psixologiya bo‘yicha nazorat testi.",
 tag:"Psixologiya",
 questions:[
  {q:"Psixologiya fanining o‘rganish predmeti nima?",a:["Ruhiy hodisalar va qonuniyatlar","Faqat tana tuzilishi","Faqat ijtimoiy guruhlar","Faqat nutq tovushlari"],correct:0},
  {q:"Sezgi deb nimaga aytiladi?",a:["Narsa va hodisalarning ayrim xususiyatlarini aks ettirishga","Voqealarni eslab qolishga","Mantiqiy xulosa chiqarishga","Maqsad qo‘yishga"],correct:0},
  {q:"Xotira jarayonlariga qaysilar kiradi?",a:["Sezish va idrok","Esda olib qolish, saqlash, esga tushirish va unutish","Faqat diqqat","Faqat tafakkur"],correct:1},
  {q:"Diqqatning asosiy vazifasi nima?",a:["Faoliyatni muayyan obyektga yo‘naltirish va jamlash","Axborotni unutish","Harakatni to‘xtatish","Faqat his qilish"],correct:0},
  {q:"Tafakkur qanday jarayon?",a:["Voqelikni umumlashgan va bilvosita aks ettirish","Faqat tovushni eshitish","Faqat rangni ko‘rish","Faqat his-tuyg‘u"],correct:0}
 ]
},

{
 id:2,
 title:"Blum taksonomiyasi 1-test",
 category:"Pedagogika",
 desc:"Blum taksonomiyasi va ta’lim maqsadlari bo‘yicha test.",
 tag:"Blum taksonomiyasi",
 questions:[
  {q:"Blum taksonomiyasi nimani tizimlashtirishga xizmat qiladi?",a:["Ta’lim maqsadlarini","Faqat baholarni","Dars jadvalini","Sinf tarkibini"],correct:0},
  {q:"Ma’lumotni eslab qolish qaysi bosqichga tegishli?",a:["Yaratish","Bilish","Tahlil","Baholash"],correct:1},
  {q:"O‘rganilgan bilimni yangi vaziyatda ishlatish nima?",a:["Bilish","Tushunish","Qo‘llash","Baholash"],correct:2},
  {q:"Muammoni qismlarga ajratib o‘rganish qaysi bosqich?",a:["Tahlil","Bilish","Yodlash","Tushunish"],correct:0},
  {q:"Yangi g‘oyalar asosida mahsulot yaratish qaysi bosqich?",a:["Bilish","Tushunish","Qo‘llash","Yaratish"],correct:3}
 ]
},

{
 id:3,
 title:"Kasbiy standart – 1-test",
 category:"Kasb standarti",
 desc:"Pedagogning kasbiy faoliyati va kompetensiyalari.",
 tag:"Kasbiy standart",
 questions:[
  {q:"Kasbiy standartning asosiy vazifasi nima?",a:["Kasbiy faoliyatga qo‘yiladigan talablarni belgilash","Faqat ish vaqtini belgilash","Faqat ta’tilni belgilash","O‘quvchilar sonini belgilash"],correct:0},
  {q:"Pedagogik faoliyatni rejalashtirishda avvalo nima aniqlanadi?",a:["Xona rangi","Maqsad va kutilayotgan natija","Tanaffus vaqti","O‘quvchi kiyimi"],correct:1},
  {q:"Kasbiy kompetensiya nimani anglatadi?",a:["Faqat nazariy bilimni","Bilim, ko‘nikma va malakani faoliyatda qo‘llashni","Faqat ish stajini","Faqat hujjat yuritishni"],correct:1},
  {q:"Pedagog faoliyatini tahlil qilishdan maqsad nima?",a:["Kamchilikni yashirish","Faoliyatni takomillashtirish","Darsni bekor qilish","Bahoni oshirish"],correct:1},
  {q:"Kasbiy rivojlanishning muhim yo‘li qaysi?",a:["O‘z ustida muntazam ishlash","Yangiliklardan voz kechish","Tahlil qilmaslik","Faqat eski usulda ishlash"],correct:0}
 ]
},

{
 id:4,
 title:"Pedagogik mahorat – 1-test",
 category:"Pedagogika",
 desc:"Pedagogik mahorat va ta’lim jarayoni bo‘yicha savollar.",
 tag:"Pedagogik mahorat",
 questions:[
  {q:"Pedagogik mahoratning muhim tarkibiy qismi qaysi?",a:["Pedagogik texnika","Faqat tashqi ko‘rinish","Faqat ish staji","Faqat hujjatlar"],correct:0},
  {q:"Pedagogik muloqotning asosiy maqsadi nima?",a:["Ta’lim-tarbiya jarayonini samarali tashkil etish","O‘quvchini jazolash","Faqat nazorat qilish","Faqat buyruq berish"],correct:0},
  {q:"Refleksiya nima?",a:["O‘z faoliyatini tahlil qilish","Boshqalarni ayblash","Ma’lumotni yodlash","Faqat kuzatish"],correct:0},
  {q:"Individual yondashuv nimani nazarda tutadi?",a:["O‘quvchi xususiyatlarini hisobga olish","Hamma bilan bir xil usulda ishlash","Faqat kuchli o‘quvchilarni tanlash","Faqat baholash"],correct:0},
  {q:"Pedagogik takt nima?",a:["Muloqotda me’yor va odobni saqlash","Qattiq gapirish","Faqat buyruq berish","Darsni tez tugatish"],correct:0}
 ]
},

{
 id:5,
 title:"O‘smirlar psixologiyasi – 1-test",
 category:"Psixologiya",
 desc:"O‘smirlik davrining psixologik xususiyatlari.",
 tag:"Yosh davrlari psixologiyasi",
 questions:[
  {q:"O‘smirlik davrida yetakchi ehtiyojlardan biri qaysi?",a:["Mustaqillikka intilish","Faqat o‘yinga ehtiyoj","Faqat uyqu","Faqat ovqatlanish"],correct:0},
  {q:"O‘smirning tengdoshlar bilan muloqoti nima uchun muhim?",a:["Ijtimoiy tajriba va o‘zini anglash uchun","Faqat vaqt o‘tkazish uchun","Faqat baho olish uchun","Faqat dam olish uchun"],correct:0},
  {q:"O‘smirlik davrida o‘zini anglash qanday jarayon?",a:["O‘z xususiyatlari va imkoniyatlarini tushunish","Faqat boshqalarni kuzatish","Faqat taqlid qilish","Faqat yodlash"],correct:0},
  {q:"O‘smir bilan ishlashda qaysi yondashuv maqsadga muvofiq?",a:["Hurmat va hamkorlikka asoslangan yondashuv","Faqat jazolash","Kamsitish","E’tiborsizlik"],correct:0},
  {q:"O‘smirlik davrida hissiy o‘zgarishlar qanday namoyon bo‘lishi mumkin?",a:["Kayfiyatning o‘zgaruvchanligi","Hissiyotlarning butunlay yo‘qolishi","Faqat xotiraning yo‘qolishi","Faqat nutqning to‘xtashi"],correct:0}
 ]
}
];

/* O'ZGARUVCHILAR */
let category="Barchasi";
let tab="all";
let currentTest=null;
let questionIndex=0;
let selected=null;
let score=0;
let answered=false;
let testFinished=false;

let totalPoints=Number(localStorage.getItem("rax_points")||0);
let completed=JSON.parse(localStorage.getItem("rax_completed")||"[]");

/* FAQAT 25 SAVOLLIK TEST UCHUN TAYMER */
let quizTimerInterval=null;
let remainingSeconds=0;

function startQuizTimer(){
 clearInterval(quizTimerInterval);
 remainingSeconds=30*60;

 const timer=document.getElementById("quizTimer");
 timer.style.display="inline";
 updateQuizTimer();

 quizTimerInterval=setInterval(()=>{
  remainingSeconds--;
  updateQuizTimer();

  if(remainingSeconds<=0){
   clearInterval(quizTimerInterval);
   alert("30 daqiqa tugadi! Test avtomatik yakunlanadi.");
   finishTest();
  }
 },1000);
}

function updateQuizTimer(){
 const timer=document.getElementById("quizTimer");
 const minutes=Math.floor(remainingSeconds/60);
 const seconds=remainingSeconds%60;

 timer.textContent=
  String(minutes).padStart(2,"0")+":"+
  String(seconds).padStart(2,"0");

 timer.style.color=remainingSeconds<=300?"#e53935":"#e34e5b";
}

function stopQuizTimer(){
 clearInterval(quizTimerInterval);
 quizTimerInterval=null;
 const timer=document.getElementById("quizTimer");
 if(timer) timer.style.display="none";
}

/* SAHIFANI OCHISH */
function showPage(id,index){
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 document.getElementById(id).classList.add("active");

 document.querySelectorAll(".nav").forEach(n=>n.classList.remove("active"));

 if(index!==undefined && document.querySelectorAll(".nav")[index]){
  document.querySelectorAll(".nav")[index].classList.add("active");
 }

 updateProfile();
 window.scrollTo(0,0);
}

/* FAN BO'YICHA OCHISH */
function openCategory(value){
 category=value;
 showPage("testsPage",1);

 document.querySelectorAll(".chip").forEach(c=>{
  c.classList.toggle("active",c.textContent.trim().startsWith(value));
 });

 renderTests();
}

/* TESTLAR FILTRI */
function setTab(value){
 tab=value;
 document.getElementById("allTab").classList.toggle("active",value==="all");
 document.getElementById("mineTab").classList.toggle("active",value==="mine");
 renderTests();
}

function setCategory(value,btn){
 category=value;
 document.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));
 btn.classList.add("active");
 renderTests();
}

/* TESTLARNI CHIQARISH */
function renderTests(){
 const search=document.getElementById("search").value.toLowerCase();
 const list=document.getElementById("testList");

 let filtered=tests.filter(t=>{
  let matchCategory=category==="Barchasi"||t.category===category;
  let matchSearch=t.title.toLowerCase().includes(search)||
   t.desc.toLowerCase().includes(search);
  let matchTab=tab==="all"||completed.includes(t.id);
  return matchCategory&&matchSearch&&matchTab;
 });

 list.innerHTML="";

 if(!filtered.length){
  list.innerHTML='<div class="empty">Testlar topilmadi.</div>';
  return;
 }

 filtered.forEach(t=>{
  list.innerHTML+=`
  <article class="test-card">
   <div class="tags">
    <span class="tag">♧ ${t.tag}</span>
    <span class="tag open">${completed.includes(t.id)?"Ishlangan":"Ochiq"}</span>
   </div>
   <h3>${t.title}</h3>
   <p class="test-desc">${t.desc}</p>
   <div class="details">
    <span>☷ ${t.questions.length} savol</span>
    <span>◷ ${t.id===6?"30 daqiqa":"Vaqtsiz"}</span>
    <span>♙ ${completed.includes(t.id)?"✓ Bajarilgan":"Yangi"}</span>
   </div>
   <button class="start" onclick="startTest(${t.id})">▷ &nbsp; Ishlash</button>
  </article>`;
 });
}

/* TESTNI BOSHLASH */
function startTest(id){
 currentTest=tests.find(t=>t.id===id);
 if(!currentTest)return;

 questionIndex=0;
 score=0;
 selected=null;
 answered=false;
 testFinished=false;

 showPage("quizPage");

 if(currentTest.id===6){
  startQuizTimer();
 }else{
  stopQuizTimer();
 }

 showQuestion();
}

/* SAVOLNI CHIQARISH */
function showQuestion(){
 const q=currentTest.questions[questionIndex];

 document.getElementById("questionNumber").textContent=(questionIndex+1)+"-savol";
 document.getElementById("questionCount").textContent=currentTest.questions.length+" ta";
 document.getElementById("progressBar").style.width=
  (questionIndex/currentTest.questions.length*100)+"%";
 document.getElementById("questionText").textContent=q.q;
 document.getElementById("feedback").className="feedback";
 document.getElementById("feedback").textContent="";
 document.getElementById("nextBtn").textContent="Javobni tasdiqlash";

 document.getElementById("options").innerHTML=q.a.map((a,i)=>
  `<button class="option" onclick="chooseAnswer(${i})">${"ABCD"[i]}) ${a}</button>`
 ).join("");

 selected=null;
 answered=false;
}

/* JAVOB TANLASH */
function chooseAnswer(i){
 if(answered)return;
 selected=i;

 document.querySelectorAll(".option").forEach((b,n)=>{
  b.classList.toggle("selected",n===i);
 });
}

/* KEYINGI SAVOL */
function nextQuestion(){
 if(testFinished)return;

 const q=currentTest.questions[questionIndex];

 if(!answered){
  if(selected===null){
   alert("Avval javob variantini tanlang!");
   return;
  }

  answered=true;
  const buttons=document.querySelectorAll(".option");
  buttons[q.correct].classList.add("correct");

  const feedback=document.getElementById("feedback");

  if(selected===q.correct){
   score++;
   feedback.textContent="✓ To‘g‘ri javob!";
   feedback.style.background="#e9f8f0";
   feedback.style.color="#26865b";
  }else{
   buttons[selected].classList.add("wrong");
   feedback.textContent="✗ Noto‘g‘ri javob. To‘g‘ri javob: "+q.a[q.correct];
   feedback.style.background="#fff0f1";
   feedback.style.color="#c34b55";
  }

  feedback.classList.add("show");
  document.getElementById("nextBtn").textContent=
   questionIndex===currentTest.questions.length-1
   ?"Natijani ko‘rish":"Keyingi savol →";
  return;
 }

 if(questionIndex<currentTest.questions.length-1){
  questionIndex++;
  showQuestion();
 }else{
  finishTest();
 }
}

/* TEST NATIJASI */
async function finishTest(){
 if(testFinished || !currentTest)return;
 testFinished=true;

 stopQuizTimer();

 const total=currentTest.questions.length;
 const percent=Math.round(score/total*100);

 totalPoints+=score;
 localStorage.setItem("rax_points",totalPoints);

 if(!completed.includes(currentTest.id)){
  completed.push(currentTest.id);
  localStorage.setItem("rax_completed",JSON.stringify(completed));
 }

 document.getElementById("resultPercent").textContent=percent+"%";
 document.getElementById("resultTitle").textContent=
  percent>=80?"Ajoyib natija!":percent>=60?"Yaxshi natija!":"Yana mashq qiling!";

 document.getElementById("resultText").textContent=
  `${total} ta savoldan ${score} tasiga to‘g‘ri javob berdingiz.`;

 updateProfile();
 showPage("resultPage");

 /* SUPABASEGA NATIJA SAQLASH */
 try{
  const {error}=await supabaseClient
   .from("test_results")
   .insert([{
    telegram_id:
     window.Telegram?.WebApp?.initDataUnsafe?.user?.id?.toString()||"web_user",
    full_name:
     window.Telegram?.WebApp?.initDataUnsafe?.user?.first_name||"Foydalanuvchi",
    score:score,
    total:total,
    percentage:percent
   }]);

  if(error){
   console.error("Saqlash xatosi:",error);
  }else{
   console.log("Natija Supabase'ga saqlandi!");
  }
 }catch(e){
  console.error("Ulanish xatosi:",e);
 }
}

/* PROFILNI YANGILASH */
function updateProfile(){
 document.getElementById("points").textContent=totalPoints;
 document.getElementById("ratingScore").textContent=totalPoints;
 document.getElementById("ratingTests").textContent=completed.length;
 document.getElementById("profileTests").textContent=completed.length;
 document.getElementById("profilePoints").textContent=totalPoints;
 document.getElementById("mineCount").textContent=completed.length;
 document.getElementById("homeCompleted").textContent=completed.length;
 document.getElementById("homePoints").textContent=totalPoints;
 document.getElementById("homeTests").textContent=tests.length;
}

/* TELEGRAM PROFILI */
function updateTelegramProfile(){
 try{
  const user=Telegram.WebApp.initDataUnsafe.user;
  if(user){
   document.getElementById("profileName").textContent=
    [user.first_name,user.last_name].filter(Boolean).join(" ");
  }
 }catch(e){}
}

/* DASTURNI ISHGA TUSHIRISH */
renderTests();
updateProfile();
updateTelegramProfile();
</script>

<!-- PREMIUM OBUNA -->
<div id="premiumPayment" class="premium-box">
 <h2>👑 PREMIUM OBUNA</h2>
 <p>PSIXOLOGIYA RAXIMOV</p>
 <h1>50 000 so‘m</h1>
 <p>30 kunlik foydalanish</p>

 <div class="premium-info">
  <h3>💳 HUMO KARTA</h3>
  <p id="premiumCard">9860030195708703</p>
  <button class="pay-btn" onclick="copyPremiumCard()">📋 Karta raqamini nusxalash</button>
 </div>

 <div class="premium-info">
  <h3>📩 To‘lov chekini yuborish</h3>
  <p>To‘lovni amalga oshirgach, chekni administratorga yuboring.</p>
  <input id="payerName" placeholder="Ism va familiyangiz">
  <button class="receipt-btn" onclick="sendPremiumReceipt()">Chek yuborish</button>
 </div>

 <p>To‘lov administrator tomonidan tekshiriladi.</p>
</div>

<script>
const PREMIUM_CARD="9860030195708703";
const ADMIN_TELEGRAM="raximovravshan";

document.getElementById("premiumCard").textContent=
 PREMIUM_CARD.replace(/(.{4})/g,"$1 ").trim();

function copyPremiumCard(){
 if(navigator.clipboard && navigator.clipboard.writeText){
  navigator.clipboard.writeText(PREMIUM_CARD)
   .then(()=>alert("Karta raqami nusxalandi."))
   .catch(()=>alert("Karta raqami: "+PREMIUM_CARD));
 }else{
  alert("Karta raqami: "+PREMIUM_CARD);
 }
}

function sendPremiumReceipt(){
 const name=document.getElementById("payerName").value.trim();

 if(!name){
  alert("Ism va familiyangizni kiriting.");
  return;
 }

 const message=
  "Assalomu alaykum. Premium obuna uchun 50 000 so‘m to‘ladim.\n"+
  "Ism: "+name+
  "\nIltimos, obunamni tekshirib faollashtiring.";

 const url="https://t.me/"+ADMIN_TELEGRAM+
  "?text="+encodeURIComponent(message);

 window.open(url,"_blank");
}
</script>

<!-- ADMIN PANEL -->
<section id="adminPage" style="display:none;padding:18px 14px 90px;">
  <h2 style="color:#6256e8;">🔐 ADMIN PANEL</h2>
  <p>Faqat administrator uchun</p>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
    <div style="background:#f0edff;padding:16px;border-radius:14px;">
      <small>Jami foydalanuvchilar</small>
      <h2 id="adminUsersCount">0</h2>
    </div>
    <div style="background:#eaf7ff;padding:16px;border-radius:14px;">
      <small>Test topshirishlar</small>
      <h2 id="adminTestsCount">0</h2>
    </div>
  </div>

  <h3>Foydalanuvchilar</h3>
  <div id="adminUsersList">Ma’lumotlar hali yuklanmagan.</div>

  <h3>Test natijalari</h3>
  <div id="adminResultsList">Ma’lumotlar hali yuklanmagan.</div>
</section>

<script>
(function(){
  const ADMIN_ID = "5222537476";
  const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;

  if (tgUser && String(tgUser.id) === ADMIN_ID) {
    const page = document.getElementById("adminPage");
    if (page) page.style.display = "block";
  }
})();
</script><script>
(function () {
  const ADMIN_ID = "5222537476";

  const user = window.Telegram?.WebApp?.initDataUnsafe?.user;

  const adminPage = document.getElementById("adminPage");

  if (adminPage) {
    adminPage.style.display =
      user && String(user.id) === ADMIN_ID ? "block" : "none";
  }
})();
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>PSIXOLOGIYA RAXIMOV — Murakkab test</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f3f2fb;font-family:Arial,sans-serif;color:#25243a}
header{background:#6256e8;color:white;padding:20px;text-align:center}
main{max-width:800px;margin:18px auto;padding:12px}
.card{background:white;border-radius:14px;padding:18px;margin-bottom:15px;box-shadow:0 3px 12px #0000000d}
button{border:0;border-radius:9px;padding:13px 18px;background:#6256e8;color:white;font-weight:bold;cursor:pointer}
button:disabled{opacity:.4}
.option{display:block;width:100%;text-align:left;background:#f0effb;color:#29263d;margin:9px 0;border:2px solid transparent}
.option.selected{border-color:#6256e8;background:#e5e2ff}
.nav{display:flex;justify-content:space-between;gap:10px;margin-top:18px}
#timer{font-size:22px;font-weight:bold;color:#dc3545}
#testArea,#result{display:none}
.small{color:#777;font-size:13px}
</style>
</head>
<body>
<header>
<h2>PSIXOLOGIYA RAXIMOV</h2>
<p>Bilim • Tajriba • Natija</p>
</header>
<main>
<div class="card" id="start">
<h2>Shaxs to‘g‘risida ilmiy ma’lumotlar va nazariyalar</h2>
<p>25 ta murakkab savol | 30 daqiqa</p>
<p class="small">Har bir savolda faqat bitta javobni belgilang.</p>
<button onclick="startTest()">TESTNI BOSHLASH</button>
</div>

<div id="testArea">
<div class="card">
<div style="display:flex;justify-content:space-between">
<b id="counter"></b><span id="timer">30:00</span>
</div>
<div style="background:#eee;height:7px;border-radius:8px;margin-top:12px">
<div id="progress" style="height:7px;background:#6256e8;width:0%;border-radius:8px"></div>
</div>
</div>
<div class="card">
<h3 id="question"></h3>
<div id="options"></div>
<div class="nav">
<button onclick="prev()">OLDINGI</button>
<button onclick="next()">KEYINGI</button>
</div>
</div>
<button style="width:100%;background:#198754" onclick="finish()">TESTNI YAKUNLASH</button>
</div>

<div id="result" class="card">
<h2>TEST NATIJASI</h2>
<h1 id="score"></h1>
<p id="percent"></p>
<div id="details"></div>
<button onclick="location.reload()">QAYTA ISHLASH</button>
</div>
</main>
<script>
const questions = [
["Individ va shaxs tushunchalariga doir qaysi hukm noto‘g‘ri?",["Ruhiy sog‘lom katta yoshdagi inson ham, aqli zaif kishi ham biologik nuqtai nazardan individ hisoblanadi, ammo faqat birinchisigina shaxs darajasiga ko‘tarila oladi.","Shaxsni faqat ijtimoiy muhit mahsuli deb tushuntirish va faoliyat rolini inkor etish biryoqlama yondashuvdir.","Inson shaxs sifatida dunyoga keladi va biologik individlik xususiyatlarini yo‘qotadi.","Shaxs ijtimoiy tajribani o‘zlashtirish jarayonida o‘z munosabatlarini namoyon qiladi."],"C"],
["Endopsixika va ekzopsixika haqidagi to‘g‘ri mulohazani aniqlang.",["Endopsixika tashqi muhitga munosabatlarni ifodalaydi.","Idrok, xotira, tafakkur va iroda endopsixikaga, mayllar, ideallar va dunyoqarash ekzopsixikaga kiradi.","Ekzopsixika faqat biologik omillarga bog‘liq.","Endopsixik xususiyatlar insonda saqlanmaydi."],"B"],
["Motiv va e’tiqod tushunchalarining o‘zaro bog‘liqligi qanday?",["Motiv anglangan ehtiyojlar majmuasi, e’tiqod tashqi qo‘zg‘atuvchidir.","E’tiqod birlamchi sabab, motiv esa dunyoqarashdir.","Motiv faoliyatga undovchi sabab, e’tiqod esa anglangan ehtiyojlar va dunyoqarash bilan bog‘liq.","Ikkalasi faqat biologik ehtiyojlardir."],"C"],
["Biogenetik nazariya vakillari va g‘oyalari mosligini toping: 1. Haeckel va Müller; 2. Stern; 3. Hall; 4. Kretschmer. a) Bola insoniyat taraqqiyotini takrorlaydi; b) Individ rivojlanishi tarixiy taraqqiyotning qisqacha takrorlanishi; c) Tana tuzilishi va ruhiy xususiyatlar bog‘liqligi; d) O‘smirlik sivilizatsiyaga o‘tishni takrorlaydi.",["1-b, 2-a, 3-d, 4-c","1-a, 2-b, 3-c, 4-d","1-d, 2-c, 3-b, 4-a","1-b, 2-d, 3-a, 4-c"],"A"],
["Hallning rekapitulyatsiya qonuniga ko‘ra yosh davrlari mosligini toping.",["Go‘daklik — ovchilik; bolalik — sivilizatsiya; o‘smirlik — hayvonot bosqichi.","Go‘daklik — hayvonot bosqichi; bolalik — ovchilik; o‘smirlik — sivilizatsiyaga o‘tish.","Go‘daklik — sivilizatsiya; bolalik — hayvonot; o‘smirlik — ovchilik.","Go‘daklik — ibtidoiy jamoa; bolalik — dehqonchilik; o‘smirlik — sanoat."],"B"],
["Kretschmerning sikloid va shizoid tiplariga oid to‘g‘ri fikrni toping.",["Sikloid — kamgap; shizoid — hissiyotga boy.","Sikloid — tez qo‘zg‘aluvchan, hissiyotga boy; shizoid — kamgap, hissiyotini cheklovchi.","Har ikkisi faqat ijtimoiy rollar natijasidir.","Kretschmer o‘smirlikdagi affektiv holatlarni inkor etgan."],"B"],
["Gesell va Hall taraqqiyotni qanday model asosida tushuntirgan?",["Biogenetik model; regressiya, stagnatsiya va progressiya.","Dialektik model; muvozanat, integratsiya va yangilanish.","Sotsiogenetik model; ijtimoiylashuv va moslashuv.","Psixodinamik model; ishonch va shubha."],"B"],
["Sotsiogenetik nazariyaga oid qaysi ma’lumot xato?",["Inson biologik mavjudot bo‘lib tug‘iladi, ijtimoiy muhitda shaxsga aylanadi.","Rollar nazariyasida jamiyat status va unga mos xulqni belgilaydi.","Individual tajriba nazariyasiga Kurt Lewin asos solgan.","Fazoviy zarurat maydoni nazariyasida xulq ehtiyoj va maqsadlar bilan bog‘liq."],"C"],
["Psixogenetik yondashuvning asosiy farqi nimada?",["Biologik va ijtimoiy omillarni inkor etadi.","Biologik va ijtimoiy omillarni inkor etmay, psixik jarayonlar rivojiga urg‘u beradi.","Faqat ijtimoiy rollarni o‘rganadi.","Faqat tana tuzilishini o‘rganadi."],"B"],
["Erikson davrlari mosligini toping: 1. Ilk bolalik; 2. O‘yin yoshi; 3. O‘spirinlik; 4. Yetuklik. a) Individuallikni anglash; b) Mustaqillik yoki uyat; c) Samaradorlik yoki turg‘unlik; d) Tashabbuskorlik.",["1-b, 2-d, 3-a, 4-c","1-d, 2-b, 3-c, 4-a","1-b, 2-a, 3-d, 4-c","1-c, 2-d, 3-a, 4-b"],"A"],
["Eriksonning oltinchi va sakkizinchi davrlari mazmunini toping.",["Oltinchi — mehnatsevarlik; sakkizinchi — yolg‘izlik.","Oltinchi — yaqinlik va sevgi yoki yolg‘izlik; sakkizinchi — hayotdan qoniqish yoki umidsizlik.","Oltinchi — ishonch; sakkizinchi — individuallik.","Har ikkisi o‘qishdagi qiyinchiliklar bilan bog‘liq."],"B"],
["Spranger qarashlariga ko‘ra qaysi fikr noto‘g‘ri?",["Qizlarda 13–19, yigitlarda 14–22 yosh oralig‘ini muhim deb hisoblagan.","Bu davrda refleksiya va individuallik anglanadi.","14–19 yoshdagi inqiroz o‘z imkoniyatlarini anglash, tanholik va tushunilmaslik hissi bilan bog‘liq.","14–19 yoshdagi inqiroz bolalikdan kattalikka o‘tish, 12–13 yoshdagi inqiroz esa tanholik bilan bog‘liq."],"C"],
["Piaget intellekt rivojlanish bosqichlari ketma-ketligini toping.",["Sensomotor 0–2; konkret 2–7; operatsiyalargacha 7–11; formal 11–12 dan.","Sensomotor 0–2; operatsiyalargacha 2–7; konkret 7–11; formal 11–12 dan.","Operatsiyalargacha 0–2; sensomotor 2–7; formal 7–11; konkret 11–12 dan.","Sensomotor 0–3; operatsiyalargacha 3–7; konkret 7–12; formal 12–18."],"B"],
["Henri Wallon tasnifiga mos javobni toping.",["Kognitiv jarayonlar: sensomotor, konkret, formal.","Motivatsion jarayonlar: chaqaloqlik, mehnatni anglash.","Emotsional va ijtimoiy jarayonlar: impulsiv harakatlar, emotsional rivojlanish, sensomotor uyg‘unlashuv, personalizm.","Biologik instinktlar: go‘daklik, o‘yin, yetuklik."],"C"],
["Vygotskiy inqiroz davrlari ketma-ketligini toping.",["Go‘daklik 2 oy–1 yosh; 1 yosh inqirozi; ilk bolalik 1–3; 3 yosh inqirozi; maktabgacha 3–7; 7 yosh inqirozi; maktab yoshi 8–12; 12 yosh inqirozi; o‘smirlik 14–18; 17 yosh inqirozi.","Chaqaloqlik 0–1; 1 yosh inqirozi; ilk bolalik 1–3; 3 yosh inqirozi; maktabgacha 3–6; 6 yosh inqirozi; maktab yoshi 7–11; 13 yosh inqirozi; o‘smirlik 14–17.","Go‘daklik 0–1; 2 yosh inqirozi; ilk bolalik 2–4; 4 yosh inqirozi; maktabgacha 4–7; 7 yosh inqirozi; maktab yoshi 7–11; 11 yosh inqirozi; o‘smirlik 12–16.","Go‘daklik 2 oy–1 yosh; 1 yosh inqirozi; ilk bolalik 1–3; 3 yosh inqirozi; maktabgacha 3–7; 7 yosh inqirozi; maktab yoshi 7–11; 13 yosh inqirozi; o‘smirlik 14–18; 18 yosh inqirozi."],"A"],
["Bojovich va Elkonin tasniflarini qiyoslang.",["Bojovich rolli o‘yinlar va o‘qish faoliyatini, Elkonin motivatsion rivojlanishni asos qilgan.","Bojovich motivatsion rivojlanishni, Elkonin yetakchi faoliyat turlarini asos qilgan.","Bojovich faqat kognitiv rivojlanishni, Elkonin sakkiz psixosotsial bosqichni asos qilgan.","Har ikkisi faqat biogenetik qonuniyatlarga asoslangan."],"B"],
["Elkonin tasnifida yosh va yetakchi faoliyat mosligini toping: 1. Go‘daklik; 2. Ilk bolalik; 3. O‘smirlik; 4. Ilk o‘spirinlik. a) Yaqin muloqot va o‘zini anglash; b) Kasb tanlash va ta’lim; c) Emotsional muloqot; d) Predmetlar bilan harakat.",["1-c, 2-d, 3-a, 4-b","1-d, 2-c, 3-b, 4-a","1-c, 2-a, 3-d, 4-b","1-b, 2-d, 3-a, 4-c"],"A"],
["Rubinshteyn, Platonov, Parsons va Mead qarashlari mosligini toping: 1. Rubinshteyn; 2. Platonov; 3. Parsons va Mead. a) Ijtimoiy rol va faoliyat; b) Ijtimoiy rollar va mavqe; c) Ichki sharoitlar majmuasi.",["1-a, 2-c, 3-b","1-c, 2-a, 3-b","1-b, 2-a, 3-c","1-c, 2-b, 3-a"],"B"],
["Platonov shaxs tuzilmasining tarkibiy qismlarini toping.",["Yo‘nalganlik; ijtimoiy tajriba; psixologik aks ettirish shakllari; biologik jihatdan shartlangan xususiyatlar.","Endopsixika; ekzopsixika; individuallik; subyektlik.","Psixik jarayonlar; holatlar; xususiyatlar.","O‘tmishdagi, hozirgi, kelajakdagi, ideal va dinamik Men."],"A"],
["Odam, individ, shaxs va individuallik haqidagi qaysi fikr mos emas?",["Odam ong va tafakkurga ega biologik mavjudotdir.","Shaxs ijtimoiy-psixologik sifatlar majmuasidir.","Psixik xususiyatlari bir xil bo‘lgan ikki inson mavjud bo‘lishi mumkin.","Individ lotincha individuum — ajralmas, alohida zot."],"C"],
["Psixik hodisalarni uch guruhga ajratishning ilmiy-amaliy ahamiyati nima?",["Tana tuzilishi va ruhiy xususiyatlar bog‘liqligini isbotlaydi.","Psixikaning tuzilishini tizimli tushuntiradi.","Faqat ijtimoiy muhit ta’sirini asoslaydi.","Tarixiy bosqichlarni taqqoslaydi."],"B"],
["Insonni o‘rganishga oid yo‘nalishlardan qaysi biri kirmaydi?",["Inson va tabiat; inson va jamiyat.","Inson va texnika; inson va madaniyat.","Inson va ma’naviyat; inson va koinot.","Inson va g‘ayritabiiy kuchlar; inson va irsiy kodlar."],"D"],
["Har qanday shaxs subyekt bo‘la olmasligi qanday asoslanadi?",["Subyekt faqat biologik ehtiyojlarni qondiradi.","Subyekt ongli faoliyat yuritib, o‘z harakatlarini boshqaradi; shaxs esa ijtimoiy munosabatlarda shakllanadi.","Har qanday shaxs harakatlarini ongli boshqaradi.","Subyekt bo‘lish uchun faqat endopsixika kifoya."],"B"],
["Men obrazining beshta turini aniqlang.",["Biologik, psixologik, ijtimoiy, ma’naviy, jismoniy Men.","Real, ko‘zgudagi, ijtimoiy, kasbiy, oilaviy Men.","O‘tmishdagi, hozirgi, kelajakdagi, ideal, dinamik Men.","Ongli, ongsiz, ongosti, subyektiv, obyektiv Men."],"C"],
["Freud ta’limoti va boshqa yo‘nalishlar o‘rtasidagi munosabat haqida to‘g‘ri xulosani toping.",["Freud ta’limoti biologizmga yaqin: ongsiz biologik mayllar va libido xulqqa ta’sir qiladi; unga qarama-qarshi yo‘nalish sifatida sotsiogenetik yondashuv shakllangan.","Freud sotsiogenetik nazariyaning asoschisi bo‘lgan.","Freud xulqni faqat ongli ijtimoiy rollar bilan tushuntirgan.","Freud Lewin nazariyasi bilan bir xil bo‘lib, biologik omillarni inkor etadi."],"A"]
];

let current=0, answers={}, time=1800, interval;

function startTest(){
 document.getElementById('start').style.display='none';
 document.getElementById('testArea').style.display='block';
 showQuestion();
 interval=setInterval(()=>{
 time--;
 let m=Math.floor(time/60),s=time%60;
 document.getElementById('timer').textContent=
 String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
 if(time<=0)finish();
 },1000);
}
function showQuestion(){
 let q=questions[current];
 document.getElementById('counter').textContent=`Savol ${current+1} / 25`;
 document.getElementById('question').textContent=(current+1)+'. '+q[0];
 document.getElementById('progress').style.width=((current+1)/25*100)+'%';
 let box=document.getElementById('options');box.innerHTML='';
 q[1].forEach((op,i)=>{
 let b=document.createElement('button');
 b.className='option'+(answers[current]===String.fromCharCode(65+i)?' selected':'');
 b.textContent=String.fromCharCode(65+i)+') '+op;
 b.onclick=()=>{
 answers[current]=String.fromCharCode(65+i);
 showQuestion();
 };
 box.appendChild(b);
 });
}
function next(){if(current<24){current++;showQuestion()}}
function prev(){if(current>0){current--;showQuestion()}}
function finish(){
 if(document.getElementById('testArea').style.display==='none')return;
 clearInterval(interval);
 let correct=0,html='';
 questions.forEach((q,i)=>{
 let right=q[2],user=answers[i]||'Javob berilmagan';
 if(user===right)correct++;
 html+=`<p>${i+1}. Siz: <b>${user}</b> | To‘g‘ri: <b>${right}</b> ${user===right?'✅':'❌'}</p>`;
 });
 document.getElementById('testArea').style.display='none';
 document.getElementById('result').style.display='block';
 document.getElementById('score').textContent=correct+' / 25';
 document.getElementById('percent').textContent='Natija: '+(correct*4)+'%';
 document.getElementById('details').innerHTML=html;
}
</script>
</body>
</html>

</script></body>
</html>
