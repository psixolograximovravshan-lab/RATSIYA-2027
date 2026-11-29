
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ATTESTATSIYA AI PRO</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
*{box-sizing:border-box}
body{margin:0;background:#0b1220;color:white;font-family:Arial,sans-serif}
header{padding:24px 18px;background:linear-gradient(135deg,#172b55,#512b86)}
header h1{font-size:23px;margin:0 0 8px}
header p{color:#d5dcf5;margin:0}
main{padding:18px}
.welcome{background:#17243a;padding:18px;border-radius:16px;margin-bottom:18px}
h2{font-size:19px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.item{background:#18263d;padding:18px 12px;border-radius:14px;border:1px solid #293b59;min-height:110px}
.item b{display:block;margin-bottom:9px}
.item span{font-size:13px;color:#b9c6dc}
button{background:#7255dc;color:white;border:0;padding:13px 16px;border-radius:10px;font-size:15px;font-weight:bold;cursor:pointer}
.item button{width:100%;margin-top:10px}
.panel{display:none;background:#18263d;padding:18px;border-radius:15px;margin-top:18px}
.panel.active{display:block}
.back{background:#34445f;margin-bottom:12px}
footer{text-align:center;color:#8190a9;padding:25px;font-size:12px}
</style>
</head>
<body>
<header>
<h1>ATTESTATSIYA AI PRO</h1>
<p>Psixologlar uchun professional tayyorgarlik platformasi</p>
</header>
<main>
<div id="home">
<div class="welcome">
<h2>Xush kelibsiz!</h2>
<p>Bilimingizni oshiring, testlarda qatnashing va attestatsiyaga tayyorlaning.</p>
</div>
<h2>O‘quv bo‘limlari</h2>
<div class="grid">
<div class="item"><b>🧠 Psixologiya</b><span>Mavzular va nazariy bilimlar</span><button onclick="openPage('psych')">Kirish</button></div>
<div class="item"><b>📚 Pedagogika</b><span>Pedagogik bilimlar</span><button onclick="openPage('ped')">Kirish</button></div>
<div class="item"><b>📋 Kasbiy standart</b><span>7 ta bo‘lim bo‘yicha tayyorgarlik</span><button onclick="openPage('standard')">Kirish</button></div>
<div class="item"><b>📝 Attestatsiya testlari</b><span>Sinov va bilim nazorati</span><button onclick="openPage('tests')">Kirish</button></div>
<div class="item"><b>📊 Natijalar</b><span>Test natijalari</span><button onclick="openPage('results')">Kirish</button></div>
<div class="item"><b>🤖 AI yordamchi</b><span>Bilim olishda yordamchi</span><button onclick="openPage('ai')">Kirish</button></div>
</div>
</div>

<div id="psych" class="panel"><button class="back" onclick="home()">← Orqaga</button><h2>🧠 Psixologiya</h2><p>Bu bo‘limda umumiy psixologiya, yosh davrlari psixologiyasi, pedagogik psixologiya va psixodiagnostika mavzulari joylashtiriladi.</p></div>
<div id="ped" class="panel"><button class="back" onclick="home()">← Orqaga</button><h2>📚 Pedagogika</h2><p>Pedagogika nazariyasi, ta’lim metodlari va pedagogik mahorat materiallari.</p></div>
<div id="standard" class="panel"><button class="back" onclick="home()">← Orqaga</button><h2>📋 Kasbiy standart</h2><p>Kasbiy standartning 7 ta bo‘limi bo‘yicha o‘quv materiallari.</p></div>
<div id="tests" class="panel"><button class="back" onclick="home()">← Orqaga</button><h2>📝 Attestatsiya testlari</h2><p>Attestatsiya uchun sinov testlari shu bo‘limda tashkil etiladi.</p><button onclick="alert('Testlar keyingi bosqichda qo‘shiladi')">Testni boshlash</button></div>
<div id="results" class="panel"><button class="back" onclick="home()">← Orqaga</button><h2>📊 Natijalar</h2><p>Test natijalari va o‘zlashtirish ko‘rsatkichlari.</p></div>
<div id="ai" class="panel"><button class="back" onclick="home()">← Orqaga</button><h2>🤖 AI yordamchi</h2><p>Sun’iy intellekt yordamchisi keyingi bosqichda ulanadi.</p></div>
</main>
<footer>ATTESTATSIYA AI PRO © 2026</footer>
<script>
function openPage(id){
document.getElementById('home').style.display='none';
document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
document.getElementById(id).classList.add('active');
}
function home(){
document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
document.getElementById('home').style.display='block';
}
if(window.Telegram && window.Telegram.WebApp){
Telegram.WebApp.ready();
Telegram.WebApp.expand();
}
</script>
</body>
</html>

<div id="attestation-test" style="display:none;background:#101d32;color:white;padding:20px;border-radius:15px;margin:15px;">
  <h2>📝 ATTESTATSIYA TESTI</h2>
  <p>50 ta savol | 60 daqiqa</p>
  <div id="timer">60:00</div>
  <div id="question"></div>
  <div id="answers"></div>
  <button onclick="nextQuestion()">Keyingi savol →</button>
  <p id="progress"></p>
</div>

<script>
const questions = [
{
q:"Psixik rivojlanishning asosiy harakatlantiruvchi kuchi nima?",
a:["Ijtimoiy muhit va faoliyat jarayonidagi qarama-qarshiliklar","Faqat biologik yetilish","Faqat irsiy omillar","Faqat ta'lim mazmuni"],
c:0
},
{
q:"Psixologiyada validlik tushunchasi nimani anglatadi?",
a:["Metodikaning o‘lchashi kerak bo‘lgan xususiyatni o‘lchash darajasi","Natijalarning takrorlanishi","Savollar soni","Tekshiruv tezligi"],
c:0
},
{
q:"Erikson nazariyasida o‘smirlik davrining asosiy inqirozi qaysi?",
a:["Ishonch va ishonchsizlik","Identiklik va rollarning chalkashuvi","Mehnatsevarlik va ojizlik","Yaqinlik va yakkalanish"],
c:1
},
{
q:"Psixodiagnostik metodikaning ishonchliligi nimani bildiradi?",
a:["Natijalarning barqarorligini","Savollarning murakkabligini","Tekshiruv davomiyligini","Faqat mazmuniy moslikni"],
c:0
},
{
q:"Vigotskiy ta'limotidagi yaqin rivojlanish zonasi nimani ifodalaydi?",
a:["Bolaning mustaqil bajara oladigan ishlarini","Yordam bilan bajara oladigan vazifalar darajasini","Faqat biologik imkoniyatlarni","O‘zlashtirilgan bilimlar yig‘indisini"],
c:1
}
];

let index=0, score=0, answers={};
let time=3600;
function showQuestion(){
 const q=questions[index];
 document.getElementById("question").innerHTML="<h3>"+(index+1)+". "+q.q+"</h3>";
 document.getElementById("answers").innerHTML=q.a.map((x,i)=>
 `<button style="display:block;width:100%;margin:8px 0;background:#293e60;color:white;padding:12px;border:0;border-radius:8px" onclick="choose(${i})">${String.fromCharCode(65+i)}. ${x}</button>`
 ).join("");
 document.getElementById("progress").innerText=(index+1)+" / "+questions.length;
}
function choose(n){
 answers[index]=n;
 document.querySelectorAll("#answers button").forEach((b,i)=>{
 b.style.background=i===n?"#247b55":"#293e60";
 });
}
function nextQuestion(){
 if(answers[index]===undefined){alert("Javobni belgilang!");return;}
 if(index<questions.length-1){index++;showQuestion();}
 else finish();
}
function finish(){
 score=questions.filter((q,i)=>answers[i]===q.c).length;
 document.getElementById("question").innerHTML="<h2>Natija: "+score+" / "+questions.length+"</h2>";
 document.getElementById("answers").innerHTML="";
 document.getElementById("progress").innerText="Test yakunlandi";
}
setInterval(()=>{
 if(time>0){
 time--;
 document.getElementById("timer").innerText=
 Math.floor(time/60)+":"+String(time%60).padStart(2,"0");
 }else finish();
},1000);
function startAttestationTest(){
 document.getElementById("home").style.display="none";
 document.getElementById("attestation-test").style.display="block";
 showQuestion();
}
</script>
