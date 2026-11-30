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
<div id="tests" class="panel"><button class="back" onclick="home()">← Orqaga</button><h2>📝 Attestatsiya testlari</h2><p>Attestatsiya uchun sinov testlari shu bo‘limda tashkil etiladi.</p><button onclick="startAttestationTest()">Testni boshlash</button>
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
<div id="attestation-test" style="display:none;background:#101d32;color:white;padding:20px;border-radius:15px;margin:15px;">
  <h2>📝 ATTESTATSIYA TESTI</h2>
  <p>50 ta savol | 60 daqiqa</p>
  <div id="timer">60:00</div>
  <div id="question"><<div style="display:flex; justify-content:space-between; gap:10px; margin-top:15px;">
    <button onclick="previousQuestion()">⬅ Oldingi savol</button>
    <button onclick="nextQuestion()">Keyingi savol ➡</button>
  </div>
</div>

<script>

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
function nextQuestion() {
    if (selectedAnswer === null) {
        alert("Avval javobni tanlang!");
        return;
    }

    answers[currentQuestion] = selectedAnswer;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        selectedAnswer = answers[currentQuestion] ?? null;
        showQuestion();
    } else {
        finish();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        selectedAnswer = answers[currentQuestion] ?? null;
        showQuestion();
    }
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
</script></body>
</html>
 
