bu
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
main{padding:18px;max-width:850px;margin:auto}
.welcome{background:#17243a;padding:18px;border-radius:16px;margin-bottom:18px}
h2{font-size:19px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.item{background:#18263d;padding:18px 12px;border-radius:14px;border:1px solid #293b59;min-height:110px}
.item b{display:block;margin-bottom:9px}
.item span{font-size:13px;color:#b9c6dc}
button{background:#7255dc;color:white;border:0;padding:13px 16px;border-radius:10px;font-size:15px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.5}
.item button{width:100%;margin-top:10px}
.panel{display:none;background:#18263d;padding:18px;border-radius:15px;margin-top:18px}
.panel.active{display:block}
.back{background:#34445f;margin-bottom:12px}
footer{text-align:center;color:#8190a9;padding:25px;font-size:12px}
#attestation-test{display:none;background:#101d32;padding:20px;border-radius:15px;margin-top:15px}
.test-top{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
.test-info{background:#18263d;padding:12px;border-radius:10px;flex:1;text-align:center}
#timer{font-size:20px;font-weight:bold;color:#ffd166}
#question{font-size:17px;line-height:1.5;margin:20px 0}
.answer{display:block;width:100%;text-align:left;margin:9px 0;background:#293e60;color:white;padding:14px;border:2px solid transparent;border-radius:9px}
.answer.selected{background:#247b55;border-color:#65d6a0}
.test-navigation{display:flex;justify-content:space-between;gap:10px;margin-top:18px}
.test-navigation button{flex:1}
#navigator{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin-top:15px}
#navigator button{padding:10px 5px;background:#34445f}
#navigator button.answered{background:#247b55}
#navigator button.current{outline:2px solid white}
#result{display:none;background:#18263d;padding:20px;border-radius:15px;margin-top:15px}
.result-detail{border-bottom:1px solid #34445f;padding:10px 0}
@media(max-width:400px){
main{padding:10px}
#attestation-test{padding:13px}
.test-navigation button{font-size:13px;padding:11px 7px}
}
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
</div><div class="item" style="margin-bottom:15px;">
<b>👤 Shaxsiy kabinet</b>
<span>Telegram profilingiz va shaxsiy natijalaringiz</span>
<button onclick="openPage('profile')">Kabinetga kirish</button>
</div>

<h2>O‘quv bo‘limlari</h2>

<div class="grid">
<div class="item">
<b>🧠 Psixologiya</b>
<span>Mavzular va nazariy bilimlar</span> 
async function sendResultToSupabase(score, total) {
    const tg = window.Telegram.WebApp;

    const response = await fetch(
        "SUPABASE_FUNCTION_URL",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": "SUPABASE_PUBLISHABLE_KEY"
            },
            body: JSON.stringify({
                initData: tg.initData,
                score: score,
                total: total
            })
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.error || "Natijani saqlashda xato");
    }

    return result;
}<button onclick="openPage('psych')">Kirish</button>
</div>

<div class="item">
<b>📚 Pedagogika</b>
<span>Pedagogik bilimlar</span>
<button onclick="openPage('ped')">Kirish</button>
</div>

<div class="item">
<b>📋 Kasbiy standart</b>
<span>7 ta bo‘lim bo‘yicha tayyorgarlik</span>
<button onclick="openPage('standard')">Kirish</button>
</div>

<div class="item">
<b>📝 Attestatsiya testlari</b>
<span>Sinov va bilim nazorati</span>
<button onclick="openPage('tests')">Kirish</button>
</div>

<div class="item">
<b>📊 Natijalar</b>
<span>Test natijalari</span>
<button onclick="openPage('results')">Kirish</button>
</div>

<div class="item">
<b>🤖 AI yordamchi</b>
<span>Bilim olishda yordamchi</span>
<button onclick="openPage('ai')">Kirish</button>
</div>
</div>
</div>

<div id="psych" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>🧠 Psixologiya</h2>
<p>Bu bo‘limda umumiy psixologiya, yosh davrlari psixologiyasi, pedagogik psixologiya va psixodiagnostika mavzulari joylashtiriladi.</p>
</div>

<div id="ped" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📚 Pedagogika</h2>
<p>Pedagogika nazariyasi, ta’lim metodlari va pedagogik mahorat materiallari.</p>
</div>

<div id="standard" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📋 Kasbiy standart</h2>
<p>Kasbiy standartning 7 ta bo‘limi bo‘yicha o‘quv materiallari.</p>
</div>

<div id="tests" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📝 Attestatsiya testlari</h2>
<p>Attestatsiya uchun sinov testlari.</p>
<button onclick="startAttestationTest()">Testni boshlash</button>
</div>

<div id="results" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>📊 Natijalar</h2>
<p>Test natijalari va o‘zlashtirish ko‘rsatkichlari.</p><button onclick="showTestHistory()">📊 Natijalar tarixini ko‘rish</button>
<div id="saved-result">Hozircha test natijasi yo‘q.</div>
</div>

<div id="ai" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>🤖 AI yordamchi</h2>
<p>Sun’iy intellekt yordamchisi keyingi bosqichda ulanadi.</p>
</div><div id="profile" class="panel">
<button class="back" onclick="home()">← Orqaga</button>
<h2>👤 Shaxsiy kabinet</h2>

<div class="welcome">
<p>Ism: <b id="profile-name">Yuklanmoqda...</b></p>
<p>Telegram username: <b id="profile-username">—</b></p>
<p>Telegram ID: <b id="profile-id">—</b></p>
</div>

<h3>📊 Mening natijalarim</h3>
<div id="profile-results">Natijalar hali mavjud emas.</div>
</div>

<div id="attestation-test">
<h2>📝 ATTESTATSIYA TESTI</h2>
<p>50 ta savol | 60 daqiqa</p>

<div class="test-top">
<div class="test-info">
<b id="progress">1 / 50</b>
<p>Savol raqami</p>
</div>
<div class="test-info">
<b id="timer">60:00</b>
<p>Qolgan vaqt</p>
</div>
<div class="test-info">
<b id="answered">0 / 50</b>
<p>Javoblar</p>
</div>
</div>

<div id="question"></div>
<div id="answers"></div>

<div class="test-navigation">
<button onclick="previousQuestion()">⬅ Oldingi savol</button>
<button onclick="nextQuestion()">Keyingi savol ➡</button>
</div>

<h3>Savollar xaritasi</h3>
<div id="navigator"></div>

<button onclick="finish()" style="width:100%;margin-top:20px;background:#247b55">
Testni yakunlash
</button>
</div>

<div id="result">
<h2>📊 Test natijasi</h2>
<h1 id="score"></h1>
<p id="percent"></p>
<p id="summary"></p>
<div id="details"></div>
<button onclick="home()">Bosh sahifaga qaytish</button>
<button onclick="startAttestationTest()">Qayta test ishlash</button>
</div>

</main>

<footer>ATTESTATSIYA AI PRO © 2026</footer>

<script>
function openPage(id){
document.getElementById('home').style.display='none';
document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
document.getElementById(id).classList.add('active');

if(id==='profile'){
loadProfile();
}
}

function home(){
document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
document.getElementById('home').style.display='block';
document.getElementById('attestation-test').style.display='none';
document.getElementById('result').style.display='none';
}

if(window.Telegram && window.Telegram.WebApp){
Telegram.WebApp.ready();
Telegram.WebApp.expand();
}

/* 50 TA TEST SAVOLI */

const questions = [
{q:"Psixik rivojlanishning asosiy harakatlantiruvchi kuchi nima?",a:["Ijtimoiy muhit, faoliyat va ichki qarama-qarshiliklar","Faqat biologik yetilish","Faqat irsiy omillar","Faqat ta'lim mazmuni"],c:0},
{q:"Psixologiyada validlik nimani anglatadi?",a:["Metodikaning aynan o‘lchanishi lozim bo‘lgan xususiyatni o‘lchashi","Natijalarning takrorlanishi","Savollar soni","Tekshiruv tezligi"],c:0},
{q:"Erikson nazariyasida o‘smirlik davrining asosiy inqirozi qaysi?",a:["Ishonch va ishonchsizlik","Identiklik va rollarning chalkashuvi","Mehnatsevarlik va ojizlik","Yaqinlik va yakkalanish"],c:1},
{q:"Psixodiagnostik metodikaning ishonchliligi nimani bildiradi?",a:["Natijalarning barqarorligi va izchilligini","Savollarning murakkabligini","Tekshiruv davomiyligini","Mazmuniy mosligini"],c:0},
{q:"Vigotskiy ta'limotidagi yaqin rivojlanish zonasi nimani anglatadi?",a:["Mustaqil bajariladigan vazifalar chegarasini","Yordam bilan bajariladigan vazifalar darajasini","Biologik imkoniyatlarni","O‘zlashtirilgan bilimlar yig‘indisini"],c:1},
{q:"Temperamentning fiziologik asosini kim nerv tizimi xususiyatlari bilan izohlagan?",a:["I.M.Sechenov","I.P.Pavlov","A.N.Leontyev","L.S.Vigotskiy"],c:1},
{q:"Faoliyat nazariyasida motiv nima?",a:["Faoliyatni undovchi va yo‘naltiruvchi sabab","Harakatning tashqi shakli","Faoliyat natijasi","Ko‘nikmaning avtomatlashuvi"],c:0},
{q:"Bolaning 3 yosh krizisiga xos belgi qaysi?",a:["Maktabga qiziqish","Negativizm va mustaqillikka intilish","Kasbiy identifikatsiya","Abstrakt tafakkurning to‘liq shakllanishi"],c:1},
{q:"Proyektiv metodikalarning asosiy xususiyati nima?",a:["Aniq bilimni tekshirish","Noaniq stimullarga shaxsiy mazmun berish orqali xususiyatlarni o‘rganish","Faqat tezkorlikni o‘lchash","Faqat fiziologik ko‘rsatkichlarni qayd etish"],c:1},
{q:"Aptitude testlar asosan nimani baholaydi?",a:["Hozirgi bilim darajasini","Muayyan faoliyatni egallash imkoniyati va qobiliyatini","Emotsional holatni","Xulqning axloqiy me'yorini"],c:1},
{q:"Korrelyatsiya koeffitsiyenti +1 ga teng bo‘lsa, bu nimani bildiradi?",a:["Bog‘lanish mavjud emas","Mukammal musbat chiziqli bog‘lanish","Mukammal manfiy bog‘lanish","Sababiylik isbotlangan"],c:1},
{q:"Representativlik nimani anglatadi?",a:["Tanlanmaning bosh to‘plam xususiyatlarini yetarli aks ettirishi","Testning qisqaligi","Natijaning yuqoriligi","Savollarning bir xil murakkabligi"],c:0},
{q:"A.V.Petrovskiy yondashuvida shaxs rivojlanishining muhim mexanizmi qaysi?",a:["Faqat biologik yetilish","Ijtimoiy munosabatlar va guruhga kirish jarayonlari","Faqat reflekslar","Faqat irsiyat"],c:1},
{q:"Piaget nazariyasida formal operatsiyalar bosqichining asosiy xususiyati?",a:["Sensor-motor tajribaga bog‘liqlik","Abstrakt va gipotezali fikrlash","Faqat predmetli harakat","Egotsentrik nutqning ustunligi"],c:1},
{q:"Kognitiv dissonans nazariyasini kim ishlab chiqqan?",a:["A.Maslow","L.Festinger","K.Rogers","J.Piaget"],c:1},
{q:"Maslowning ehtiyojlar ierarxiyasida yuqori darajadagi ehtiyoj qaysi?",a:["Fiziologik ehtiyoj","Xavfsizlik","O‘zini ro‘yobga chiqarish","Tegishlilik"],c:2},
{q:"Shaxsning o‘z imkoniyatlari haqidagi ishonchi Bandura nazariyasida nima deyiladi?",a:["Self-efficacy","Kognitiv dissonans","Identifikatsiya","Katarsis"],c:0},
{q:"Emotsional intellektning muhim tarkibiy qismi qaysi?",a:["Faqat xotira hajmi","Emotsiyalarni anglash va boshqarish","Faqat IQ","Sensor sezgirlik"],c:1},
{q:"Stressning umumiy adaptatsion sindromi bosqichlari qaysi?",a:["Motivatsiya–faoliyat–natija","Alarm–qarshilik–holdan toyish","Sezgi–idrok–xotira","Inkor–qabul–moslashuv"],c:1},
{q:"Psixologik maslahatda faol tinglash nimani o‘z ichiga oladi?",a:["Maslahatchining ko‘p gapirishi","Mijozni diqqat bilan tinglash, aniqlashtirish va aks ettirish","Darhol hukm chiqarish","Muammoni mijoz o‘rniga hal qilish"],c:1},
{q:"Diagnostikada standartlashtirish nima?",a:["Tekshiruv sharoiti va yo‘riqnomalarini bir xil qilish","Savollarni istalgancha o‘zgartirish","Natijani subyektiv baholash","Faqat bir kishida sinash"],c:0},
{q:"Kuzatish metodining asosiy cheklovi qaysi?",a:["Xulqni tabiiy sharoitda o‘rganolmasligi","Kuzatuvchi subyektivligi va nazoratning cheklanganligi","Ma'lumot yig‘olmasligi","Faqat laboratoriyada qo‘llanishi"],c:1},
{q:"Longityud tadqiqot nimasi bilan farqlanadi?",a:["Bir martalik tekshiruv","Bir ishtirokchilarni uzoq vaqt davomida takror o‘rganish","Faqat turli yoshlarni taqqoslash","Faqat eksperiment"],c:1},
{q:"Kesim (cross-sectional) tadqiqot qanday tashkil etiladi?",a:["Bir shaxs yillar davomida kuzatiladi","Turli guruhlar bir vaqt oralig‘ida taqqoslanadi","Faqat klinik holatlar tahlil qilinadi","Bir guruhga trening beriladi"],c:1},
{q:"Bolaning o‘yin faoliyati rivojlanishida yetakchi faoliyat bo‘lishi qaysi davrga xos?",a:["Go‘daklik","Maktabgacha yosh","O‘smirlik","Katta yoshlik"],c:1},
{q:"O‘smirlikda tengdoshlar bilan muloqotning ahamiyati nimada?",a:["Faqat vaqt o‘tkazish","Identiklik va ijtimoiy tajriba shakllanishida","Ota-onaga ehtiyojni butunlay yo‘qotishda","Biologik o‘sishni tezlatishda"],c:1},
{q:"Kasbiy yo‘naltirishda qaysi yondashuv maqsadga muvofiq?",a:["Faqat ota-ona kasbini tanlash","Qiziqish, qobiliyat, qadriyat va kasb talablari uyg‘unligini baholash","Faqat yuqori daromadga qarash","Faqat baholarga asoslanish"],c:1},
{q:"Maktab psixologik profilaktikasining asosiy maqsadi?",a:["Muammo yuzaga kelgandan keyin jazolash","Muammolarni erta aniqlash va xavf omillarini kamaytirish","Faqat test o‘tkazish","O‘quvchilarni saralash"],c:1},
{q:"Konfliktni konstruktiv hal etishning samarali usuli?",a:["Ayblashni kuchaytirish","Tomonlar ehtiyojlarini aniqlash va muzokara","Muammoni inkor qilish","Bir tomonning majburan bo‘ysunishi"],c:1},
{q:"Sotsiometriya metodining asosiy vazifasi?",a:["Intellektni o‘lchash","Guruhdagi shaxslararo tanlov va munosabatlarni aniqlash","Temperamentni aniqlash","Xotirani baholash"],c:1},
{q:"Individual yondashuv nimani nazarda tutadi?",a:["Barchaga bir xil talab va usul","O‘quvchining individual xususiyatlariga mos ta'sir","Faqat yuqori o‘zlashtiruvchilar bilan ishlash","Talablarni bekor qilish"],c:1},
{q:"Pedagogik mahoratning muhim tarkibi qaysi?",a:["Faqat fan bilimlari","Kasbiy bilim, pedagogik texnika, muloqot va refleksiya","Faqat qattiqqo‘llik","Faqat tajriba"],c:1},
{q:"Pedagogik takt nimani ifodalaydi?",a:["Talabni doimo keskin qo‘yish","Vaziyatga mos, hurmatli va me'yorli pedagogik ta'sir","O‘quvchini omma oldida tanqid qilish","Qoidalarni o‘zgartirmaslik"],c:1},
{q:"Formativ baholashning asosiy vazifasi?",a:["Faqat yakuniy ball chiqarish","O‘qish jarayonida fikr-mulohaza orqali o‘rganishni yaxshilash","O‘quvchilarni reytingga ajratish","Faqat nazorat ishlarini ko‘paytirish"],c:1},
{q:"Differensial ta'lim nimaga asoslanadi?",a:["O‘quvchilarning ehtiyoj va tayyorgarlik farqlariga","Faqat bir xil topshiriqqa","Faqat sinf yoshiga","Faqat darslik hajmiga"],c:0},
{q:"Inklyuziv ta'limning asosiy tamoyili?",a:["Alohida ehtiyojli bolalarni ajratish","Ta'limda teng ishtirok va zarur moslashtirishlarni ta'minlash","Barcha bolaga bir xil metodni majburlash","Faqat maxsus muassasada o‘qitish"],c:1},
{q:"Pedagogik refleksiya nima?",a:["O‘z pedagogik faoliyatini tahlil va baholash","O‘quvchilarni kuzatish bilangina cheklanish","Dars rejasini yodlash","Baholarni hisoblash"],c:0},
{q:"Samarali qayta aloqa qanday bo‘lishi kerak?",a:["Shaxsni baholovchi va umumiy","Aniq, o‘z vaqtida va rivojlanishga yo‘naltirilgan","Faqat xatolarni sanovchi","Faqat yakunda beriladigan"],c:1},
{q:"Pedagogik muloqotda empatiya nimani bildiradi?",a:["O‘quvchining kechinmalarini tushunishga intilish","O‘quvchi bilan doim rozi bo‘lish","Talablarni bekor qilish","Muammoni e'tiborsiz qoldirish"],c:0},
{q:"Dars maqsadining SMART xususiyati qaysi?",a:["Umumiy va mavhum bo‘lishi","Aniq, o‘lchanadigan, erishiladigan, relevant va muddatli bo‘lishi","Faqat o‘qituvchi faoliyatini ifodalashi","Faqat mazmunni sanashi"],c:1},
{q:"Kasbiy standartning asosiy vazifasi nima?",a:["Kasb bo‘yicha mehnat faoliyati va kompetensiyalarga talablarni belgilash","Faqat ish jadvalini tuzish","Faqat ish haqini belgilash","Faqat ta'til muddatini belgilash"],c:0},
{q:"Mehnat faoliyatini rejalashtirishda birinchi navbatda nima aniqlanadi?",a:["Tasodifiy tadbirlar","Maqsad, vazifalar va kutiladigan natijalar","Hisobot shakli","Tadbirlar soni"],c:1},
{q:"Kompetensiya tushunchasi nimani qamrab oladi?",a:["Faqat nazariy bilimni","Bilim, ko‘nikma, malaka va ularni vaziyatda qo‘llash qobiliyatini","Faqat ish tajribasini","Faqat diplomni"],c:1},
{q:"Kasbiy etikaning muhim talabi qaysi?",a:["Mijoz ma'lumotlarini oshkor qilish","Maxfiylik, hurmat va zarar yetkazmaslik","Shaxsiy fikrni majburlash","Kamsituvchi munosabat"],c:1},
{q:"Maktab psixologining hujjat yuritishida muhim tamoyil?",a:["Ma'lumotni taxmin asosida yozish","Aniqlik, maxfiylik va tegishli me'yorlarga rioya qilish","Barcha ma'lumotni ochiq e'lon qilish","Hujjatlarni norasmiy yuritish"],c:1},
{q:"Monitoring nima?",a:["Bir martalik tadbir","Jarayon va natijalarni muntazam kuzatish hamda tahlil qilish","Faqat yakuniy imtihon","Faqat suhbat"],c:1},
{q:"Psixologik xizmat samaradorligini baholashda nima muhim?",a:["Faqat o‘tkazilgan tadbirlar soni","Maqsad, natija, dinamika va sifat ko‘rsatkichlarini tahlil qilish","Faqat qatnashchilar soni","Faqat hisobot hajmi"],c:1},
{q:"Psixologik yordamda rozilik tamoyili nimani anglatadi?",a:["Mijozga maqsad va jarayon tushuntirilib, ixtiyoriy roziligi olinadi","Har qanday tekshiruv majburiy","Rozilik faqat rahbardan olinadi","Natija mijozga aytilmaydi"],c:0},
{q:"Kasbiy rivojlanishning samarali usuli qaysi?",a:["O‘z malakasini oshirishni to‘xtatish","Refleksiya, trening, tajriba almashish va uzluksiz o‘qish","Faqat eski usullarni qo‘llash","Boshqalarning ishini ko‘chirish"],c:1},
{q:"Psixologik xavfsiz muhitning belgisi?",a:["Qo‘rqitish va kamsitish","Hurmat, ishonch va fikr bildirish imkoniyati","Doimiy raqobat","Xatolar uchun jazolash"],c:1}
];

/* TEST ISHLASH TIZIMI */

let index=0;
let score=0;
let answers={};
let time=3600;
let timerInterval=null;
let testFinished=false;

function showQuestion(){
const q=questions[index];

document.getElementById("question").innerHTML=
"<h3>"+(index+1)+". "+q.q+"</h3>";

const answerBox=document.getElementById("answers");
answerBox.innerHTML="";

q.a.forEach((x,i)=>{
const btn=document.createElement("button");
btn.className="answer"+(answers[index]===i?" selected":"");
btn.textContent=String.fromCharCode(65+i)+". "+x;

btn.onclick=function(){
if(testFinished)return;
answers[index]=i;
showQuestion();
};

answerBox.appendChild(btn);
});

document.getElementById("progress").innerText=
(index+1)+" / "+questions.length;

document.getElementById("answered").innerText=
Object.keys(answers).length+" / "+questions.length;

const nav=document.getElementById("navigator");
nav.innerHTML="";

questions.forEach((q,i)=>{
const b=document.createElement("button");
b.textContent=i+1;

if(answers[i]!==undefined)b.classList.add("answered");
if(i===index)b.classList.add("current");

b.onclick=function(){
index=i;
showQuestion();
};

nav.appendChild(b);
});
}

function nextQuestion(){
if(index<questions.length-1){
index++;
showQuestion();
}else{
finish();
}
}

function previousQuestion(){
if(index>0){
index--;
showQuestion();
}
}

function startTimer(){
clearInterval(timerInterval);

timerInterval=setInterval(function(){
if(testFinished)return;

time--;

document.getElementById("timer").innerText=
Math.floor(time/60)+":"+
String(time%60).padStart(2,"0");

if(time<=0)finish();
},1000);
}

function startAttestationTest(){
index=0;
score=0;
answers={};
time=3600;
testFinished=false;

document.getElementById("home").style.display="none";
document.querySelectorAll(".panel").forEach(p=>p.classList.remove("active"));
document.getElementById("result").style.display="none";
document.getElementById("attestation-test").style.display="block";

document.getElementById("timer").innerText="60:00";

showQuestion();
startTimer();
}

function finish(){
if(testFinished)return;

testFinished=true;
clearInterval(timerInterval);

score=questions.filter((q,i)=>answers[i]===q.c).length;
  saveTestResult(score, questions.length);

document.getElementById("attestation-test").style.display="none";
document.getElementById("result").style.display="block";

document.getElementById("score").innerText=
score+" / "+questions.length;

document.getElementById("percent").innerText=
"Natija: "+Math.round(score/questions.length*100)+"%";

document.getElementById("summary").innerText=
"Javob berilgan: "+Object.keys(answers).length+
" ta. Javobsiz: "+(questions.length-Object.keys(answers).length)+" ta.";

let html="";

questions.forEach((q,i)=>{
const correct=answers[i]===q.c;

html+=`
<div class="result-detail">
<b>${i+1}. ${q.q}</b><br>
<span style="color:${correct?'#65d6a0':'#ff7777'}">
${correct?'To‘g‘ri':'Noto‘g‘ri yoki javobsiz'}
</span><br>
Sizning javobingiz: ${answers[i]===undefined?'Javob berilmagan':q.a[answers[i]]}<br>
To‘g‘ri javob: ${String.fromCharCode(65+q.c)}. ${q.a[q.c]}
</div>`;
});

document.getElementById("details").innerHTML=html;

document.getElementById("saved-result").innerText=
"Oxirgi natija: "+score+" / "+questions.length+
" ("+Math.round(score/questions.length*100)+"%)";
}

function saveTestResult(score, total) {
    let results = JSON.parse(localStorage.getItem("attestationResults") || "[]");

    results.push({
        score: score,
        total: total,
        date: new Date().toLocaleString("uz-UZ")
    });

    localStorage.setItem("attestationResults", JSON.stringify(results));
}

function showTestHistory() {
    let results = JSON.parse(localStorage.getItem("attestationResults") || "[]");

    let text = results.length
        ? results.map((r, i) =>
            `${i + 1}. ${r.score}/${r.total} ball — ${r.date}`
          ).join("<br>")
        : "Hozircha natijalar mavjud emas.";

    document.getElementById("saved-result").innerHTML = text;
}

function loadProfile() {
    const tg = window.Telegram.WebApp;
    const user = tg.initDataUnsafe?.user;

    if (user) {
        document.getElementById("profile-name").innerText =
            [user.first_name, user.last_name].filter(Boolean).join(" ");

        document.getElementById("profile-username").innerText =
            user.username ? "@" + user.username : "Username mavjud emas";

        document.getElementById("profile-id").innerText = user.id;
    } else {
        document.getElementById("profile-name").innerText = "Telegram orqali oching";
        document.getElementById("profile-username").innerText = "—";
        document.getElementById("profile-id").innerText = "—";
    }

    const results = JSON.parse(localStorage.getItem("attestationResults") || "[]");

    document.getElementById("profile-results").innerHTML =
        results.length
        ? results.map((r, i) =>
            `${i + 1}. ${r.score}/${r.total} ball — ${r.date}`
          ).join("<br>")
        : "Natijalar hali mavjud emas.";
}
  
</async function sendResultToSupabase(score, total) {
    const tg = window.Telegram.WebApp;

    const response = await fetch(
        "SUPABASE_FUNCTION_URL",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": "SUPABASE_PUBLISHABLE_KEY"
            },
            body: JSON.stringify({
                initData: tg.initData,
                score: score,
                total: total
            })
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.error || "Natijani saqlashda xato");
    }

    return result;
}script>
<div id="theory" class="panel">
  <button class="back" onclick="home()">← Orqaga</button>
  <h2>📚 Psixologiyadan nazariy bilimlar majmuasi</h2>

  <h3>1. Umumiy psixologiya</h3>
  <p>Psixologiya fanining predmeti, vazifalari, metodlari, psixika va ong.</p>

  <h3>2. Bilish jarayonlari</h3>
  <p>Sezgi, idrok, diqqat, xotira, tafakkur, xayol va nutq.</p>

  <h3>3. Shaxs psixologiyasi</h3>
  <p>Temperament, xarakter, qobiliyat, motivatsiya, hissiyot va iroda.</p>

  <h3>4. Yosh davrlari psixologiyasi</h3>
  <p>Go‘daklikdan yetuklik davrigacha psixik rivojlanish.</p>

  <h3>5. Pedagogik psixologiya</h3>
  <p>Ta'lim, tarbiya, pedagogik muloqot va o‘quvchi psixologiyasi.</p>

  <h3>6. Psixodiagnostika</h3>
  <p>Psixologik metodlar, testlar, validlik va ishonchlilik.</p>
</div></body>
</html>
