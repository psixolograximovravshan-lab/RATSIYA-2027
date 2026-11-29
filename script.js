
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
    tg.expand();
    }

    const questions = [
      {q:"Psixikaning eng muhim vazifasi nima?", a:["Organizmni boshqarish va muhitga moslashtirish","Faqat axborotni saqlash","Faqat his-tuyg‘uni ifodalash","Faqat harakatni bajarish"], c:0},
        {q:"Psixologiya fanining predmeti nima?", a:["Tana tuzilishi","Psixika va uning qonuniyatlari","Ijtimoiy munosabatlar","Faqat xulq-atvor"], c:1},
          {q:"Sezgi deb nimaga aytiladi?", a:["Narsalarni yaxlit aks ettirish","Narsa va hodisalarning alohida xususiyatlarini aks ettirish","Oldingi tajribani tiklash","Muammoni hal qilish"], c:1},
            {q:"Idrokning asosiy xususiyati qaysi?", a:["Tanlovchanlik","Yaxlitlik","Barqarorlik","Barchasi"], c:3},
              {q:"Xotiraning asosiy jarayonlari qaysilar?", a:["Sezish va idrok","Esda olib qolish, saqlash, esga tushirish va unutish","Faqat fikrlash","Faqat tasavvur"], c:1},
                {q:"Tafakkur nima?", a:["Borliqni bilvosita va umumlashgan aks ettirish","Faqat sezgi","Hissiy kechinma","Harakatlar yig‘indisi"], c:0},
                  {q:"Diqqatning ko‘chishi nimani anglatadi?", a:["Diqqatning susayishi","Diqqatning bir faoliyatdan boshqasiga o‘tishi","Bir narsaga uzoq qarash","Bir vaqtda ko‘p ish bajarish"], c:1},
                    {q:"Temperamentning fiziologik asosini kim o‘rgangan?", a:["I.P. Pavlov","J. Piaje","Z. Freyd","A. Maslou"], c:0},
                      {q:"Xarakter nima?", a:["Bilimlar yig‘indisi","Shaxsga xos barqaror individual xususiyatlar majmui","Vaqtinchalik kayfiyat","Tug‘ma refleks"], c:1},
                        {q:"Motiv nima?", a:["Faoliyatga undovchi ichki sabab","Faoliyat natijasi","Jismoniy harakat","Tashqi ko‘rinish"], c:0},
                          {q:"Irodaning asosiy vazifasi nima?", a:["Hissiyotlarni kuchaytirish","Maqsadga erishish yo‘lida xatti-harakatni ongli boshqarish","Faqat eslab qolish","Sezgilarni farqlash"], c:1},
                            {q:"Emotsiya nimani ifodalaydi?", a:["Bilim darajasini","Shaxsning voqelikka subyektiv munosabatini","Jismoniy kuchni","Xotira hajmini"], c:1},
                              {q:"Ontogenez tushunchasi nimani bildiradi?", a:["Insoniyat tarixi","Organizmning individual rivojlanishi","Jamiyat taraqqiyoti","Faqat bolalik davri"], c:1},
                                {q:"Z. Freyd nazariyasida Id nimani anglatadi?", a:["Ongli nazorat","Ijtimoiy me'yor","Instinktiv va ongsiz mayllar","Axloqiy nazorat"], c:2},
                                  {q:"L.S. Vigotskiy rivojlanish nazariyasida qaysi tushunchani ilgari surgan?", a:["Yaqin rivojlanish zonasi","Operant shartlanish","Kollektiv ongsizlik","Psixoseksual bosqich"], c:0},
                                    {q:"J. Piaje nazariyasida bola tafakkuri qanday rivojlanadi?", a:["O‘zgarmaydi","Bosqichma-bosqich","Faqat taqlid orqali","Faqat biologik yetilish bilan"], c:1},
                                      {q:"O‘smirlik davrining muhim psixologik xususiyati qaysi?", a:["Mustaqillikka intilish","O‘yin faoliyatining ustunligi","Mehnat faoliyatining to‘liq shakllanishi","Reflekslarning yo‘qolishi"], c:0},
                                        {q:"Psixodiagnostikada validlik nimani anglatadi?", a:["Natijaning tezligini","Metodikaning aynan o‘lchashi kerak bo‘lgan xususiyatni o‘lchashini","Savollar sonini","Baholash vaqtini"], c:1},
                                          {q:"Test ishonchliligi nimani bildiradi?", a:["Natijalarning barqarorligi va takrorlanuvchanligini","Savollarning qiyinligini","Testning uzunligini","Variantlar sonini"], c:0},
                                            {q:"Shaxs rivojlanishida ijtimoiy muhitning roli qanday?", a:["Hech qanday ta'siri yo‘q","Rivojlanishga ta'sir etuvchi muhim omil","Faqat jismoniy rivojlanishga ta'sir qiladi","Faqat irsiyatni o‘zgartiradi"], c:1}
                                            ];

                                            let current = 0;
                                            let answers = {};
                                            let timeLeft = 1200;
                                            let timer = null;
                                            let finished = false;

                                            function openSection(section) {
                                              const content = document.getElementById("content");

                                                const names = {
                                                    psychology: ["🧠 Psixologiya", "Psixologiya darslari va mavzulari."],
                                                        pedagogy: ["📚 Pedagogika", "Pedagogik bilimlar bo‘limi."],
                                                            standard: ["📋 Kasbiy standart", "Kasbiy standart materiallari."],
                                                                results: ["🏆 Natijalar", "Test natijalari bo‘limi."],
                                                                    ai: ["🤖 AI yordamchi", "AI yordamchi tez orada ulanadi."]
                                                                      };

                                                                        if (section === "tests") {
                                                                            startTest();
                                                                                return;
                                                                                  }

                                                                                    const item = names[section];
                                                                                      if (!item) return;

                                                                                        content.innerHTML = `
                                                                                            <h3>${item[0]}</h3>
                                                                                                <p>${item[1]}</p>
                                                                                                    <button onclick="goHome()" class="backBtn">⬅ Orqaga</button>
                                                                                                      `;
                                                                                                      }

                                                                                                      function goHome() {
                                                                                                        clearInterval(timer);
                                                                                                          finished = false;
                                                                                                            document.getElementById("content").innerHTML = `
                                                                                                                <h3>Platformamizga xush kelibsiz!</h3>
                                                                                                                    <p>O‘zingizga kerakli bo‘limni tanlang.</p>
                                                                                                                      `;
                                                                                                                      }

                                                                                                                      function startTest() {
                                                                                                                        clearInterval(timer);
                                                                                                                          current = 0;
                                                                                                                            answers = {};
                                                                                                                              timeLeft = 1200;
                                                                                                                                finished = false;
                                                                                                                                  showQuestion();

                                                                                                                                    timer = setInterval(() => {
                                                                                                                                        timeLeft--;
                                                                                                                                            const clock = document.getElementById("clock");
                                                                                                                                                if (clock) clock.textContent = formatTime();

                                                                                                                                                    if (timeLeft <= 0) finishTest();
                                                                                                                                                      }, 1000);
                                                                                                                                                      }

                                                                                                                                                      function formatTime() {
                                                                                                                                                        const m = Math.floor(timeLeft / 60);
                                                                                                                                                          const s = timeLeft % 60;
                                                                                                                                                            return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
                                                                                                                                                            }

                                                                                                                                                            function showQuestion() {
                                                                                                                                                              if (finished) return;

                                                                                                                                                                const q = questions[current];
                                                                                                                                                                  const content = document.getElementById("content");

                                                                                                                                                                    content.innerHTML = `
                                                                                                                                                                        <div class="testTop">
                                                                                                                                                                              <span>📝 ATTESTATSIYA TESTI</span>
                                                                                                                                                                                    <strong id="clock">${formatTime()}</strong>
                                                                                                                                                                                        </div>
                                                                                                                                                                                            <p class="progress">Savol ${current + 1} / ${questions.length}</p>
                                                                                                                                                                                                <div class="progressBar">
                                                                                                                                                                                                      <div style="width:${(current + 1) / questions.length * 100}%"></div>
                                                                                                                                                                                                          </div>
                                                                                                                                                                                                              <h3 class="question">${current + 1}. ${q.q}</h3>
                                                                                                                                                                                                                  <div class="answers">
                                                                                                                                                                                                                        ${q.a.map((answer, i) => `
                                                                                                                                                                                                                                <button class="answer ${answers[current] === i ? "selected" : ""}"
                                                                                                                                                                                                                                          onclick="selectAnswer(${i})">
                                                                                                                                                                                                                                                    ${String.fromCharCode(65+i)}. ${answer}
                                                                                                                                                                                                                                                            </button>
                                                                                                                                                                                                                                                                  `).join("")}
                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                          <div class="testNav">
                                                                                                                                                                                                                                                                                <button onclick="previousQuestion()" ${current === 0 ? "disabled" : ""}>⬅ Oldingi</button>
                                                                                                                                                                                                                                                                                      <button onclick="nextQuestion()">${current === 19 ? "Yakunlash" : "Keyingi ➜"}</button>
                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                              <p class="answered">Javob berilgan: ${Object.keys(answers).length} / 20</p>
                                                                                                                                                                                                                                                                                                `;
                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                function selectAnswer(i) {
                                                                                                                                                                                                                                                                                                  if (finished) return;
                                                                                                                                                                                                                                                                                                    answers[current] = i;
                                                                                                                                                                                                                                                                                                      showQuestion();
                                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                                      function previousQuestion() {
                                                                                                                                                                                                                                                                                                        if (current > 0) {
                                                                                                                                                                                                                                                                                                            current--;
                                                                                                                                                                                                                                                                                                                showQuestion();
                                                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                  function nextQuestion() {
                                                                                                                                                                                                                                                                                                                    if (current < questions.length - 1) {
                                                                                                                                                                                                                                                                                                                        current++;
                                                                                                                                                                                                                                                                                                                            showQuestion();
                                                                                                                                                                                                                                                                                                                              } else {
                                                                                                                                                                                                                                                                                                                                  finishTest();
                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                    function finishTest() {
                                                                                                                                                                                                                                                                                                                                      if (finished) return;
                                                                                                                                                                                                                                                                                                                                        finished = true;
                                                                                                                                                                                                                                                                                                                                          clearInterval(timer);

                                                                                                                                                                                                                                                                                                                                            let correct = 0;
                                                                                                                                                                                                                                                                                                                                              questions.forEach((q, i) => {
                                                                                                                                                                                                                                                                                                                                                  if (answers[i] === q.c) correct++;
                                                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                                                      const wrong = questions.length - correct;
                                                                                                                                                                                                                                                                                                                                                        const percent = correct * 5;

                                                                                                                                                                                                                                                                                                                                                          document.getElementById("content").innerHTML = `
                                                                                                                                                                                                                                                                                                                                                              <div class="result">
                                                                                                                                                                                                                                                                                                                                                                    <h2>🏆 TEST YAKUNLANDI</h2>
                                                                                                                                                                                                                                                                                                                                                                          <div class="score">${correct} / 20</div>
                                                                                                                                                                                                                                                                                                                                                                                <h3>${percent}%</h3>
                                                                                                                                                                                                                                                                                                                                                                                      <p>To‘g‘ri javoblar: ${correct}</p>
                                                                                                                                                                                                                                                                                                                                                                                            <p>Noto‘g‘ri javoblar: ${wrong}</p>
                                                                                                                                                                                                                                                                                                                                                                                                  <p>Javobsiz savollar: ${20 - Object.keys(answers).length}</p>
                                                                                                                                                                                                                                                                                                                                                                                                        <button onclick="startTest()" class="restartBtn">🔄 Qayta ishlash</button>
                                                                                                                                                                                                                                                                                                                                                                                                              <button onclick="goHome()" class="backBtn">Bosh sahifa</button>
                                                                                                                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                                                                                                                    `;
                                                                                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                                                                                  
