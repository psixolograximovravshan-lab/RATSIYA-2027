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
 font-family:Arial,sans-serif;
 background:#0b1220;
 color:white;
}
header{
 background:#172554;
 padding:20px;
 text-align:center;
}
header h1{margin:0;font-size:22px}
header p{color:#bfdbfe;margin-bottom:0}
.container{padding:15px;max-width:800px;margin:auto}
.grid{
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:12px;
}
.item,.panel,.card{
 background:#172033;
 border:1px solid #334155;
 border-radius:13px;
 padding:16px;
 margin-bottom:12px;
}
.item b{display:block;font-size:16px;margin-bottom:8px}
.item span{font-size:13px;color:#cbd5e1}
button{
 background:#2563eb;
 color:white;
 border:0;
 padding:12px 15px;
 border-radius:9px;
 cursor:pointer;
 font-size:14px;
 margin-top:10px;
}
button:disabled{opacity:.5}
.back{background:#475569}
.panel{display:none}
.panel.active{display:block}
h2{color:#93c5fd}
.topic{
 background:#263449;
 padding:13px;
 border-radius:9px;
 margin:10px 0;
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
#timer{font-size:20px;color:#facc15;font-weight:bold}
.small{font-size:13px;color:#cbd5e1}
input{
 width:100%;
 padding:12px;
 border-radius:8px;
 border:1px solid #475569;
 background:#0f172a;
 color:white;
 margin:8px 0;
}
footer{text-align:center;padding:20px;color:#94a3b8;font-size:12px}
@media(max-width:450px){
 .grid{grid-template-columns:1fr}
}
</style>
</head>

<body>

<header>
<h1>🧠 ATTESTATSIYA AI PRO</h1>
<p>Psixologlar uchun bilim va tayyorgarlik platformasi</p>
</header>

<div class="container">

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
<h2>🧠 Psixologiya nazariy bilimlari</h2>

<div class="topic" onclick="toggleTopic('t1')">1. Umumiy psixologiya</div>
<div class="topic-content" id="t1">
<h3>Umumiy psixologiya</h3>
<p>Umumiy psixologiya — inson psixikasi, uning qonuniyatlari, faoliyati va rivojlanish mexanizmlarini o‘rganuvchi fan.</p>
<p><b>Psixika</b> — borliqning inson miyasida aks etish shakli.</p>
<p><b>Psixologiya</b> atamasi yunoncha “psyche” — ruh va “logos” — ta’limot so‘zlaridan olingan.</p>
<p><b>Psixik jarayonlar:</b> sezgi, idrok, xotira, tafakkur, xayol, diqqat.</p>
<p><b>Psixik holatlar:</b> kayfiyat, stress, affekt, ruhiy zo‘riqish.</p>
<p><b>Psixik xususiyatlar:</b> temperament, xarakter, qobiliyat.</p>
<p><b>Asosiy olimlar:</b> V. Vundt, I.M. Sechenov, I.P. Pavlov, L.S. Vigotskiy, S.L. Rubinshteyn.</p>
</div>

<div class="topic" onclick="toggleTopic('t2')">2. Bilish jarayonlari</div>
<div class="topic-content" id="t2">
<h3>Bilish jarayonlari</h3>
<p>Bilish jarayonlari insonning atrof-muhitni anglashiga yordam beradigan psixik jarayonlardir.</p>
<p><b>Sezgi</b> — narsa va hodisalarning ayrim xususiyatlarini aks ettirish.</p>
<p><b>Idrok</b> — narsa va hodisalarni yaxlit holda aks ettirish.</p>
<p><b>Diqqat</b> — ongning muayyan obyektga yo‘naltirilishi va jamlanishi.</p>
<p><b>Xotira</b> — ma’lumotni esda olib qolish, saqlash va qayta tiklash jarayoni.</p>
<p><b>Tafakkur</b> — voqelikni umumlashtirib va bilvosita aks ettirish jarayoni.</p>
<p><b>Xayol</b> — avvalgi tajriba asosida yangi obrazlar yaratish.</p>
</div>

<div class="topic" onclick="toggleTopic('t3')">3. Shaxs psixologiyasi</div>
<div class="topic-content" id="t3">
<h3>Shaxs psixologiyasi</h3>
<p>Shaxs — ijtimoiy munosabatlar va ongli faoliyat subyekti bo‘lgan inson.</p>
<p><b>Individ</b> — inson zotining alohida vakili.</p>
<p><b>Individuallik</b> — insonning o‘ziga xos psixologik xususiyatlari majmui.</p>
<p><b>Temperament</b> — psixik faoliyatning dinamik xususiyatlari.</p>
<p>Temperament turlari: sangvinik, xolerik, flegmatik, melanxolik.</p>
<p><b>Xarakter</b> — shaxsning faoliyati va munosabatlarida namoyon bo‘ladigan barqaror xususiyatlar majmui.</p>
<p><b>Qobiliyat</b> — faoliyatni muvaffaqiyatli bajarishga yordam beruvchi individual xususiyat.</p>
<p><b>Motiv</b> — faoliyatga undovchi ichki sabab.</p>
</div>

<div class="topic" onclick="toggleTopic('t4')">4. Yosh davrlari psixologiyasi</div>
<div class="topic-content" id="t4">
<h3>Yosh davrlari psixologiyasi</h3>
<p>Yosh davrlari psixologiyasi inson psixikasining ontogenez davomida rivojlanish qonuniyatlarini o‘rganadi.</p>
<p><b>Ontogenez</b> — individning tug‘ilishidan umrining oxirigacha bo‘lgan individual rivojlanish jarayoni.</p>
<p>Asosiy davrlar: chaqaloqlik, go‘daklik, ilk bolalik, maktabgacha yosh, kichik maktab yoshi, o‘smirlik, o‘spirinlik va yetuklik.</p>
<p><b>L.S. Vigotskiy</b> — yaqin rivojlanish zonasi tushunchasini ishlab chiqqan.</p>
<p><b>Erik Erikson</b> — psixososial rivojlanish bosqichlari nazariyasi muallifi.</p>
<p><b>J. Piaje</b> — bolalarda kognitiv rivojlanish bosqichlarini o‘rgangan.</p>
</div>

<div class="topic" onclick="toggleTopic('t5')">5. Pedagogik psixologiya</div>
<div class="topic-content" id="t5">
<h3>Pedagogik psixologiya</h3>
<p>Pedagogik psixologiya ta’lim-tarbiya jarayonida inson psixikasining rivojlanish qonuniyatlarini o‘rganadi.</p>
<p><b>Ta’lim</b> — bilim, ko‘nikma va malakalarni egallash jarayoni.</p>
<p><b>Tarbiya</b> — shaxsning ijtimoiy va axloqiy sifatlarini shakllantirish jarayoni.</p>
<p><b>Pedagogik qobiliyat</b> — ta’lim-tarbiya faoliyatini samarali tashkil etishga yordam beradigan individual xususiyatlar.</p>
<p><b>Motivatsiya</b> — o‘quv faoliyatiga undovchi sabablar tizimi.</p>
</div>

<div class="topic" onclick="toggleTopic('t6')">6. Psixodiagnostika</div>
<div class="topic-content" id="t6">
<h3>Psixodiagnostika</h3>
<p>Psixodiagnostika — shaxsning individual-psixologik xususiyatlarini aniqlash va baholash usullari haqidagi soha.</p>
<p><b>Test</b> — standartlashtirilgan psixologik o‘lchov vositasi.</p>
<p><b>Validlik</b> — metodikaning aynan o‘lchashi kerak bo‘lgan xususiyatni o‘lchash darajasi.</p>
<p><b>Ishonchlilik</b> — natijalarning barqarorligi va takroriy o‘lchashda yaqin chiqishi.</p>
<p><b>Reprezentativlik</b> — tanlanmaning bosh to‘plam xususiyatlarini qay darajada aks ettirishi.</p>
<p>Metodlar: kuzatish, suhbat, anketa, test, faoliyat mahsulini tahlil qilish.</p>
</div>

</div>

<!-- PEDAGOGIKA -->

<div id="ped" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📚 Pedagogika</h2>
<p>Ushbu bo‘limda pedagogika, ta’lim-tarbiya nazariyasi, pedagogik mahorat va ta’lim metodlari bo‘yicha materiallar joylashtiriladi.</p>
</div>

<!-- KASBIY STANDART -->

<div id="standard" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📋 Kasbiy standart</h2>
<p>Ushbu bo‘limda maktab psixologining kasbiy faoliyati, mehnat vazifalari, bilim va ko‘nikmalariga qo‘yiladigan talablar joylashtiriladi.</p>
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
<button onclick="showHistory()">Natijalar tarixini ko‘rish</button>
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
<h2>👤 Mening profilim</h2>
<p id="profile-name">Foydalanuvchi</p>
<p id="profile-id"></p>
<p class="small">Telegram orqali kirgan foydalanuvchi ma’lumotlari.</p>
</div>

</div>

<footer>
ATTESTATSIYA AI PRO | Psixologlar uchun tayyorgarlik platformasi
</footer>

<script>

/* TELEGRAM */

const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

/* SAHIFALAR */

function openPage(id){
 document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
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
  document.getElementById('profile-name').textContent='Telegram foydalanuvchisi';
  document.getElementById('profile-id').textContent='Telegram ma’lumoti topilmadi';
 }
}

/* TEST SAVOLLARI */

const questions=[
{
 q:"Psixologiya fanining asosiy predmeti nima?",
 a:["Insonning anatomik tuzilishi","Psixika va uning qonuniyatlari","Faqat inson xulq-atvori","Ijtimoiy munosabatlar"],
 c:1
},
{
 q:"Validlik tushunchasi nimani anglatadi?",
 a:["Test natijalarining tezligini","Metodikaning kerakli xususiyatni o‘lchashini","Savollar sonini","Natijalarni hisoblashni"],
 c:1
},
{
 q:"Yaqin rivojlanish zonasi tushunchasi qaysi olimga tegishli?",
 a:["J. Piaje","Z. Freyd","L.S. Vigotskiy","A. Maslou"],
 c:2
},
{
 q:"Idrok qanday jarayon?",
 a:["Narsalarning ayrim xususiyatlarini aks ettirish","Narsalarni yaxlit holda aks ettirish","Ma’lumotni esda saqlash","Yangi obraz yaratish"],
 c:1
},
{
 q:"Temperamentning klassik turlari nechta?",
 a:["Ikki","Uch","To‘rt","Besh"],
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
 timerInterval=setInterval(()=>{
  seconds--;
  let m=Math.floor(seconds/60);
  let s=seconds%60;
  document.getElementById('timer').textContent=
   String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');

  if(seconds<=0) finish();
 },1000);
}

/* SAVOLNI KO‘RSATISH */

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

  if(answers[current]===index) btn.classList.add('selected');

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
 let results=JSON.parse(localStorage.getItem('attestationResults')||'[]');

 results.push({
  score:score,
  total:total,
  percentage:Math.round(score/total*100),
  date:new Date().toLocaleString('uz-UZ')
 });

 localStorage.setItem('attestationResults',JSON.stringify(results));
}

/* SUPABASE ULANISHI */

/* Keyin haqiqiy qiymatlar bilan almashtiriladi */

const SUPABASE_FUNCTION_URL="SUPABASE_FUNCTION_URL";
const SUPABASE_PUBLISHABLE_KEY="SUPABASE_PUBLISHABLE_KEY";

async function sendResultToSupabase(score,total){

 if(SUPABASE_FUNCTION_URL==="SUPABASE_FUNCTION_URL"){
  console.log("Supabase manzili hali kiritilmagan");
  return;
 }

 const response=await fetch(SUPABASE_FUNCTION_URL,{
  method:"POST",
  headers:{
   "Content-Type":"application/json",
   "apikey":SUPABASE_PUBLISHABLE_KEY
  },
  body:JSON.stringify({
   initData:tg.initData,
   score:score,
   total:total
  })
 });

 const result=await response.json();

 if(!response.ok || !result.success){
  throw new Error(result.error||"Natijani saqlashda xato");
 }

 return result;
}

/* TESTNI YAKUNLASH */

function finish(){
 if(testFinished)return;

 testFinished=true;
 clearInterval(timerInterval);

 let score=questions.filter((q,i)=>answers[i]===q.c).length;

 saveTestResult(score,questions.length);

 sendResultToSupabase(score,questions.length)
 .then(()=>console.log("Natija serverga yuborildi"))
 .catch(error=>console.error("Supabase xatosi:",error));

 document.getElementById('result-score').textContent=
  'To‘g‘ri javoblar: '+score+' / '+questions.length;

 document.getElementById('result-percent').textContent=
  'Natija: '+Math.round(score/questions.length*100)+'%';

 openPage('result');
}

/* NATIJALAR TARIXI */

function showHistory(){
 openPage('history');

 const results=JSON.parse(localStorage.getItem('attestationResults')||'[]');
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
