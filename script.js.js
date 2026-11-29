
const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
    tg.expand();
    }

    function openSection(section) {
      const content = document.getElementById("content");

        const sections = {
            psychology: {
                  title: "🧠 Psixologiya",
                        text: "Psixologiya fanidan mavzular, qo‘llanmalar va bilimlar."
                            },
                                pedagogy: {
                                      title: "📚 Pedagogika",
                                            text: "Pedagogik bilimlar va kasbiy tayyorgarlik."
                                                },
                                                    standard: {
                                                          title: "📋 Kasbiy standart",
                                                                text: "Kasbiy standart bo‘yicha o‘quv materiallari."
                                                                    },
                                                                        tests: {
                                                                              title: "📝 Attestatsiya testlari",
                                                                                    text: "Attestatsiya sinovlariga tayyorlanish bo‘limi."
                                                                                        },
                                                                                            results: {
                                                                                                  title: "🏆 Mening natijalarim",
                                                                                                        text: "Bu yerda test natijalaringiz ko‘rsatiladi."
                                                                                                            },
                                                                                                                ai: {
                                                                                                                      title: "🤖 AI yordamchi",
                                                                                                                            text: "Sun’iy intellekt yordamchisi bo‘limi."
                                                                                                                                }
                                                                                                                                  };

                                                                                                                                    const item = sections[section];

                                                                                                                                      if (!item) return;

                                                                                                                                        content.innerHTML = `
                                                                                                                                            <h3>${item.title}</h3>
                                                                                                                                                <p>${item.text}</p>
                                                                                                                                                    <button onclick="goHome()" style="
                                                                                                                                                          margin-top:18px;
                                                                                                                                                                padding:12px 20px;
                                                                                                                                                                      background:#2563eb;
                                                                                                                                                                            color:white;
                                                                                                                                                                                  border:0;
                                                                                                                                                                                        border-radius:10px;
                                                                                                                                                                                            ">⬅ Orqaga</button>
                                                                                                                                                                                              `;
                                                                                                                                                                                              }

                                                                                                                                                                                              function goHome() {
                                                                                                                                                                                                document.getElementById("content").innerHTML = `
                                                                                                                                                                                                    <h3>Platformamizga xush kelibsiz!</h3>
                                                                                                                                                                                                        <p>O‘zingizga kerakli bo‘limni tanlang.</p>
                                                                                                                                                                                                          `;
                                                                                                                                                                                                          }
                                                                                                                                                                                                          