<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#10172b">
<title>ATTESTATSIYA AI PRO</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>

<style>
:root{
 --bg:#0b1020;--side:#101a30;--panel:#17243c;
 --card:#1b2b47;--blue:#568cff;--purple:#8b6cff;
 --text:#f3f6ff;--muted:#a9b8d0;--green:#22c997;
 --border:#2b3c5c;
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font-family:Arial,sans-serif}
button,input{font:inherit}
button{cursor:pointer;border:0}
.app{display:flex;min-height:100vh}
.sidebar{
 width:250px;background:var(--side);padding:20px 14px;
 border-right:1px solid var(--border);flex-shrink:0;
}
.logo{font-size:19px;font-weight:bold;padding:12px 8px 22px}
.logo span{color:var(--blue)}
.navbtn{
 display:block;width:100%;text-align:left;padding:13px;
 margin:5px 0;border-radius:10px;background:transparent;
 color:#c7d4e9;font-size:14px;
}
.navbtn:hover,.navbtn.active{background:#24385d;color:white}
.main{flex:1;min-width:0}
.topbar{
 padding:17px 22px;border-bottom:1px solid var(--border);
 display:flex;justify-content:space-between;align-items:center;
 background:#10182a;position:sticky;top:0;z-index:5;
}
.topbar b{font-size:14px}
.avatar{background:#304b7a;border-radius:50%;padding:10px}
.content{max-width:1150px;margin:auto;padding:24px}
.page{display:none}
.page.active{display:block}
.hero{
 padding:28px;border-radius:18px;
 background:linear-gradient(120deg,#174b8e,#53378e);
 margin-bottom:22px;
}
.hero h1{font-size:27px;margin:0 0 10px}
.hero p{color:#e1eaff;line-height:1.6}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin:18px 0}
.stat,.box,.menu-card,.topic-card{
 background:var(--panel);border:1px solid var(--border);
 border-radius:14px;padding:17px;
}
.stat strong{display:block;font-size:25px;color:#8db7ff;margin-bottom:6px}
.stat small,.muted{color:var(--muted)}
.menu-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.menu-card{background:linear-gradient(145deg,#1c3153,#142139)}
.menu-card .icon{font-size:28px}
.menu-card h3{margin:10px 0}
.menu-card p{font-size:13px;line-height:1.5;color:var(--muted);min-height:40px}
.primary{
 background:linear-gradient(100deg,var(--blue),var(--purple));
 color:white;padding:11px 16px;border-radius:9px;
}
.secondary{background:#304361;color:white;padding:10px 14px;border-radius:9px}
.search{
 width:100%;padding:14px;border-radius:10px;
 border:1px solid var(--border);background:#121e33;color:white;
 margin:12px 0 18px;outline:none;
}
h2{color:#a8c9ff}
.topic-list{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.topic-card{cursor:pointer;transition:.2s}
.topic-card:hover{border-color:var(--blue);transform:translateY(-2px)}
.topic-card h3{font-size:15px;margin:0 0 9px}
.topic-card p{font-size:12px;color:var(--muted);line-height:1.5}
.badge{font-size:10px;background:#29466f;color:#b8d5ff;padding:5px 8px;border-radius:20px}
.article{background:var(--panel);border:1px solid var(--border);border-radius:15px;padding:22px;line-height:1.8}
.article h2{margin-top:0}
.article h3{color:#9fc2ff;margin-top:22px}
.article p{color:#e0e8f5}
.article li{margin-bottom:8px;color:#d9e3f3}
.article strong{color:#fff}
.article-actions{display:flex;gap:10px;flex-wrap:wrap;margin:15px 0}
.back{background:#304361;color:white;padding:10px 14px;border-radius:9px;margin-bottom:15px}
.small{font-size:12px;color:var(--muted)}
.question-option{
 display:block;width:100%;text-align:left;background:#243651;
 color:white;padding:14px;border-radius:9px;margin:9px 0;
}
.question-option.selected{background:#155c50;border:1px solid var(--green)}
.question-option.correct{background:#126342}
.question-option.wrong{background:#813a48}
.progress{height:7px;background:#293a54;border-radius:10px;overflow:hidden}
.progress div{height:100%;background:var(--green);width:0}
#timer{font-size:23px;color:#ffcf70;font-weight:bold;margin:14px 0}
.result-card{padding:25px;background:linear-gradient(120deg,#174c70,#46347d);border-radius:15px}
footer{text-align:center;color:#7285a3;padding:25px;font-size:12px}
.mobile-menu{display:none}
@media(max-width:800px){
 .sidebar{display:none;position:fixed;z-index:20;height:100vh;overflow:auto;width:260px}
 .sidebar.open{display:block}
 .mobile-menu{display:inline-block;background:#263b60;color:white;padding:9px;border-radius:8px}
 .content{padding:15px}
 .menu-grid{grid-template-columns:repeat(2,1fr)}
 .stats{grid-template-columns:repeat(3,1fr)}
}
@media(max-width:520px){
 .menu-grid,.topic-list{grid-template-columns:1fr}
 .hero h1{font-size:22px}
 .stats{grid-template-columns:1fr}
}
</style>
</head>

<body>
<div class="app">

<aside class="sidebar" id="sidebar">
 <div class="logo">🧠 ATTESTATSIYA <span>AI PRO</span></div>
 <button class="navbtn active" onclick="go('home',this)">🏠 Bosh sahifa</button>
 <button class="navbtn" onclick="go('psych',this)">🧠 Psixologiya</button>
 <button class="navbtn" onclick="go('ped',this)">📚 Pedagogika</button>
 <button class="navbtn" onclick="go('standard',this)">📋 Kasbiy standart</button>
 <button class="navbtn" onclick="startTest()">📝 Attestatsiya testlari</button>
 <button class="navbtn" onclick="go('history',this);showHistory()">📊 Natijalar</button>
 <button class="navbtn" onclick="go('profile',this);loadProfile()">👤 Mening profilim</button>
 <div class="small" style="margin:30px 8px">PRO EDITION • 2026</div>
</aside>

<main class="main">
 <div class="topbar">
  <div>
   <button class="mobile-menu" onclick="toggleMenu()">☰</button>
   <b>Bilim — muvaffaqiyat kaliti</b>
  </div>
  <div class="avatar">👤</div>
 </div>

 <div class="content">

 <!-- BOSH SAHIFA -->
 <section id="home" class="page active">
  <div class="hero">
   <h1>ATTESTATSIYA AI PRO</h1>
   <p>Psixologlar uchun nazariy bilimlar, kasbiy tayyorgarlik va attestatsiya sinovlari platformasi.</p>
   <button class="primary" onclick="startTest()">Testni boshlash →</button>
  </div>

  <div class="stats">
   <div class="stat"><strong id="statTopics">40</strong><small>O‘quv mavzulari</small></div>
   <div class="stat"><strong id="statTests">0</strong><small>Ishlangan testlar</small></div>
   <div class="stat"><strong id="statRead">0</strong><small>O‘qilgan mavzular</small></div>
  </div>

  <h2>O‘quv bo‘limlari</h2>
  <div class="menu-grid">
   <div class="menu-card"><div class="icon">🧠</div><h3>Psixologiya</h3><p>Umumiy, yosh davrlari, shaxs, bilish jarayonlari va psixodiagnostika.</p><button class="primary" onclick="go('psych')">Bo‘limni ochish</button></div>
   <div class="menu-card"><div class="icon">📚</div><h3>Pedagogika</h3><p>Ta’lim, tarbiya, metodlar, pedagogik mahorat va inklyuziv ta’lim.</p><button class="primary" onclick="go('ped')">Bo‘limni ochish</button></div>
   <div class="menu-card"><div class="icon">📋</div><h3>Kasbiy standart</h3><p>Maktab psixologining kasbiy faoliyati va vazifalari.</p><button class="primary" onclick="go('standard')">Bo‘limni ochish</button></div>
   <div class="menu-card"><div class="icon">📝</div><h3>Attestatsiya testi</h3><p>Bilimingizni savollar orqali tekshiring.</p><button class="primary" onclick="startTest()">Test ishlash</button></div>
   <div class="menu-card"><div class="icon">📊</div><h3>Natijalar</h3><p>O‘zlashtirish va testlar tarixini kuzating.</p><button class="primary" onclick="go('history');showHistory()">Ko‘rish</button></div>
   <div class="menu-card"><div class="icon">👤</div><h3>Profil</h3><p>Telegram hisobingiz ma’lumotlari.</p><button class="primary" onclick="go('profile');loadProfile()">Profil</button></div>
  </div>
 </section>

 <!-- PSIXOLOGIYA -->
 <section id="psych" class="page">
  <button class="back" onclick="go('home')">← Bosh sahifa</button>
  <h2>🧠 Psixologiya kutubxonasi</h2>
  <p class="muted">Mavzuni tanlang. Nazariy ma’lumotlar, tushunchalar va olimlar qarashlarini o‘rganing.</p>
  <input class="search" placeholder="Psixologiya mavzularidan qidirish..." oninput="filterTopics('psychList',this.value)">
  <div id="psychList" class="topic-list"></div>
 </section>

 <!-- PEDAGOGIKA -->
 <section id="ped" class="page">
  <button class="back" onclick="go('home')">← Bosh sahifa</button>
  <h2>📚 Pedagogika kutubxonasi</h2>
  <input class="search" placeholder="Pedagogika mavzularidan qidirish..." oninput="filterTopics('pedList',this.value)">
  <div id="pedList" class="topic-list"></div>
 </section>

 <!-- STANDART -->
 <section id="standard" class="page">
  <button class="back" onclick="go('home')">← Bosh sahifa</button>
  <h2>📋 Kasbiy standart</h2>
  <p class="muted">Maktab psixologining kasbiy faoliyati bo‘yicha o‘quv materiallari. Rasmiy hujjat bandlari bilan solishtirib foydalaning.</p>
  <div id="standardList" class="topic-list"></div>
 </section>

 <!-- MAQOLA -->
 <section id="article" class="page">
  <button class="back" onclick="backToLibrary()">← Bo‘limga qaytish</button>
  <div id="articleContent" class="article"></div>
 </section>

 <!-- TEST -->
 <section id="test" class="page">
  <button class="back" onclick="go('home')">← Chiqish</button>
  <h2>📝 Attestatsiya sinovi</h2>
  <div id="timer">60:00</div>
  <div class="progress"><div id="progressBar"></div></div>
  <p id="qNumber" class="muted"></p>
  <div class="box">
   <h3 id="qText"></h3>
   <div id="qOptions"></div>
  </div>
  <button class="secondary" onclick="prevQ()">← Oldingi</button>
  <button class="primary" onclick="nextQ()">Keyingi →</button>
  <button class="primary" style="background:#16845e" onclick="finishTest()">Testni yakunlash</button>
 </section>

 <!-- NATIJA -->
 <section id="result" class="page">
  <h2>📊 Test natijasi</h2>
  <div class="result-card">
   <h1 id="resultScore"></h1>
   <h2 id="resultPercent"></h2>
   <p id="resultMessage"></p>
  </div>
  <br>
  <button class="primary" onclick="showReview()">Javoblarni tahlil qilish</button>
  <button class="secondary" onclick="go('home')">Bosh sahifa</button>
 </section>

 <section id="review" class="page">
  <button class="back" onclick="go('result')">← Natijaga qaytish</button>
  <h2>Javoblar tahlili</h2>
  <div id="reviewList"></div>
 </section>

 <section id="history" class="page">
  <button class="back" onclick="go('home')">← Bosh sahifa</button>
  <h2>📊 Natijalar tarixi</h2>
  <div id="historyList"></div>
 </section>

 <section id="profile" class="page">
  <button class="back" onclick="go('home')">← Bosh sahifa</button>
  <h2>👤 Mening profilim</h2>
  <div class="box">
   <h3 id="profileName">Foydalanuvchi</h3>
   <p id="profileId" class="muted"></p>
   <p id="profileUsername" class="muted"></p>
  </div>
 </section>

 </div>
 <footer>ATTESTATSIYA AI PRO • Mustaqil tayyorgarlik platformasi</footer>
</main>
</div>

<script>
/* NAVIGATSIYA */
let previousLibrary='psych';
function go(id,btn){
 document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));
 document.getElementById(id).classList.add('active');
 document.querySelectorAll('.navbtn').forEach(x=>x.classList.remove('active'));
 if(btn)btn.classList.add('active');
 let side=document.getElementById('sidebar');
 if(window.innerWidth<=800)side.classList.remove('open');
 if(['psych','ped','standard'].includes(id))previousLibrary=id;
}
function toggleMenu(){document.getElementById('sidebar').classList.toggle('open')}
function backToLibrary(){go(previousLibrary)}

/* TELEGRAM */
const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand()}

/* MA’LUMOTLAR BAZASI */
const psychData=[
["Umumiy psixologiya",`
<h3>Psixologiya fanining predmeti va vazifalari</h3>
<p>Psixologiya — psixika, uning namoyon bo‘lish shakllari, rivojlanish qonuniyatlari va faoliyat mexanizmlarini o‘rganuvchi fan. Psixologiya insonning bilish jarayonlari, hissiyoti, irodasi, individual xususiyatlari va shaxslararo munosabatlarini ilmiy jihatdan tahlil qiladi.</p>
<h3>Psixika tushunchasi</h3>
<p>Psixika — obyektiv borliqning miya faoliyati orqali subyektiv aks etishidir. U insonning muhitga moslashishi, faoliyatni rejalashtirishi, xatti-harakatini boshqarishi va voqelikni anglashiga imkon beradi.</p>
<h3>Psixik hodisalarning guruhlari</h3>
<ul><li><b>Psixik jarayonlar:</b> sezgi, idrok, diqqat, xotira, tafakkur, xayol, nutq.</li><li><b>Psixik holatlar:</b> kayfiyat, stress, affekt, ruhiy zo‘riqish, ilhom.</li><li><b>Psixik xususiyatlar:</b> temperament, xarakter, qobiliyat, ehtiyoj va motivlar tizimi.</li></ul>
<h3>Psixologiyaning asosiy vazifalari</h3>
<p>Psixik hodisalarni tavsiflash, tushuntirish, ularning rivojlanish qonuniyatlarini aniqlash, bashorat qilish va amaliy faoliyatda psixologik yordam ko‘rsatish.</p>
<h3>Asosiy olimlar</h3>
<p><b>Vilgelm Vundt</b> — eksperimental psixologiya rivojiga katta hissa qo‘shgan, 1879-yilda Leypsigda psixologik laboratoriya tashkil qilgan.</p>
<p><b>Uilyam Jeyms</b> — funksional yondashuv vakili, ongning moslashuvdagi vazifalariga e’tibor qaratgan.</p>
<p><b>S.L. Rubinshteyn</b> — ong va faoliyat birligi tamoyilini rivojlantirgan.</p>
<p><b>I.M. Sechenov</b> — reflektor faoliyat haqidagi ilmiy qarashlari bilan tanilgan.</p>
<p><b>I.P. Pavlov</b> — shartli reflekslar va oliy nerv faoliyati haqidagi ta’limotni rivojlantirgan.</p>
<h3>Misol</h3><p>O‘quvchi imtihon oldidan xavotirlanadi, diqqatini jamlaydi, oldingi bilimlarini xotiradan tiklaydi va savolga javob beradi. Bu vaziyatda hissiy holat, diqqat, xotira va tafakkur birgalikda ishtirok etadi.</p>`],

["Psixologiyaning metodlari va tamoyillari",`
<h3>Ilmiy metod tushunchasi</h3>
<p>Psixologik metod — psixik hodisalar haqida ishonchli ma’lumot olish, ularni o‘rganish va tahlil qilish usulidir.</p>
<h3>Asosiy metodlar</h3>
<ul><li><b>Kuzatish:</b> xulq-atvorni tabiiy sharoitda maqsadli va tizimli qayd etish.</li><li><b>Eksperiment:</b> maxsus tashkil etilgan sharoitda omillar ta’sirini o‘rganish.</li><li><b>Suhbat:</b> savol-javob orqali ma’lumot yig‘ish.</li><li><b>Anketa:</b> yozma savollar orqali ko‘p respondentdan ma’lumot olish.</li><li><b>Test:</b> standartlashtirilgan topshiriqlar yordamida xususiyatlarni baholash.</li><li><b>Sotsiometriya:</b> kichik guruhdagi shaxslararo tanlov va munosabatlarni o‘rganish.</li><li><b>Faoliyat mahsulini tahlil qilish:</b> yozma ish, rasm, loyiha va boshqa natijalarni o‘rganish.</li></ul>
<h3>Eksperiment turlari</h3>
<p>Laboratoriya eksperimenti nazorat qilinadigan maxsus sharoitda, tabiiy eksperiment esa odatiy hayotiy vaziyatga yaqin sharoitda o‘tkaziladi.</p>
<h3>Psixologik tadqiqot tamoyillari</h3>
<p>Determinizm, rivojlanish, ong va faoliyat birligi, tizimlilik, xolislik va individual yondashuv muhim metodologik tamoyillardir.</p>
<h3>Etik talablar</h3>
<p>Ishtirokchining xabardor roziligi, maxfiylik, zarar yetkazmaslik, natijalarni soxtalashtirmaslik va metodikani maqsadga muvofiq qo‘llash talab etiladi.</p>`],

["Sezgi va idrok",`
<h3>Sezgi</h3><p>Sezgi — predmet va hodisalarning alohida xususiyatlarini sezgi a’zolari orqali aks ettiruvchi eng sodda bilish jarayoni. Masalan, rangni ko‘rish, tovushni eshitish, hidni sezish.</p>
<h3>Sezgi turlari</h3><ul><li>Ko‘rish sezgisi</li><li>Eshitish sezgisi</li><li>Hid bilish va ta’m bilish</li><li>Teri-tuyush sezgilari</li><li>Harakat va tana holatini sezish</li><li>Organik sezgilar</li></ul>
<h3>Sezgining xususiyatlari</h3><p>Sezgirlik, sezgi chegarasi, adaptatsiya, sensibilizatsiya, sinesteziya va kontrast hodisalari.</p>
<h3>Idrok</h3><p>Idrok — predmet va hodisalarni ularning belgilari o‘zaro bog‘langan yaxlit obraz sifatida aks ettirish jarayoni. Idrok sezgilar asosida shakllanadi, lekin oddiy sezgilar yig‘indisidan iborat emas.</p>
<h3>Idrok xususiyatlari</h3><ul><li><b>Predmetlilik:</b> idrok obrazining muayyan predmetga tegishliligi.</li><li><b>Yaxlitlik:</b> obyektni butun holda qabul qilish.</li><li><b>Konstantlik:</b> sharoit o‘zgarsa ham ayrim xususiyatlarni nisbatan barqaror qabul qilish.</li><li><b>Ma’nolilik:</b> idrok etilgan narsani anglash.</li><li><b>Tanlovchanlik:</b> ayrim obyektlarga ko‘proq e’tibor qaratish.</li></ul>
<h3>Appersepsiya</h3><p>Idrokning avvalgi tajriba, bilim, qiziqish va shaxsiy holatga bog‘liqligi appersepsiya deyiladi.</p>
<h3>Misol</h3><p>Bir xil matnni mutaxassis va boshlovchi turlicha tushunishi mumkin: ularning bilim va tajribasi idrok mazmuniga ta’sir qiladi.</p>`],

["Diqqat",`
<h3>Diqqat tushunchasi</h3><p>Diqqat — ongning muayyan obyekt yoki faoliyatga yo‘naltirilishi va unda jamlanishidir. Diqqat mustaqil bilish mazmunini bermaydi, balki boshqa jarayonlarning samarali kechishiga xizmat qiladi.</p>
<h3>Diqqat turlari</h3><ul><li><b>Ixtiyorsiz diqqat:</b> kuchli, yangi yoki kutilmagan ta’sir natijasida beixtiyor yuzaga keladi.</li><li><b>Ixtiyoriy diqqat:</b> ongli maqsad va iroda yordamida boshqariladi.</li><li><b>Ixtiyoriydan keyingi diqqat:</b> faoliyatga qiziqish ortishi sababli zo‘riqish kamaygan holda davom etadi.</li></ul>
<h3>Diqqat xususiyatlari</h3><p><b>Hajm</b> — bir vaqtning o‘zida qamrab olinadigan obyektlar miqdori. <b>Barqarorlik</b> — diqqatni ma’lum vaqt saqlash. <b>Ko‘chish</b> — bir faoliyatdan boshqasiga o‘tish. <b>Taqsimlanish</b> — bir necha vazifani bir vaqtda nazorat qilish. <b>To‘planish</b> — diqqatning bitta obyektga jamlanishi.</p>
<h3>Diqqatni rivojlantirish</h3><p>Vazifani aniq belgilash, chalg‘ituvchi omillarni kamaytirish, ish va dam olishni almashlab borish, mashqlar va o‘zini nazorat qilish foydali.</p>
<h3>Maktab psixologi uchun</h3><p>O‘quvchining diqqatidagi qiyinchilikni baholashda faqat bitta kuzatuvga tayanilmaydi. Yosh, uyqu, hissiy holat, o‘quv muhiti va sog‘liq omillari ham hisobga olinadi.</p>`],

["Xotira",`
<h3>Xotira ta’rifi</h3><p>Xotira — tajribani esda olib qolish, saqlash, qayta esga tushirish va tanib olish jarayonlari majmui.</p>
<h3>Xotira jarayonlari</h3><ul><li><b>Esda olib qolish:</b> axborotni kodlash va mustahkamlash.</li><li><b>Saqlash:</b> ma’lumotning vaqt davomida saqlanishi.</li><li><b>Esga tushirish:</b> avval o‘zlashtirilgan ma’lumotni tiklash.</li><li><b>Tanib olish:</b> oldin uchragan narsani qayta ko‘rganda tanish.</li><li><b>Unutish:</b> ma’lumotni qayta tiklash qiyinlashishi yoki imkonsiz bo‘lishi.</li></ul>
<h3>Xotira turlari</h3><p>Harakat, obrazli, so‘z-mantiqiy va emotsional xotira. Shuningdek, qisqa muddatli, uzoq muddatli va operativ xotira farqlanadi.</p>
<h3>Esda olib qolishga ta’sir etuvchi omillar</h3><p>Qiziqish, ma’no, takrorlash, diqqat, hissiy ahamiyat, avvalgi bilimlar va uyqu xotira samaradorligiga ta’sir ko‘rsatadi.</p>
<h3>O‘qishda samarali usullar</h3><ul><li>Ma’noli guruhlash va reja tuzish.</li><li>O‘qilgan mavzuni o‘z so‘zi bilan qayta aytish.</li><li>Oraliqli takrorlash.</li><li>O‘zini savol-javob orqali tekshirish.</li><li>Misollar bilan bog‘lash.</li></ul>
<h3>Olimlar</h3><p>Hermann Ebbinghaus xotirani eksperimental o‘rganishga katta hissa qo‘shgan va unutish jarayonini tadqiq qilgan.</p>`],

["Tafakkur va nutq",`
<h3>Tafakkur</h3><p>Tafakkur — borliqni umumlashtirilgan va bilvosita aks ettirish, muammolarni hal qilish hamda munosabatlarni anglash jarayoni.</p>
<h3>Tafakkur amallari</h3><ul><li><b>Analiz:</b> butunni qismlarga ajratib o‘rganish.</li><li><b>Sintez:</b> qismlarni yaxlit tizimga birlashtirish.</li><li><b>Taqqoslash:</b> o‘xshash va farqli tomonlarni aniqlash.</li><li><b>Umumlashtirish:</b> umumiy belgilarni ajratish.</li><li><b>Abstraksiyalash:</b> muhim belgini ajratib, ikkinchi darajali belgilarni chetga surish.</li><li><b>Konkretlashtirish:</b> umumiy qoida yoki tushunchani aniq misolda ko‘rsatish.</li></ul>
<h3>Tafakkur shakllari</h3><p>Tushuncha, hukm va xulosa chiqarish. Tafakkur ko‘rgazmali-harakat, ko‘rgazmali-obrazli va so‘z-mantiqiy shakllarda namoyon bo‘lishi mumkin.</p>
<h3>Nutq</h3><p>Nutq — til vositasida fikr almashish, axborot yetkazish va o‘z fikrini ifodalash jarayoni. Tashqi nutq og‘zaki va yozma, ichki nutq esa fikrlash jarayoniga xizmat qiladi.</p>
<h3>Muammoli fikrlash</h3><p>Muammoni anglash, ma’lumot yig‘ish, taxmin ilgari surish, yechimni tekshirish va xulosa chiqarish bosqichlari muhim.</p>
<h3>Pedagogik misol</h3><p>O‘quvchi matematik masalani yechishda shartni tahlil qiladi, ma’lumotlarni taqqoslaydi, yechim rejasini tuzadi va natijani tekshiradi.</p>`],

["Xayol",`
<h3>Xayol tushunchasi</h3><p>Xayol — avvalgi tajriba elementlarini qayta birlashtirish orqali yangi obrazlar va tasavvurlar yaratish jarayoni.</p>
<h3>Xayol turlari</h3><ul><li><b>Ixtiyorsiz xayol:</b> maxsus maqsadsiz yuzaga keladi.</li><li><b>Ixtiyoriy xayol:</b> ongli maqsad asosida boshqariladi.</li><li><b>Qayta tiklovchi xayol:</b> tavsif yoki chizma asosida obraz yaratish.</li><li><b>Ijodiy xayol:</b> yangi, original obraz va g‘oyalarni yaratish.</li><li><b>Orzu:</b> kelajakdagi istalgan holatni tasavvur qilish.</li></ul>
<h3>Xayol mexanizmlari</h3><p>Agglyutinatsiya, aksentirovka, giperbolizatsiya, sxemalashtirish va tipiklashtirish kabi usullar obraz yaratishda ishtirok etadi.</p>
<h3>Ta’limdagi ahamiyati</h3><p>Xayol ijodkorlik, loyihalash, muammoga noodatiy yechim topish va kelajakni rejalashtirishga yordam beradi.</p>`],

["Hissiyot va emotsiyalar",`
<h3>Emotsiya</h3><p>Emotsiya — insonning ehtiyojlari va vaziyatlarning ahamiyatiga munosabatini aks ettiruvchi kechinma.</p>
<h3>Emotsional holatlar</h3><ul><li><b>Kayfiyat:</b> nisbatan uzoq davom etadigan umumiy hissiy fon.</li><li><b>Affekt:</b> kuchli va qisqa muddatli hissiy portlash.</li><li><b>Stress:</b> talablar va imkoniyatlar o‘rtasidagi nomuvofiqlik sharoitida yuzaga keladigan zo‘riqish holati.</li><li><b>Frustratsiya:</b> maqsadga erishishga to‘siq uchraganda yuzaga keladigan holat.</li><li><b>Empatiya:</b> boshqa insonning hissiy holatini tushunish va unga hamdard bo‘lish.</li></ul>
<h3>Emotsiyaning vazifalari</h3><p>Baholash, motivatsiya, muloqot, moslashish va xatti-harakatni tartibga solish.</p>
<h3>Stressni boshqarish</h3><p>Muammoni bosqichlarga ajratish, nafasni me’yorlashtirish, jismoniy faollik, yordam so‘rash, vaqtni rejalashtirish va fikrlarni qayta baholash foydali strategiyalardir.</p>
<h3>Maktab psixologining vazifasi</h3><p>O‘quvchining emotsional holatini tinglash, xavfsiz muloqot muhitini yaratish, zarurat bo‘lsa ota-ona va tegishli mutaxassislar bilan hamkorlik qilish.</p>`],

["Iroda",`
<h3>Iroda tushunchasi</h3><p>Iroda — insonning ongli maqsadga erishish yo‘lida xatti-harakatini boshqarishi, qiyinchiliklarni yengishi va qarorini amalga oshirish jarayoni.</p>
<h3>Irodaviy sifatlar</h3><p>Maqsadga intiluvchanlik, qat’iyatlilik, mustaqillik, sabr-toqat, intizom, jasorat va o‘zini tuta bilish.</p>
<h3>Irodaviy harakat bosqichlari</h3><ol><li>Maqsadni anglash.</li><li>Motivlar kurashi va qaror qabul qilish.</li><li>Harakat rejasini tuzish.</li><li>Qarorni amalga oshirish.</li><li>Natijani baholash.</li></ol>
<h3>O‘zini boshqarish</h3><p>O‘z xatti-harakatini kuzatish, reja tuzish, chalg‘ituvchilarni kamaytirish, kichik vazifalardan boshlash va natijani tahlil qilish iroda rivojiga xizmat qiladi.</p>`],

["Shaxs psixologiyasi",`
<h3>Shaxs tushunchasi</h3><p>Shaxs — ijtimoiy munosabatlar jarayonida shakllanadigan, ongli faoliyat va xulq-atvor subyekti bo‘lgan inson.</p>
<h3>Individ, shaxs, individuallik</h3><p><b>Individ</b> — inson zotining alohida vakili. <b>Shaxs</b> — ijtimoiy munosabatlar va ongli faoliyat subyekti. <b>Individuallik</b> — insonni boshqalardan farqlovchi o‘ziga xos xususiyatlar majmui.</p>
<h3>Shaxs tuzilishiga oid yondashuvlar</h3><p>Psixologiyada shaxsning motivatsion sohasi, yo‘nalganligi, xarakteri, qobiliyati, temperamenti, o‘zini anglashi va ijtimoiy tajribasi o‘rganiladi.</p>
<h3>Shaxs rivojlanish omillari</h3><p>Irsiyat, ijtimoiy muhit, ta’lim-tarbiya, faoliyat, muloqot va shaxsning o‘z faolligi o‘zaro ta’sir ko‘rsatadi.</p>
<h3>Maslou ehtiyojlar nazariyasi</h3><p>Abraham Maslou ehtiyojlar ierarxiyasi g‘oyasini ilgari surgan. Odatda fiziologik ehtiyojlar, xavfsizlik, mansublik va muhabbat, hurmat hamda o‘zini ro‘yobga chiqarish ehtiyojlari ajratiladi. Bu modelni qat’iy va hamma uchun bir xil ketma-ketlik deb qabul qilmaslik kerak.</p>
<h3>O‘zini anglash</h3><p>O‘zini anglash — insonning o‘z imkoniyatlari, xususiyatlari, maqsadlari va jamiyatdagi o‘rnini tushunishi.</p>`],

["Temperament va xarakter",`
<h3>Temperament</h3><p>Temperament — psixik faoliyatning dinamik tomonlarini, jumladan tezlik, kuch, ritm va emotsional ta’sirchanlikni ifodalovchi individual xususiyatlar majmui.</p>
<h3>Klassik temperament turlari</h3><ul><li><b>Sangvinik:</b> faol, kirishimli, vaziyatga tez moslashishi bilan tavsiflanadi.</li><li><b>Xolerik:</b> jo‘shqin, tezkor, kuchli emotsional reaksiyalarga moyil.</li><li><b>Flegmatik:</b> vazmin, bosiq, barqaror, sekinroq moslashishi mumkin.</li><li><b>Melanxolik:</b> sezgir, ta’sirchan, kuchli kechinmalarga moyil bo‘lishi mumkin.</li></ul>
<h3>Temperament va xarakter farqi</h3><p>Temperament psixik faoliyatning dinamik xususiyatlarini ifodalasa, xarakter shaxsning munosabatlari va xulqida namoyon bo‘ladigan barqaror sifatlarni ifodalaydi.</p>
<h3>Xarakter xususiyatlari</h3><p>Mehnatga, odamlarga, o‘ziga va narsalarga munosabatda namoyon bo‘ladi. Masalan, mas’uliyatlilik, halollik, talabchanlik, mehribonlik va qat’iyatlilik.</p>
<h3>Pedagogik yondashuv</h3><p>Temperament turiga qarab bolani qat’iy yorliqlash mumkin emas. Har bir o‘quvchining individual xususiyatlari, tarbiyaviy muhiti va rivojlanish imkoniyatlari hisobga olinadi.</p>`],

["Qobiliyat va iste’dod",`
<h3>Qobiliyat</h3><p>Qobiliyat — faoliyatni muvaffaqiyatli egallash va bajarishga yordam beradigan individual psixologik xususiyatlar. Qobiliyat bilim va ko‘nikmaning o‘zi emas, balki ularni egallash sur’ati va samaradorligiga ta’sir qiluvchi imkoniyatdir.</p>
<h3>Qobiliyat turlari</h3><p>Umumiy qobiliyatlar ko‘plab faoliyat turlarida namoyon bo‘ladi. Maxsus qobiliyatlar esa muayyan soha — musiqa, matematika, til, sport yoki texnik faoliyat bilan bog‘liq.</p>
<h3>Iste’dod va mahorat</h3><p>Iste’dod — muayyan faoliyatda yuqori natijalarga erishish imkonini beruvchi qobiliyatlar uyg‘unligi. Mahorat esa bilim, mashq va tajriba orqali shakllanadigan yuqori darajadagi faoliyat ko‘nikmasidir.</p>
<h3>Qobiliyatni rivojlantirish</h3><p>Qiziqishlarni kuzatish, turli faoliyatlarni sinab ko‘rish, muntazam mashq, konstruktiv fikr-mulohaza va qulay rivojlantiruvchi muhit muhim.</p>`],

["Yosh davrlari psixologiyasi",`
<h3>Predmeti</h3><p>Yosh davrlari psixologiyasi inson psixikasining ontogenez davomida o‘zgarishi, rivojlanish shartlari, yoshga xos xususiyatlar va individual farqlarni o‘rganadi.</p>
<h3>Ontogenez</h3><p>Ontogenez — individning paydo bo‘lishidan hayotining oxirigacha bo‘lgan individual rivojlanish jarayoni.</p>
<h3>Rivojlanish omillari</h3><p>Biologik yetilish, ijtimoiy muhit, ta’lim-tarbiya, faoliyat, muloqot va shaxsning individual faolligi birgalikda ta’sir ko‘rsatadi.</p>
<h3>Yosh davrlarini o‘rganish</h3><p>Yosh davrlari chegaralari turli ilmiy maktablar va tasniflarda biroz farq qilishi mumkin. Shu sababli yoshni faqat kalendar bilan emas, rivojlanish vazifalari va individual holat bilan birga baholash zarur.</p>
<h3>Olimlar</h3><p><b>L.S. Vigotskiy:</b> madaniy-tarixiy rivojlanish yondashuvi, yaqin rivojlanish zonasi.</p><p><b>J. Piaje:</b> bolalarning kognitiv rivojlanish bosqichlari.</p><p><b>E. Erikson:</b> psixososial rivojlanish bosqichlari.</p><p><b>D.B. Elkonin:</b> yetakchi faoliyat va yosh davrlari muammolarini o‘rgangan.</p>`],

["Maktabgacha yosh psixologiyasi",`
<h3>Yosh davrining umumiy xususiyatlari</h3><p>Maktabgacha davrda nutq, tasavvur, ijtimoiy xulq, emotsional boshqaruv va bilish jarayonlari jadal rivojlanadi. O‘yin bolaning muhim faoliyat shakllaridan biridir.</p>
<h3>Syujetli-rolli o‘yin</h3><p>Bolalar kattalar faoliyati va ijtimoiy munosabatlarini o‘yin orqali modellashtiradi. O‘yin davomida rol, qoida, muloqot va tasavvur rivojlanadi.</p>
<h3>Bilish rivojlanishi</h3><p>Sezgi, idrok, xotira, diqqat va tafakkur asta-sekin murakkablashadi. Nutqning rivojlanishi bolaning tajribasini umumlashtirish va muloqot qilish imkoniyatini kengaytiradi.</p>
<h3>Emotsional-ijtimoiy rivojlanish</h3><p>Hissiyotlarni nomlash, navbat kutish, o‘rtoqlashish, qoidaga rioya qilish va nizolarni kattalar ko‘magida hal etish ko‘nikmalari shakllanadi.</p>
<h3>Psixologik kuzatuv</h3><p>Bolaning rivojlanishini baholashda o‘yin, nutq, muloqot, mustaqillik va kundalik faoliyat kuzatiladi. Bitta xatti-harakat asosida tashxis qo‘yilmaydi.</p>`],

["Kichik maktab yoshi psixologiyasi",`
<h3>Yosh davrining mazmuni</h3><p>Kichik maktab yoshi odatda maktab ta’limining dastlabki yillariga to‘g‘ri keladi. Bu davrda o‘quv faoliyati bolaning hayotida muhim o‘rin egallaydi.</p>
<h3>O‘quv faoliyati</h3><p>O‘quvchi o‘qituvchi ko‘rsatmasini tushunish, vazifani rejalashtirish, natijani tekshirish va bilimni qo‘llashni o‘rganadi.</p>
<h3>Bilish jarayonlari</h3><p>Ixtiyoriy diqqat, mantiqiy xotira, tahlil va umumlashtirish ko‘nikmalari rivojlanadi. Bu jarayonlar ta’lim mazmuni va mashqlar bilan qo‘llab-quvvatlanadi.</p>
<h3>O‘zini baholash</h3><p>O‘qituvchi va ota-onaning munosabati, muvaffaqiyat tajribasi va tengdoshlar bilan taqqoslash bolaning o‘zini baholashiga ta’sir qiladi.</p>
<h3>Psixologik yordam</h3><p>Maktabga moslashish, o‘qish motivatsiyasi, tengdoshlar bilan munosabat, xavotir va o‘ziga ishonch masalalarida qo‘llab-quvvatlash muhim.</p>`],

["O‘smirlik psixologiyasi",`
<h3>O‘smirlik davrining xususiyatlari</h3><p>O‘smirlik davrida jismoniy yetilish, o‘zini anglash, mustaqillikka intilish, tengdoshlar bilan munosabat va ijtimoiy maqom masalalari muhimlashadi.</p>
<h3>Yetakchi ehtiyojlar</h3><p>Mustaqillik, hurmat, tengdoshlar orasida qabul qilinish, o‘z fikrini bildirish va o‘zligini anglashga ehtiyoj kuchayishi mumkin.</p>
<h3>Emotsional o‘zgarishlar</h3><p>Kayfiyat o‘zgaruvchanligi, sezgirlik, o‘zini baholashdagi beqarorlik va nizolarga moyillik ayrim o‘smirlarda kuzatilishi mumkin. Bu xususiyatlar har bir bolada bir xil namoyon bo‘lmaydi.</p>
<h3>Kasbiy yo‘nalish</h3><p>Qiziqishlar, qobiliyatlar, qadriyatlar va kasblar haqidagi tasavvurlar shakllanadi. Kasb tanlashda o‘smirning o‘z fikri, real imkoniyatlari va mehnat bozori haqidagi ma’lumotlar hisobga olinadi.</p>
<h3>Psixologning vazifalari</h3><p>Ishonchli muloqot, xavfsizlikni baholash, tengdoshlar bilan munosabatlarni yaxshilash, ota-onalar va pedagoglar bilan hamkorlik qilish.</p>`],

["O‘spirinlik psixologiyasi",`
<h3>Davrning mazmuni</h3><p>O‘spirinlikda kelajak rejalari, kasbiy o‘zini belgilash, dunyoqarash, qadriyatlar va shaxsiy identitet masalalari rivojlanadi.</p>
<h3>O‘zini anglash</h3><p>Inson o‘z qobiliyatlari, cheklovlari, maqsadlari va hayotiy pozitsiyasini chuqurroq tahlil qila boshlaydi.</p>
<h3>Kasbiy o‘zini belgilash</h3><p>Kasbiy qiziqish, qobiliyat, qadriyat, ta’lim imkoniyati va kasb haqidagi real axborot birgalikda ko‘rib chiqiladi.</p>
<h3>Mustaqillik</h3><p>Qaror qabul qilish, mas’uliyatni o‘z zimmasiga olish, vaqtni rejalashtirish va o‘z faoliyatini nazorat qilish ko‘nikmalari muhimlashadi.</p>`],

["Pedagogik psixologiya",`
<h3>Predmeti</h3><p>Pedagogik psixologiya ta’lim va tarbiya sharoitida psixik rivojlanish, bilimlarni o‘zlashtirish, o‘quv faoliyati va pedagogik munosabatlarning psixologik qonuniyatlarini o‘rganadi.</p>
<h3>Asosiy yo‘nalishlar</h3><ul><li>Ta’lim psixologiyasi.</li><li>Tarbiya psixologiyasi.</li><li>O‘qituvchi psixologiyasi.</li><li>Pedagogik muloqot.</li><li>O‘quv motivatsiyasi.</li></ul>
<h3>O‘zlashtirish jarayoni</h3><p>Yangi bilim avvalgi bilimlar bilan bog‘langanda, faol mashq va qayta aloqa mavjud bo‘lganda mustahkamroq o‘zlashtiriladi.</p>
<h3>Motivatsiya</h3><p>Ichki motivatsiya faoliyatning mazmuniga qiziqish bilan, tashqi motivatsiya esa baho, rag‘bat yoki tashqi talab bilan bog‘liq bo‘lishi mumkin.</p>
<h3>Pedagogik munosabat</h3><p>Hurmat, adolat, aniq talab, faol tinglash va ijobiy qayta aloqa o‘quv muhitining sifatini oshiradi.</p>`],

["Oila psixologiyasi",`
<h3>Oila psixologiyasi</h3><p>Oila psixologiyasi oiladagi munosabatlar, rollar, muloqot, tarbiya, nizolar va oilaviy rivojlanish qonuniyatlarini o‘rganadi.</p>
<h3>Oilaviy munosabatlar</h3><p>O‘zaro hurmat, ishonch, mas’uliyat, hissiy qo‘llab-quvvatlash va ochiq muloqot sog‘lom munosabatlarning muhim omillaridir.</p>
<h3>Ota-ona tarbiya uslublari</h3><p>Psixologik adabiyotlarda demokratik/avtoritativ, avtoritar, ruxsat beruvchi va befarq uslublar tavsiflanadi. Real oilalarda uslublar aralash ko‘rinishda bo‘lishi mumkin.</p>
<h3>Oilaviy nizolar</h3><p>Nizolar ehtiyoj, qadriyat, kutish yoki muloqotdagi farqlardan kelib chiqishi mumkin. Muammoni shaxsga hujum qilmasdan, aniq vaziyat va ehtiyojlar asosida muhokama qilish foydali.</p>
<h3>Maktab bilan hamkorlik</h3><p>Ota-ona, pedagog va psixolog bolaning manfaatini markazga qo‘ygan holda hamkorlik qilishi kerak.</p>`],

["Ijtimoiy psixologiya",`
<h3>Predmeti</h3><p>Ijtimoiy psixologiya insonning guruh va jamiyatdagi xulq-atvori, muloqoti, ijtimoiy idroki va guruh jarayonlarini o‘rganadi.</p>
<h3>Asosiy tushunchalar</h3><ul><li><b>Guruh:</b> umumiy maqsad yoki o‘zaro munosabat bilan bog‘langan kishilar majmui.</li><li><b>Guruh normasi:</b> guruh a’zolari uchun kutiladigan xulq qoidalari.</li><li><b>Konformizm:</b> guruh bosimi ta’sirida fikr yoki xulqni o‘zgartirish.</li><li><b>Liderlik:</b> guruhga ta’sir ko‘rsatish va uni maqsad sari yo‘naltirish jarayoni.</li><li><b>Empatiya:</b> boshqa insonning hissiy holatini tushunish.</li></ul>
<h3>Guruhdagi rollar</h3><p>Guruh a’zolari tashabbuskor, tashkilotchi, vositachi, ijrochi yoki qo‘llab-quvvatlovchi rollarni bajarishi mumkin.</p>
<h3>Sotsiometriya</h3><p>J.L. Moreno bilan bog‘liq sotsiometrik yondashuv kichik guruhdagi tanlov va o‘zaro munosabatlarni o‘rganishga xizmat qiladi. Natijalar maxfiy va ehtiyotkor talqin qilinishi kerak.</p>
<h3>Maktabda qo‘llash</h3><p>Sinf iqlimi, jamoaga moslashish, nizolar, chetlatish va tengdoshlar bilan munosabatlarni o‘rganishda ijtimoiy psixologik bilimlar muhim.</p>`],

["Psixodiagnostika",`
<h3>Psixodiagnostika predmeti</h3><p>Psixodiagnostika — psixologik xususiyatlarni maxsus metodlar yordamida aniqlash, baholash va natijalarni ilmiy asosda talqin qilish sohasi.</p>
<h3>Metodlar</h3><p>Test, kuzatish, suhbat, anketa, sotsiometriya, ekspert baholash va faoliyat mahsulini tahlil qilish.</p>
<h3>Metodikaning sifat mezonlari</h3><ul><li><b>Validlik:</b> metodikaning aynan o‘lchashi kerak bo‘lgan xususiyatni o‘lchashi.</li><li><b>Ishonchlilik:</b> natijalarning barqarorligi va takroriy o‘lchashlarda izchilligi.</li><li><b>Standartlashtirish:</b> o‘tkazish va baholash tartibining bir xilligi.</li><li><b>Reprezentativlik:</b> tanlanmaning bosh to‘plamni qay darajada ifodalashi.</li></ul>
<h3>Diagnostika bosqichlari</h3><ol><li>Maqsad va savolni aniqlash.</li><li>Mos metodikani tanlash.</li><li>Rozilik va sharoitni ta’minlash.</li><li>Ma’lumot yig‘ish.</li><li>Natijalarni tahlil qilish.</li><li>Xulosa va tavsiyalar berish.</li></ol>
<h3>Etik talablar</h3><p>Maxfiylik, rozilik, xolislik, malaka doirasida ishlash va natijalarni noto‘g‘ri talqin qilmaslik.</p>`],

["Psixologik maslahat",`
<h3>Maslahat tushunchasi</h3><p>Psixologik maslahat — insonning muammosini tushunishi, resurslarini aniqlashi va yechimlarni izlashiga yordam beradigan professional muloqot jarayoni.</p>
<h3>Maslahat bosqichlari</h3><ol><li>Aloqa o‘rnatish va xavfsiz muhit yaratish.</li><li>Murojaat sababini aniqlashtirish.</li><li>Muammoni birgalikda tahlil qilish.</li><li>Maqsad va imkoniyatlarni belgilash.</li><li>Yechim variantlarini ko‘rib chiqish.</li><li>Keyingi qadamlarni kelishish.</li></ol>
<h3>Asosiy ko‘nikmalar</h3><p>Faol tinglash, empatiya, ochiq savollar, aniqlashtirish, qayta ifodalash, umumlashtirish va hukm qilmaslik.</p>
<h3>Kasbiy chegaralar</h3><p>Psixolog o‘z vakolati doirasida ishlaydi. Murakkab klinik yoki xavfsizlikka oid holatlarda tegishli mutaxassislarga yo‘naltirish zarur bo‘lishi mumkin.</p>`],

["Inklyuziv ta’lim psixologiyasi",`
<h3>Inklyuziv ta’lim</h3><p>Inklyuziv ta’lim barcha bolalarning individual ehtiyojlari va imkoniyatlarini hisobga olgan holda ta’lim olishida teng imkoniyat yaratishga qaratilgan yondashuvdir.</p>
<h3>Asosiy tamoyillar</h3><ul><li>Kamsitmaslik va teng huquqlilik.</li><li>Individual yondashuv.</li><li>To‘siqsiz va xavfsiz muhit.</li><li>Oila va mutaxassislar hamkorligi.</li><li>Bolaning qadr-qimmati va ishtirokini hurmat qilish.</li></ul>
<h3>Psixologning vazifalari</h3><p>Bolaning ehtiyojlarini o‘rganish, psixologik qo‘llab-quvvatlash, moslashuvni yengillashtirish, ota-ona va pedagoglar bilan hamkorlik qilish.</p>
<h3>Individual qo‘llab-quvvatlash</h3><p>Yordam bolaning kuchli tomonlari va ehtiyojlariga moslashtiriladi. Tashxis yoki yorliq bolaning imkoniyatlarini cheklash uchun ishlatilmasligi kerak.</p>
<h3>Jamoaviy yondashuv</h3><p>O‘qituvchi, psixolog, ota-ona, maxsus pedagog va boshqa tegishli mutaxassislar o‘zaro hamkorlikda ishlaydi.</p>`],

["Psixologik profilaktika",`
<h3>Profilaktika tushunchasi</h3><p>Psixologik profilaktika — psixologik qiyinchiliklar va xavf omillarining oldini olish, sog‘lom rivojlanish muhitini qo‘llab-quvvatlashga qaratilgan faoliyat.</p>
<h3>Darajalari</h3><p>Umumiy profilaktika barcha o‘quvchilar uchun; tanlangan profilaktika xavf omillari mavjud guruhlar uchun; individual profilaktika esa alohida ehtiyojga ega shaxslar uchun tashkil etilishi mumkin.</p>
<h3>Maktabdagi yo‘nalishlar</h3><p>Zo‘ravonlikning oldini olish, moslashuvni qo‘llab-quvvatlash, emotsional savodxonlik, sog‘lom muloqot, stressni boshqarish va xavfsiz muhit.</p>
<h3>Baholash</h3><p>Profilaktika tadbirlarining samarasi qatnashuv, qayta aloqa, kuzatuv va tegishli ko‘rsatkichlar orqali baholanadi.</p>`],

["Psixologik korreksiya",`
<h3>Korreksiya tushunchasi</h3><p>Psixologik korreksiya — aniqlangan psixologik qiyinchiliklarni kamaytirish yoki zarur ko‘nikmalarni rivojlantirishga qaratilgan rejalashtirilgan yordam.</p>
<h3>Shakllari</h3><p>Individual va guruhiy mashg‘ulotlar, rivojlantiruvchi mashqlar, muloqot va o‘zini boshqarish ko‘nikmalarini o‘rgatish.</p>
<h3>Ishni tashkil etish</h3><p>Maqsad belgilanadi, boshlang‘ich holat o‘rganiladi, mos mashqlar tanlanadi, jarayon kuzatiladi va natija baholanadi.</p>
<h3>Etik jihatlar</h3><p>Bolaning roziligi va manfaatlari, ota-ona bilan qonuniy hamkorlik, maxfiylik va mutaxassis vakolati doirasida ishlash muhim.</p>`],

["Motivatsiya psixologiyasi",`
<h3>Motivatsiya</h3><p>Motivatsiya — faoliyatni boshlash, yo‘naltirish va davom ettirishga ta’sir qiluvchi ichki hamda tashqi omillar tizimi.</p>
<h3>Ehtiyoj, motiv va maqsad</h3><p>Ehtiyoj zaruratni, motiv faoliyatga undovchi sababni, maqsad esa erishilishi ko‘zlangan natijani ifodalaydi.</p>
<h3>Ichki va tashqi motivatsiya</h3><p>Ichki motivatsiyada inson faoliyatning o‘zidan qoniqish oladi. Tashqi motivatsiyada mukofot, baho yoki tashqi talab muhim rol o‘ynaydi.</p>
<h3>O‘quv motivatsiyasi</h3><p>Qiziqarli topshiriqlar, muvaffaqiyat tajribasi, tanlov imkoniyati, aniq qayta aloqa va qo‘llab-quvvatlovchi muhit o‘quv motivatsiyasiga yordam beradi.</p>`],

["Konflikt psixologiyasi",`
<h3>Konflikt tushunchasi</h3><p>Konflikt — manfaatlar, ehtiyojlar, qadriyatlar yoki pozitsiyalar o‘rtasidagi qarama-qarshilikning munosabatlarda namoyon bo‘lishi.</p>
<h3>Konflikt turlari</h3><p>Shaxs ichidagi, shaxslararo, shaxs va guruh o‘rtasidagi hamda guruhlararo konfliktlar farqlanadi.</p>
<h3>Konfliktni hal qilish</h3><p>Muzokara, hamkorlik, murosaga kelish, vositachilik va muammoni birgalikda hal qilish strategiyalari qo‘llanadi.</p>
<h3>Maktabda</h3><p>Tomonlarni alohida tinglash, xavfsizlikni baholash, faktlarni aniqlash va kamsitmasdan yechim izlash muhim.</p>`],

["Kasbiy yo‘naltirish psixologiyasi",`
<h3>Kasbiy yo‘naltirish</h3><p>Kasbiy yo‘naltirish — shaxsga qiziqishlari, qobiliyatlari, qadriyatlari va imkoniyatlariga mos kasbiy yo‘lni ongli tanlashda yordam berish jarayoni.</p>
<h3>Asosiy yo‘nalishlar</h3><p>Kasbiy axborot, kasbiy maslahat, qiziqish va qobiliyatlarni o‘rganish, kasbiy sinov va tanlovni qo‘llab-quvvatlash.</p>
<h3>Kasb tanlash omillari</h3><p>Shaxsiy qiziqish, qobiliyat, sog‘liq va imkoniyatlar, oilaviy sharoit, ta’lim olish imkoniyati hamda mehnat bozori haqidagi axborot.</p>
<h3>Psixologning roli</h3><p>Psixolog tayyor kasbni buyurmaydi; o‘quvchining o‘zini anglashiga, variantlarni tahlil qilishiga va mustaqil qaroriga yordam beradi.</p>`]
];

const pedData=[
["Pedagogika fanining asoslari",`<h3>Pedagogika predmeti</h3><p>Pedagogika ta’lim, tarbiya va shaxs rivojlanishining qonuniyatlari, mazmuni, shakllari va metodlarini o‘rganuvchi fan.</p><h3>Asosiy tushunchalar</h3><p><b>Ta’lim</b> — bilim, ko‘nikma va malakalarni egallash hamda kompetensiyalarni rivojlantirish jarayoni. <b>Tarbiya</b> — shaxsning qadriyatlari, munosabatlari va xulq-atvorini shakllantirishga qaratilgan jarayon. <b>Rivojlanish</b> — insondagi miqdoriy va sifat o‘zgarishlari.</p><h3>Pedagogikaning vazifalari</h3><p>Ta’lim-tarbiya qonuniyatlarini o‘rganish, samarali metodlarni ishlab chiqish, ta’lim amaliyotini takomillashtirish va shaxs rivojlanishini qo‘llab-quvvatlash.</p>`],
["Didaktika va ta’lim nazariyasi",`<p>Didaktika pedagogikaning ta’lim nazariyasini o‘rganuvchi bo‘limidir. U ta’limning maqsadi, mazmuni, metodlari, vositalari, shakllari va natijalarini tahlil qiladi.</p><h3>Ta’lim jarayonining tarkibi</h3><p>Maqsad, mazmun, o‘qituvchi faoliyati, o‘quvchi faoliyati, metod va vositalar, baholash va natija.</p><h3>Ta’lim natijasi</h3><p>Bilimni tushunish, amalda qo‘llash, muammoni hal qilish, muloqot qilish va mustaqil o‘rganish kompetensiyalari.</p>`],
["Ta’lim metodlari",`<p>Ta’lim metodi — o‘qituvchi va o‘quvchining ta’lim maqsadiga erishishga qaratilgan hamkorlikdagi faoliyat usuli.</p><h3>Og‘zaki metodlar</h3><p>Hikoya, tushuntirish, ma’ruza, suhbat, munozara.</p><h3>Ko‘rgazmali metodlar</h3><p>Namoyish, illyustratsiya, kuzatish, model va diagrammalardan foydalanish.</p><h3>Amaliy metodlar</h3><p>Mashq, laboratoriya ishi, amaliy topshiriq, loyiha va tajriba.</p><h3>Interfaol metodlar</h3><p>Muammoli vaziyat, kichik guruh, aqliy hujum, munozara, keys va loyiha asosida o‘qitish. Metod maqsad va o‘quvchilarning tayyorgarligiga mos tanlanadi.</p>`],
["Ta’lim tamoyillari",`<p>Ta’lim tamoyillari ta’lim jarayonini ilmiy va samarali tashkil etish uchun qo‘llanadigan asosiy qoidalardir.</p><ul><li>Ilmiylik va hayot bilan bog‘liqlik.</li><li>Tizimlilik va izchillik.</li><li>Onglilik va faollik.</li><li>Ko‘rgazmalilik.</li><li>Bilimlarning mustahkamligi.</li><li>Yosh va individual xususiyatlarni hisobga olish.</li><li>Nazariya va amaliyot birligi.</li></ul><p>Tamoyillar bir-biri bilan bog‘liq holda qo‘llanadi.</p>`],
["Tarbiya nazariyasi",`<p>Tarbiya — shaxsda ijtimoiy qadriyatlar, axloqiy fazilatlar, mas’uliyat va ijobiy xulq-atvorni shakllantirishga qaratilgan maqsadli jarayon.</p><h3>Tarbiya yo‘nalishlari</h3><p>Aqliy, axloqiy, mehnat, estetik, jismoniy, ekologik va huquqiy tarbiya.</p><h3>Tarbiya metodlari</h3><p>Ishontirish, namuna ko‘rsatish, mashq qildirish, rag‘batlantirish, talab qo‘yish va jamoaviy faoliyatni tashkil etish.</p><h3>Hamkorlik</h3><p>Oila, maktab va mahalla hamkorligi tarbiyaviy muhitning uzviyligini ta’minlashga xizmat qiladi.</p>`],
["Pedagogik mahorat",`<p>Pedagogik mahorat — o‘qituvchining kasbiy bilimlari, pedagogik qobiliyatlari, muloqot madaniyati va ta’limni samarali tashkil etish ko‘nikmalarining uyg‘unligi.</p><h3>Tarkibiy qismlari</h3><ul><li>Kasbiy bilim va kompetentlik.</li><li>Didaktik va kommunikativ qobiliyat.</li><li>Pedagogik takt.</li><li>Nutq madaniyati.</li><li>Pedagogik texnika.</li><li>Refleksiya va o‘z ustida ishlash.</li></ul><p>Mahorat tajriba, muntazam tahlil va kasbiy rivojlanish orqali takomillashadi.</p>`],
["Pedagogik muloqot",`<p>Pedagogik muloqot — o‘qituvchi va o‘quvchi o‘rtasida ta’lim-tarbiya maqsadlariga xizmat qiladigan kasbiy munosabat va axborot almashinuvi.</p><h3>Muloqot vazifalari</h3><p>Axborot berish, o‘zaro tushunish, hamkorlikni tashkil etish, rag‘batlantirish va tarbiyaviy ta’sir ko‘rsatish.</p><h3>Samarali muloqot</h3><p>Faol tinglash, aniq nutq, hurmat, xolis qayta aloqa, ochiq savollar va kamsitmaslik.</p>`],
["Pedagogik texnologiyalar",`<p>Pedagogik texnologiya — ta’lim maqsadlariga erishishni ta’minlashga yo‘naltirilgan, oldindan loyihalangan va tizimli tashkil etilgan ta’lim jarayoni.</p><h3>Asosiy jihatlar</h3><p>Maqsadni aniqlash, mazmunni tanlash, metod va vositalarni belgilash, o‘quv faoliyatini tashkil etish, baholash va natijani tahlil qilish.</p><h3>Misollar</h3><p>Muammoli ta’lim, loyiha asosida ta’lim, hamkorlikda o‘qitish, aralash ta’lim va raqamli resurslardan foydalanish.</p>`],
["Inklyuziv ta’lim",`<p>Inklyuziv ta’lim turli ehtiyoj va imkoniyatlarga ega bolalarning teng ishtirokini ta’minlashga qaratilgan ta’lim yondashuvidir.</p><h3>Tamoyillar</h3><p>Tenglik, kamsitmaslik, individual yondashuv, qulay muhit, hamkorlik va bolaning manfaatlarini ustuvor qo‘yish.</p><h3>Pedagogik qo‘llab-quvvatlash</h3><p>O‘quv materialini moslashtirish, zarur yordam vositalaridan foydalanish, individual ehtiyojlarni hisobga olish va ota-ona bilan hamkorlik qilish.</p>`],
["Baholash va qayta aloqa",`<p>Baholash — o‘quv natijalarini belgilangan mezonlar asosida aniqlash va talqin qilish jarayoni.</p><h3>Baholash turlari</h3><p>Diagnostik baholash boshlang‘ich holatni, formativ baholash o‘rganish jarayonini, summativ baholash esa ma’lum davr yakunidagi natijani aniqlashga xizmat qiladi.</p><h3>Samarali qayta aloqa</h3><p>Aniq, o‘z vaqtida, rivojlantiruvchi va bajariladigan keyingi qadamni ko‘rsatadigan bo‘lishi kerak.</p>`]
];

const standardData=[
["1. Faoliyatni rejalashtirish",`<h3>Rejalashtirish mazmuni</h3><p>Maktab psixologining faoliyatini rejalashtirish — ta’lim muassasasidagi ehtiyojlarni o‘rganish, ustuvor yo‘nalishlarni belgilash va ishlarni izchil tashkil etish jarayonidir.</p><h3>Rejalashtirish bosqichlari</h3><ol><li>Muassasa va o‘quvchilar ehtiyojlarini o‘rganish.</li><li>Muammolar va ustuvor vazifalarni belgilash.</li><li>Maqsad va kutilayotgan natijalarni aniqlash.</li><li>Muddat, shakl va resurslarni rejalashtirish.</li><li>Natijalarni monitoring qilish.</li></ol><h3>Reja sifatiga qo‘yiladigan talablar</h3><p>Aniqlik, izchillik, amalga oshirish mumkinligi, ehtiyojga moslik va natijani baholash imkoniyati.</p>`],
["2. Psixologik diagnostika",`<p>Psixologik diagnostika o‘quvchilarning individual xususiyatlari, rivojlanish ehtiyojlari, qiziqishlari va psixologik holatini tegishli metodlar yordamida o‘rganishga qaratiladi.</p><h3>Ish bosqichlari</h3><p>Maqsadni belgilash, mos metodikani tanlash, rozilik va maxfiylikni ta’minlash, ma’lumot yig‘ish, tahlil va tavsiyalar.</p><h3>Kasbiy talablar</h3><p>Metodikani to‘g‘ri qo‘llash, natijalarni ehtiyotkor talqin qilish, bitta test asosida shoshilinch xulosa chiqarmaslik va ma’lumotlarni himoya qilish.</p>`],
["3. Psixologik profilaktika",`<p>Psixologik profilaktika o‘quvchilarda muammolar paydo bo‘lishining oldini olish va sog‘lom psixologik muhitni qo‘llab-quvvatlashga qaratiladi.</p><h3>Yo‘nalishlar</h3><p>Maktabga moslashuv, zo‘ravonlikning oldini olish, nizolar profilaktikasi, emotsional savodxonlik, stressni boshqarish, xavfsiz muloqot va ota-onalar bilan tushuntirish ishlari.</p><h3>Natijani baholash</h3><p>Tadbirlar qamrovi, qayta aloqa, kuzatuv va ehtiyojlar dinamikasi tahlil qilinadi.</p>`],
["4. Psixologik korreksiya",`<p>Psixologik korreksiya — o‘quvchining aniqlangan qiyinchiliklarini kamaytirish va zarur psixologik ko‘nikmalarini rivojlantirishga yo‘naltirilgan rejalashtirilgan ish.</p><h3>Shakllari</h3><p>Individual va guruhiy mashg‘ulotlar, rivojlantiruvchi o‘yinlar, muloqot, o‘zini boshqarish va ijtimoiy ko‘nikmalar mashqlari.</p><h3>Tashkil etish</h3><p>Maqsad, boshlang‘ich holat, mashg‘ulot mazmuni, kuzatuv mezonlari va yakuniy baholash oldindan belgilanadi.</p>`],
["5. Psixologik maslahat",`<p>Psixologik maslahat o‘quvchi, ota-ona yoki pedagogga muammoni tushunish, resurslarni aniqlash va yechimlarni izlashda yordam beradi.</p><h3>Maslahat tamoyillari</h3><p>Maxfiylik, hurmat, ixtiyoriylik, xolislik, faol tinglash va kasbiy chegaralarga rioya qilish.</p><h3>Maslahat jarayoni</h3><p>Murojaatni aniqlash, vaziyatni o‘rganish, maqsad belgilash, imkoniyatlarni tahlil qilish, tavsiya va keyingi qadamlarni kelishish.</p>`],
["6. Rivojlantiruvchi faoliyat",`<p>Rivojlantiruvchi faoliyat o‘quvchilarning bilish, emotsional, ijtimoiy va kommunikativ ko‘nikmalarini mustahkamlashga qaratiladi.</p><h3>Mashg‘ulot yo‘nalishlari</h3><p>O‘zini anglash, empatiya, jamoada ishlash, nizolarni tinch hal qilish, diqqat va xotira mashqlari, kasbiy qiziqishlarni rivojlantirish.</p><h3>Natijani kuzatish</h3><p>O‘quvchining ishtiroki, ko‘nikmalardan foydalanishi, o‘zgarishlar va qayta aloqa qayd etiladi.</p>`],
["7. Hamkorlik va hujjatlar",`<h3>Hamkorlik</h3><p>Psixolog maktab rahbariyati, pedagoglar, sinf rahbarlari, ota-onalar va zarur hollarda tegishli mutaxassislar bilan hamkorlik qiladi.</p><h3>Hujjatlar</h3><p>Rejalar, qaydlar, tahlillar, tavsiyalar va hisobotlar muassasada belgilangan hamda amaldagi me’yoriy talablar asosida yuritiladi.</p><h3>Kasbiy etika</h3><p>Maxfiylik, xolislik, bolaning manfaatlarini himoya qilish, ma’lumotlarni ehtiyotkor saqlash va vakolat doirasida ishlash muhim.</p><p><b>Eslatma:</b> bu bo‘lim o‘quv maqsadida tuzilgan. Rasmiy kasbiy standart bandlari va hujjat nomlari amaldagi normativ hujjat bilan tekshirilishi kerak.</p>`]
];

/* MAVZULARNI CHIQARISH */
let activeArticle=null;
function renderLibrary(data,containerId,group){
 const box=document.getElementById(containerId);
 box.innerHTML='';
 data.forEach((item,index)=>{
  const div=document.createElement('div');
  div.className='topic-card';
  const key=group+'_'+index;
  const read=readTopics().includes(key);
  div.innerHTML=`<span class="badge">${group==='psych'?'PSIXOLOGIYA':group==='ped'?'PEDAGOGIKA':'KASBIY STANDART'}</span>
  <h3>${index+1}. ${item[0]}</h3>
  <p>${read?'✓ O‘qilgan':'Nazariy material • Batafsil'}</p>`;
  div.onclick=()=>openArticle(group,index);
  box.appendChild(div);
 });
}
function readTopics(){return JSON.parse(localStorage.getItem('readTopics')||'[]')}
function openArticle(group,index){
 const data=group==='psych'?psychData:group==='ped'?pedData:standardData;
 activeArticle={group,index};
 const key=group+'_'+index;
 let reads=readTopics();
 if(!reads.includes(key)){reads.push(key);localStorage.setItem('readTopics',JSON.stringify(reads))}
 document.getElementById('articleContent').innerHTML=
 `<h2>${data[index][0]}</h2><div class="article-actions">
 <button class="primary" onclick="markRead('${key}')">✓ O‘qildi</button>
 <button class="secondary" onclick="window.print()">Chop etish</button>
 </div>${data[index][1]}`;
 go('article');
 updateStats();
}
function markRead(key){
 let r=readTopics();if(!r.includes(key))r.push(key);
 localStorage.setItem('readTopics',JSON.stringify(r));
 alert('Mavzu o‘qilgan deb belgilandi');
}
function filterTopics(containerId,value){
 const q=value.toLowerCase();
 const box=document.getElementById(containerId);
 [...box.children].forEach(el=>{
  el.style.display=el.textContent.toLowerCase().includes(q)?'':'none';
 });
}

/* TEST SAVOLLARI */
const questions=[
{q:"Psixologiya fanining predmeti nima?",a:["Anatomik tuzilish","Psixika va psixik hodisalar","Faqat xulq-atvor","Ijtimoiy muhit"],c:1},
{q:"Eksperimental psixologiya laboratoriyasini 1879-yilda tashkil qilgan olim kim?",a:["V. Vundt","Z. Freyd","J. Piaje","A. Maslou"],c:0},
{q:"Yaqin rivojlanish zonasi tushunchasi kimga tegishli?",a:["E. Erikson","L.S. Vigotskiy","J. Piaje","I.P. Pavlov"],c:1},
{q:"Idrokning yaxlitligi nimani bildiradi?",a:["Faqat rangni sezish","Obyektni yaxlit obrazda aks ettirish","Ma’lumotni unutish","Diqqatni bo‘lish"],c:1},
{q:"Diqqatning ko‘chishi nima?",a:["Diqqatni bir obyektdan boshqasiga o‘tkazish","Bir obyektga uzoq qarash","Bir vaqtda hamma narsani eslab qolish","Hissiy holat"],c:0},
{q:"Xotiraning asosiy jarayonlari qaysilar?",a:["Sezish va idrok","Esda olib qolish, saqlash, esga tushirish","Faqat unutish","Tahlil va sintez"],c:1},
{q:"Analiz tafakkur amali sifatida nimani anglatadi?",a:["Butunni qismlarga ajratib o‘rganish","Qismlarni birlashtirish","Umumlashtirish","Tasavvur qilish"],c:0},
{q:"Ixtiyoriy diqqatning asosiy belgisi nima?",a:["Maqsadli boshqarilishi","Faqat kutilmagan ta’sir","Uyquda yuzaga kelishi","Hissiyotga bog‘liq bo‘lmasligi"],c:0},
{q:"Klassik temperament turlari qaysi javobda to‘g‘ri berilgan?",a:["Faol, sust, kuchli, zaif","Sangvinik, xolerik, flegmatik, melanxolik","Introvert, ekstravert, ambivert, lider","Mantiqiy, obrazli, amaliy, ijodiy"],c:1},
{q:"Shaxs tushunchasining muhim jihati qaysi?",a:["Faqat biologik tuzilish","Ijtimoiy munosabatlar va ongli faoliyat subyekti","Faqat yosh ko‘rsatkichi","Faqat temperament"],c:1},
{q:"Validlik nimani anglatadi?",a:["Metodikaning kerakli xususiyatni o‘lchashi","Natijani tez chiqarish","Savollar soni","Ishtirokchilar soni"],c:0},
{q:"Ishonchlilik nimani ifodalaydi?",a:["Natijalarning barqarorligini","Testning rangini","Savollarning uzunligini","Metodikaning narxini"],c:0},
{q:"Reprezentativlik nimani anglatadi?",a:["Tanlanmaning bosh to‘plamni ifodalash darajasi","Testning murakkabligi","Kuzatish davomiyligi","Savol turi"],c:0},
{q:"Sotsiometriya qaysi jarayonni o‘rganishda qo‘llanadi?",a:["Nerv tizimini","Kichik guruhdagi shaxslararo tanlovlarni","Ko‘rish sezgisini","Xotira hajmini"],c:1},
{q:"Erikson nazariyasi qaysi rivojlanish turiga bag‘ishlangan?",a:["Psixososial rivojlanish","Shartli refleks","Sezgi chegaralari","Idrok konstantligi"],c:0},
{q:"Piaje asosan qaysi rivojlanishni o‘rgangan?",a:["Kognitiv rivojlanish","Jismoniy kuch","Kasbiy moslashuv","Guruh liderligi"],c:0},
{q:"Stress tushunchasi nimani ifodalaydi?",a:["Faqat xursandchilik","Talablar va imkoniyatlar bilan bog‘liq zo‘riqish holati","Xotiraning turi","Diqqat xususiyati"],c:1},
{q:"Pedagogik psixologiya nimani o‘rganadi?",a:["Ta’lim va tarbiyaning psixologik qonuniyatlarini","Faqat biologiyani","Iqtisodiy jarayonlarni","Geografik muhitni"],c:0},
{q:"Inklyuziv ta’limning muhim tamoyili qaysi?",a:["Teng imkoniyat va individual yondashuv","Bolalarni ajratish","Faqat saralash","Bir xil talabni istisnosiz qo‘llash"],c:0},
{q:"Psixologik profilaktikaning maqsadi nima?",a:["Muammolarning oldini olish","Faqat tashxis qo‘yish","Jazo berish","Natijalarni yashirish"],c:0},
{q:"Psixologik maslahatda faol tinglash nimani anglatadi?",a:["Mijozni bo‘lmasdan, tushunishga intilib tinglash","Faqat nasihat berish","Murojaatni inkor qilish","Suhbatni tez tugatish"],c:0},
{q:"Xayolning ijodiy turi nimani bildiradi?",a:["Yangi obraz va g‘oyalarni yaratish","Faqat ko‘rilgan narsani takrorlash","Axborotni unutish","Tovushni sezish"],c:0},
{q:"Oila psixologiyasi nimani o‘rganadi?",a:["Oilaviy munosabatlar va jarayonlarni","Faqat maktab baholarini","Faqat nerv faoliyatini","Iqtisodiy statistikani"],c:0},
{q:"Irodaning muhim sifati qaysi?",a:["Qat’iyatlilik","Idrok konstantligi","Sezgi chegarasi","Appersepsiya"],c:0},
{q:"Pedagogik muloqotning muhim sharti qaysi?",a:["Hurmat va o‘zaro tushunish","Faqat buyruq berish","O‘quvchini tinglamaslik","Bir tomonlama aloqa"],c:0}
];

let current=0,answers=[],seconds=3600,timer=null,finished=false;
function startTest(){
 current=0;answers=Array(questions.length).fill(null);seconds=3600;finished=false;
 go('test');document.getElementById('timer').textContent='60:00';
 clearInterval(timer);showQuestion();
 timer=setInterval(()=>{
  seconds--;
  document.getElementById('timer').textContent=
  String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
  if(seconds<=0)finishTest();
 },1000);
}
function showQuestion(){
 const q=questions[current];
 document.getElementById('qNumber').textContent='Savol '+(current+1)+' / '+questions.length;
 document.getElementById('qText').textContent=q.q;
 document.getElementById('progressBar').style.width=((current+1)/questions.length*100)+'%';
 const box=document.getElementById('qOptions');box.innerHTML='';
 q.a.forEach((a,i)=>{
  let b=document.createElement('button');b.className='question-option';
  b.textContent=String.fromCharCode(65+i)+') '+a;
  if(answers[current]===i)b.classList.add('selected');
  b.onclick=()=>{answers[current]=i;showQuestion()};
  box.appendChild(b);
 });
}
function nextQ(){if(current<questions.length-1){current++;showQuestion()}}
function prevQ(){if(current>0){current--;showQuestion()}}
function finishTest(){
 if(finished)return;finished=true;clearInterval(timer);
 let score=questions.filter((q,i)=>answers[i]===q.c).length;
 let percent=Math.round(score/questions.length*100);
 let history=JSON.parse(localStorage.getItem('attestationResults')||'[]');
 history.push({score,total:questions.length,percent,date:new Date().toLocaleString('uz-UZ')});
 localStorage.setItem('attestationResults',JSON.stringify(history));
 document.getElementById('resultScore').textContent=score+' / '+questions.length;
 document.getElementById('resultPercent').textContent=percent+'%';
 document.getElementById('resultMessage').textContent=
 percent>=90?'Juda yaxshi natija!':percent>=70?'Yaxshi. Bilimlaringizni mustahkamlashda davom eting.':'Nazariy mavzularni takrorlash tavsiya etiladi.';
 go('result');updateStats();
}
function showReview(){
 let box=document.getElementById('reviewList');box.innerHTML='';
 questions.forEach((q,i)=>{
  let div=document.createElement('div');div.className='box';
  let html='<b>'+(i+1)+'. '+q.q+'</b>';
  q.a.forEach((a,j)=>{
   let color=j===q.c?'#28d49a':j===answers[i]?'#ff8291':'#dce6f5';
   html+=`<p style="color:${color}">${String.fromCharCode(65+j)}) ${a} ${j===q.c?'✓ To‘g‘ri javob':j===answers[i]?'— Sizning javobingiz':''}</p>`;
  });
  div.innerHTML=html;box.appendChild(div);
 });
 go('review');
}
function showHistory(){
 let data=JSON.parse(localStorage.getItem('attestationResults')||'[]');
 let box=document.getElementById('historyList');box.innerHTML='';
 if(!data.length){box.innerHTML='<div class="box">Hozircha natijalar yo‘q. Test ishlab ko‘ring.</div>';return}
 data.slice().reverse().forEach(x=>{
  let div=document.createElement('div');div.className='box';
  div.innerHTML=`<h3>${x.score}/${x.total} — ${x.percent}%</h3><p class="muted">${x.date}</p>`;
  box.appendChild(div);
 });
}
function updateStats(){
 let h=JSON.parse(localStorage.getItem('attestationResults')||'[]');
 document.getElementById('statTests').textContent=h.length;
 document.getElementById('statRead').textContent=readTopics().length;
}
function loadProfile(){
 let u=tg?.initDataUnsafe?.user;
 document.getElementById('profileName').textContent=u?((u.first_name||'')+' '+(u.last_name||'')):'Telegram foydalanuvchisi';
 document.getElementById('profileId').textContent=u?'Telegram ID: '+u.id:'Telegram ma’lumoti mavjud emas';
 document.getElementById('profileUsername').textContent=u?.username?'@'+u.username:'';
}
renderLibrary(psychData,'psychList','psych');
renderLibrary(pedData,'pedList','ped');
renderLibrary(standardData,'standardList','standard');
updateStats();loadProfile();
</script>
</body>
</html>
