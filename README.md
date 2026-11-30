<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ATTESTATSIYA AI PRO</title>

<script src="https://telegram.org/js/telegram-web-app.js"></script>

<style>
*{box-sizing:border-box}

body{
 margin:0;
 background:#0b1220;
 color:white;
 font-family:Arial,sans-serif;
}

header{
 background:#172554;
 padding:22px 10px;
 text-align:center;
}

header h1{margin:0;font-size:22px}
header p{color:#bfdbfe;font-size:13px}

.container{
 max-width:800px;
 margin:auto;
 padding:15px;
}

.panel{display:none}
.panel.active{display:block}

.grid{
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:12px;
}

.item,.card{
 background:#172033;
 border:1px solid #334155;
 border-radius:12px;
 padding:15px;
 margin-bottom:12px;
}

.item b{
 display:block;
 margin-bottom:8px;
}

.item span{
 color:#cbd5e1;
 font-size:13px;
}

button{
 background:#2563eb;
 color:white;
 border:0;
 border-radius:9px;
 padding:12px;
 margin-top:10px;
 cursor:pointer;
 font-size:14px;
}

.item button{width:100%}

.back{background:#475569}

h2{color:#93c5fd}

.topic{
 background:#263449;
 padding:14px;
 margin:10px 0;
 border-radius:9px;
 cursor:pointer;
}

.topic-content{
 display:none;
 background:#111827;
 padding:14px;
 border-radius:9px;
 line-height:1.6;
}

.option{
 display:block;
 width:100%;
 text-align:left;
 background:#263449;
 margin:8px 0;
}

.option.selected{background:#047857}

#timer{
 color:#facc15;
 font-size:22px;
 font-weight:bold;
 margin:15px 0;
}

footer{
 text-align:center;
 padding:20px;
 color:#94a3b8;
 font-size:12px;
}

@media(max-width:450px){
 .grid{grid-template-columns:1fr}
}
</style>
</head>

<body>

<header>
<h1>🧠 ATTESTATSIYA AI PRO</h1>
<p>Psixologlar uchun tayyorgarlik platformasi</p>
</header>

<div class="container">

<!-- BOSH SAHIFA -->

<div id="home" class="panel active">

<h2>Asosiy bo‘limlar</h2>

<div class="grid">

<div class="item">
<b>🧠 Psixologiya</b>
<span>Nazariy bilimlar va mavzular</span>
<button onclick="openPage('psych')">Kirish</button>
</div>

<div class="item">
<b>📚 Pedagogika</b>
<span>Pedagogik bilimlar</span>
<button onclick="openPage('ped')">Kirish</button>
</div>

<div class="item">
<b>📋 Kasbiy standart</b>
<span>Kasbiy talablar va vazifalar</span>
<button onclick="openPage('standard')">Kirish</button>
</div>

<div class="item">
<b>📝 Attestatsiya testlari</b>
<span>Bilimingizni sinab ko‘ring</span>
<button onclick="startTest()">Testni boshlash</button>
</div>

<div class="item">
<b>📊 Natijalar</b>
<span>Test natijalari tarixi</span>
<button onclick="showHistory()">Kirish</button>
</div>

<div class="item">
<b>👤 Profil</b>
<span>Shaxsiy ma’lumotlar</span>
<button onclick="openPage('profile')">Kirish</button>
</div>

</div>
</div>

<!-- PSIXOLOGIYA -->

<div id="psych" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>🧠 Psixologiya</h2>

<div class="topic" onclick="toggleTopic('t1')">1. Umumiy psixologiya</div>
<div class="topic-content" id="t1">
<h3>Umumiy psixologiya</h3>
<p>Umumiy psixologiya inson psixikasi, psixik jarayonlar, holatlar va shaxs xususiyatlarini o‘rganadi.</p>
<p><b>Psixika</b> — borliqning miya tomonidan aks ettirilishidir.</p>
<p><b>Psixik jarayonlar:</b> sezgi, idrok, diqqat, xotira, tafakkur, xayol.</p>
<p><b>Psixik holatlar:</b> stress, kayfiyat, affekt, ruhiy zo‘riqish.</p>
<p><b>Psixik xususiyatlar:</b> temperament, xarakter, qobiliyat.</p>
<p><b>Olimlar:</b> V. Vundt, I.M. Sechenov, I.P. Pavlov, L.S. Vigotskiy, S.L. Rubinshteyn.</p>
</div>

<div class="topic" onclick="toggleTopic('t2')">2. Bilish jarayonlari</div>
<div class="topic-content" id="t2">
<h3>Bilish jarayonlari</h3>
<p><b>Sezgi</b> — narsa va hodisalarning ayrim xususiyatlarini aks ettirish.</p>
<p><b>Idrok</b> — narsa va hodisalarni yaxlit holda aks ettirish.</p>
<p><b>Diqqat</b> — ongning muayyan obyektga yo‘naltirilishi.</p>
<p><b>Xotira</b> — ma’lumotni esda olib qolish, saqlash va qayta tiklash.</p>
<p><b>Tafakkur</b> — voqelikni umumlashtirib va bilvosita aks ettirish.</p>
<p><b>Xayol</b> — yangi obrazlar yaratish jarayoni.</p>
</div>

<div class="topic" onclick="toggleTopic('t3')">3. Shaxs psixologiyasi</div>
<div class="topic-content" id="t3">
<h3>Shaxs psixologiyasi</h3>
<p><b>Individ</b> — inson zotining alohida vakili.</p>
<p><b>Shaxs</b> — ijtimoiy munosabatlar va ongli faoliyat subyekti.</p>
<p><b>Individuallik</b> — insonning o‘ziga xos xususiyatlari.</p>
<p><b>Temperament</b> — psixik faoliyatning dinamik xususiyatlari.</p>
<p>Temperament turlari: sangvinik, xolerik, flegmatik, melanxolik.</p>
<p><b>Xarakter</b> — shaxsning barqaror individual xususiyatlari.</p>
<p><b>Qobiliyat</b> — faoliyatni muvaffaqiyatli bajarishga yordam beruvchi xususiyat.</p>
</div>

<div class="topic" onclick="toggleTopic('t4')">4. Yosh davrlari psixologiyasi</div>
<div class="topic-content" id="t4">
<h3>Yosh davrlari psixologiyasi</h3>
<p>Inson psixikasining yoshga bog‘liq rivojlanish qonuniyatlarini o‘rganadi.</p>
<p><b>Ontogenez</b> — insonning individual rivojlanish jarayoni.</p>
<p>Asosiy davrlar: chaqaloqlik, go‘daklik, ilk bolalik, maktabgacha yosh, kichik maktab yoshi, o‘smirlik, o‘spirinlik va yetuklik.</p>
<p><b>L.S. Vigotskiy</b> — yaqin rivojlanish zonasi.</p>
<p><b>J. Piaje</b> — kognitiv rivojlanish bosqichlari.</p>
<p><b>E. Erikson</b> — psixososial rivojlanish nazariyasi.</p>
</div>

<div class="topic" onclick="toggleTopic('t5')">5. Pedagogik psixologiya</div>
<div class="topic-content" id="t5">
<h3>Pedagogik psixologiya</h3>
<p>Ta’lim va tarbiya jarayonida psixik rivojlanish qonuniyatlarini o‘rganadi.</p>
<p><b>Ta’lim</b> — bilim, ko‘nikma va malakalarni egallash jarayoni.</p>
<p><b>Tarbiya</b> — shaxsning ijtimoiy va axloqiy sifatlarini shakllantirish.</p>
<p><b>Motivatsiya</b> — faoliyatga undovchi sabablar tizimi.</p>
<p><b>Pedagogik qobiliyat</b> — pedagogik faoliyatni samarali bajarishga yordam beruvchi xususiyatlar.</p>
</div>

<div class="topic" onclick="toggleTopic('t6')">6. Psixodiagnostika</div>
<div class="topic-content" id="t6">
<h3>Psixodiagnostika</h3>
<p>Shaxsning individual-psixologik xususiyatlarini aniqlash va baholash sohasi.</p>
<p><b>Test</b> — standartlashtirilgan psixologik o‘lchov vositasi.</p>
<p><b>Validlik</b> — metodikaning o‘lchashi kerak bo‘lgan xususiyatni o‘lchash darajasi.</p>
<p><b>Ishonchlilik</b> — natijalarning barqarorligi.</p>
<p><b>Reprezentativlik</b> — tanlanmaning bosh to‘plamni qay darajada aks ettirishi.</p>
<p>Metodlar: kuzatish, suhbat, anketa, test, faoliyat mahsulini tahlil qilish.</p>
</div>
</div>

<!-- PEDAGOGIKA -->

<div id="ped" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📚 Pedagogika</h2>
<p>Bu bo‘limda pedagogika, ta’lim-tarbiya nazariyasi, pedagogik mahorat va ta’lim metodlari joylashtiriladi.</p>
</div>

<!-- KASBIY STANDART -->

<div id="standard" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📋 Kasbiy standart</h2>
<p>Bu bo‘limda maktab psixologining kasbiy faoliyati, vazifalari, bilim va ko‘nikmalariga qo‘yiladigan talablar joylashtiriladi.</p>
</div>

<!-- TEST -->

<div id="test" class="panel">
<button class="back" onclick="home()">← Chiqish</button>
<h2>📝 Attestatsiya testi</h2>
<div id="timer">60:00</div>
<p id="question-number"></p>
<h3 id="question-text"></h3>
<div id="options"></div>
<button onclick="previousQuestion()">⬅ Oldingi</button>
<button onclick="nextQuestion()">Keyingi ➡</button>
<button onclick="finish()">Testni yakunlash</button>
</div>

<!-- NATIJA -->

<div id="result" class="panel">
<h2>📊 Test natijasi</h2>
<h3 id="result-score"></h3>
<p id="result-percent"></p>
<button onclick="showHistory()">Natijalar tarixi</button>
<button onclick="home()">Bosh sahifa</button>
</div>

<!-- TARIX -->

<div id="history" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📊 Natijalar tarixi</h2>
<div id="history-list"></div>
</div>

<!-- PROFIL -->

<div id="profile" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>👤 Profil</h2>
<p id="profile-name">Foydalanuvchi</p>
<p id="profile-id"></p>
</div>

</div>

<footer>
ATTESTATSIYA AI PRO
</footer>

<script>

/* TELEGRAM */

const tg=window.Telegram.WebApp;
tg.ready();
tg.expand();

/* SAHIFALAR */

function openPage(id){
 document.querySelectorAll('.panel').forEach(p=>{
  p.classList.remove('active');
 });
 document.getElementById(id).classList.add('active');

 if(id==='profile') loadProfile();
}

function home(){
 openPage('home');
}

function toggleTopic(id){
 const el=document.getElementById(id);
 el.style.display=el.style.display==='block'?'none':'block';
}

/* PROFIL */

function loadProfile(){
 const user=tg.initDataUnsafe?.user;

 if(user){
  document.getElementById('profile-name').textContent=
   (user.first_name||'')+' '+(user.last_name||'');
  document.getElementById('profile-id').textContent=
   'Telegram ID: '+user.id;
 }else{
  document.getElementById('profile-name').textContent='Foydalanuvchi';
  document.getElementById('profile-id').textContent='Telegram ma’lumoti topilmadi';
 }
}

/* TEST SAVOLLARI */

const questions=[
 {
  q:"Psixologiya fanining predmeti nima?",
  a:["Anatomiya","Psixika va uning qonuniyatlari","Fiziologiya","Ijtimoiy muhit"],
  c:1
 },
 {
  q:"Yaqin rivojlanish zonasi tushunchasi qaysi olimga tegishli?",
  a:["J. Piaje","L.S. Vigotskiy","Z. Freyd","A. Maslou"],
  c:1
 },
 {
  q:"Validlik nima?",
  a:["Natijalar soni","Metodikaning kerakli xususiyatni o‘lchashi","Savollar murakkabligi","Test davomiyligi"],
  c:1
 },
 {
  q:"Idrok nima?",
  a:["Ayrim xususiyatlarni aks ettirish","Narsalarni yaxlit aks ettirish","Esda saqlash","Xayol qilish"],
  c:1
 },
 {
  q:"Klassik temperament turlari nechta?",
  a:["2 ta","3 ta","4 ta","5 ta"],
  c:2
 }
];

let current=0;
let answers=[];
let seconds=3600;
let timerInterval=null;
let testFinished=false;

/* TESTNI BOSHLASH */

function startTest(){
 current=0;
 answers=[];
 seconds=3600;
 testFinished=false;

 openPage('test');
 showQuestion();

 clearInterval(timerInterval);

 document.getElementById('timer').textContent='60:00';

 timerInterval=setInterval(()=>{
  seconds--;

  let m=Math.floor(seconds/60);
  let s=seconds%60;

  document.getElementById('timer').textContent=
   String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');

  if(seconds<=0) finish();
 },1000);
}

/* SAVOLLAR */

function showQuestion(){
 const q=questions[current];

 document.getElementById('question-number').textContent=
  'Savol '+(current+1)+' / '+questions.length;

 document.getElementById('question-text').textContent=q.q;

 const box=document.getElementById('options');
 box.innerHTML='';

 q.a.forEach((option,index)=>{
  const btn=document.createElement('button');
  btn.className='option';
  btn.textContent=String.fromCharCode(65+index)+') '+option;

  if(answers[current]===index){
   btn.classList.add('selected');
  }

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

/* NATIJANI SAQLASH */

function saveTestResult(score,total){
 const results=JSON.parse(
  localStorage.getItem('attestationResults')||'[]'
 );

 results.push({
  score:score,
  total:total,
  percentage:Math.round(score/total*100),
  date:new Date().toLocaleString('uz-UZ')
 });

 localStorage.setItem(
  'attestationResults',
  JSON.stringify(results)
 );
}

/* TESTNI YAKUNLASH */

function finish(){
 if(testFinished)return;

 testFinished=true;
 clearInterval(timerInterval);

 const score=questions.filter((q,i)=>answers[i]===q.c).length;
 const total=questions.length;
 const percentage=Math.round(score/total*100);

 saveTestResult(score,total);

 document.getElementById('result-score').textContent=
  'To‘g‘ri javoblar: '+score+' / '+total;

 document.getElementById('result-percent').textContent=
  'Natija: '+percentage+'%';

 openPage('result');
}

/* NATIJALAR TARIXI */

function showHistory(){
 openPage('history');

 const results=JSON.parse(
  localStorage.getItem('attestationResults')||'[]'
 );

 const box=document.getElementById('history-list');
 box.innerHTML='';

 if(results.length===0){
  box.textContent='Hozircha natijalar mavjud emas.';
  return;
 }

 results.slice().reverse().forEach(item=>{
  const div=document.createElement('div');
  div.className='card';

  div.textContent=
   item.date+' | '+item.score+'/'+item.total+' | '+item.percentage+'%';

  box.appendChild(div);
 });
}

loadProfile();

</script>
</body>
</html>
