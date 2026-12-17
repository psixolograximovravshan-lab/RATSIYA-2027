
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const ADMIN_ID = "5222537476";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { initData } = await req.json();

    if (!initData) {
      return new Response(JSON.stringify({ error: "Telegram ma'lumoti topilmadi" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!botToken || !supabaseUrl || !serviceKey) {
      throw new Error("Server sozlamalari to'liq emas");
    }

    const params = new URLSearchParams(initData);
    const receivedHash = params.get("hash");
    params.delete("hash");

    const checkString = [...params.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join("\n");

    const encoder = new TextEncoder();
    const secretKey = await crypto.subtle.importKey(
      "raw", encoder.encode("WebAppData"),
      { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
    );

    const secret = await crypto.subtle.sign(
      "HMAC", secretKey, encoder.encode(botToken)
    );

    const hmacKey = await crypto.subtle.importKey(
      "raw", secret,
      { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
    );

    const calculated = await crypto.subtle.sign(
      "HMAC", hmacKey, encoder.encode(checkString)
    );

    const calculatedHash = Array.from(new Uint8Array(calculated))
      .map(b => b.toString(16).padStart(2, "0")).join("");

    if (!receivedHash || calculatedHash !== receivedHash) {
      return new Response(JSON.stringify({ error: "Tekshiruv xatosi" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const user = JSON.parse(params.get("user") || "{}");

    if (String(user.id) !== ADMIN_ID) {
      return new Response(JSON.stringify({ error: "Ruxsat yo'q" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(supabaseUrl, serviceKey);

    const { data: users, error: usersError } = await supabase
      .from("app_users")
      .select("*")
      .order("last_seen", { ascending: false });

    if (usersError) throw usersError;

    const { data: results, error: resultsError } = await supabase
      .from("test_results")
      .select("*")
      .order("created_at", { ascending: false });

    if (resultsError) throw resultsError;

    return new Response(JSON.stringify({
      users,
      results,
      usersCount: users.length,
      testsCount: results.length,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
{
 id: 25,
 title: "Psixologiya — Oliy toifa 25 ta murakkab test",
 category: "Psixologiya",
 tag: "Oliy toifa",
 time: 30,
 questions: [
 {q:"Shaxsda ehtiyoj mavjud, biroq uning qondirilish usuli anglanmagan va obyektga nisbatan oldindan tayyorlik shakllangan. Bu holat qaysi tushunchalar bilan izohlanadi?",
 a:["Motiv — qiziqish — emotsiya","Ehtiyoj — ustanovka — anglanilmagan mayl","Qobiliyat — ko‘nikma — stereotip","Hissiyot — iroda — aks ettirish"],correct:1},
 {q:"Inson tabiiy ehtiyojlarining hayvonlar ehtiyojlaridan farqlanishini qaysi xususiyat to‘g‘ri ifodalaydi?",
 a:["Biologik asosga ega emasligi","Faqat individual xarakterdaligi","Ijtimoiy-tarixiy xususiyat kasb etishi","Faqat ma’naviy ehtiyojlardan iboratligi"],correct:2},
 {q:"Qiziqish rivojlanish bosqichlarining to‘g‘ri ketma-ketligini toping: 1. Turg‘un qiziqish. 2. Qiziquvchanlik. 3. Bilishga qiziqish. 4. Sinchkovlik.",
 a:["2–4–3–1","4–2–1–3","2–3–4–1","3–4–2–1"],correct:0},
 {q:"Uznadzening sharlar tajribasida bir xil sharlar turlicha idrok qilinishi qaysi hodisa bilan izohlanadi?",
 a:["Gallyutsinatsiya","Illuziya","Appertsepsiya","Sensibilizatsiya"],correct:1},
 {q:"Ustanovka tushunchasining inglizcha muqobili va mazmuni qaysi?",
 a:["Drive — biologik turtki","Attitude — ijtimoiy munosabat","Set — anglanilmagan tayyorlik","Need — ongli maqsad"],correct:2},
 {q:"D. Uznadze ta’limotida ustanovka bilan bog‘liq psixofiziologik holat qaysi qism faoliyati mahsuli sifatida ko‘rsatilgan?",
 a:["Bosh miya po‘stlog‘i","Markaziy nerv sistemasining faqat po‘stloq qismi","Periferik qism faoliyati","Retikulyar formatsiya"],correct:2},
 {q:"Olimlar va qarashlarni moslashtiring: 1. Freud; 2. Adler; 3. Horney; 4. Fromm. a) Xavotir; b) Instinktiv moyillik; c) Yolg‘izlik; d) Ustunlikka intilish.",
 a:["1-b, 2-d, 3-a, 4-c","1-d, 2-b, 3-c, 4-a","1-b, 2-a, 3-d, 4-c","1-c, 2-d, 3-a, 4-b"],correct:0},
 {q:"J. Watson bixeviorizmida psixologiyaning asosiy tadqiqot predmeti nima?",
 a:["Ongning ichki tuzilishi","Xulq-atvor va stimul-reaksiya munosabati","Anglanilmagan instinktlar","Ma’naviy qadriyatlar"],correct:1},
 {q:"K. Lewinning maydon nazariyasida xulq-atvorni belgilovchi asosiy omil nima?",
 a:["Faqat biologik ehtiyoj","Faqat o‘tmish tajribasi","Shaxs va psixologik muhitning o‘zaro ta’siri","Faqat tashqi rag‘bat"],correct:2},
 {q:"A. N. Leontyev nazariyasiga ko‘ra faoliyat, harakat va operatsiya qanday belgilanadi?",
 a:["Motiv, maqsad, bajarish shartlari","Maqsad, ehtiyoj, motiv","Refleks, ehtiyoj, qiziqish","Operatsiya, motiv, hissiyot"],correct:0},
 {q:"Motivlarning aks ettirish darajasi va sifatiga ko‘ra iyerarxiyasiga qaysilar kiradi?",
 a:["Individual va jamoaviy","Uzoq va qisqa muddatli","Kuchli va kuchsiz","Biologik, psixologik va yuksak ma’naviy"],correct:3},
 {q:"Shaxs bilan obyekt o‘rtasida tabiiy ravishda yuzaga keladigan o‘zaro aloqalar nima deb ataladi?",
 a:["Subyektiv munosabat","Obyektiv munosabat","Emotsional ekspressiya","Dinamik stereotip"],correct:1},
 {q:"Quyidagi holatlarning to‘g‘ri tasnifini toping: 1. Imtihondagi quvonch. 2. Kasbga barqaror hurmat. 3. Kuchli qisqa muddatli hissiy portlash.",
 a:["Hissiyot, emotsiya, kayfiyat","Affekt, emotsiya, hissiyot","Emotsiya, hissiyot, affekt","Kayfiyat, affekt, hissiyot"],correct:2},
 {q:"Dinamik stereotip tushunchasini kim ilgari surgan va u nimani anglatadi?",
 a:["Pavlov — takrorlanuvchi ta’sirlar asosida shartli reflekslar tizimi","Uznadze — anglanilmagan tayyorlik","Selye — moslashuv reaksiyasi","Lewin — psixologik maydon"],correct:0},
 {q:"Emotsiyaning ekspressiv va fiziologik jihatlari qaysi javobda to‘g‘ri farqlangan?",
 a:["Ekspressiv — gormonlar; fiziologik — mimika","Ekspressiv — mimika va ovoz; fiziologik — ichki organlar faoliyati","Ekspressiv — fikrlash; fiziologik — axloq","Ekspressiv — ehtiyoj; fiziologik — qiziqish"],correct:1},
 {q:"Bir shaxsga nisbatan muhabbat va nafratning bir vaqtda kechishi qanday hissiyot?",
 a:["Stenik","Astеnik","Ambivalent","Befarqlik"],correct:2},
 {q:"Hissiy holatlarning yuzaga kelishida qaysi miya tuzilmalari hamkorlik qiladi?",
 a:["Faqat orqa miya","Faqat miyacha","Faqat periferik nerv sistemasi","Bosh miya po‘stlog‘i va po‘stloq osti markazlari"],correct:3},
 {q:"Stress nazariyasi va moslashuv sindromi tushunchasini qaysi olim ishlab chiqqan?",
 a:["Carroll Izard","Hans Selye","Ivan Pavlov","Sigmund Freud"],correct:1},
 {q:"Stenik emotsiyaning asosiy xususiyati qaysi?",
 a:["Faoliyatni susaytirish","Befarqlikni kuchaytirish","Faollik va kuch-quvvatni oshirish","Uzoq muddatli tushkunlik"],correct:2},
 {q:"Affekt holatining asosiy xususiyati qaysi?",
 a:["Uzoq muddatli barqaror munosabat","Kuchli va qisqa muddatli emotsional portlash","Anglanilmagan tayyorlik","Doimiy qiziqish"],correct:1},
 {q:"Carroll Izard nazariyasiga ko‘ra asosiy hissiyotlar qaysi qatorda to‘g‘ri berilgan?",
 a:["Burch, vijdon, or-nomus","Faqat estetik va intellektual hissiyotlar","Qiziqish, quvonch, hayrat, qayg‘u, g‘azab, nafrat, jirkanish, qo‘rquv va uyat","Kayfiyat, stress va affekt"],correct:2},
 {q:"Yuqori hissiyotlarni moslashtiring: 1. Axloqiy; 2. Estetik; 3. Intellektual; 4. Praktik. a) Bilish; b) Mehnat; c) Go‘zallik; d) Axloqiy me’yorlar.",
 a:["1-d, 2-c, 3-a, 4-b","1-c, 2-d, 3-b, 4-a","1-d, 2-a, 3-c, 4-b","1-b, 2-c, 3-d, 4-a"],correct:0},
 {q:"Olimlar va tushunchalarni moslashtiring: 1. Pavlov; 2. Uznadze; 3. Lewin; 4. Selye. a) Maydon nazariyasi; b) Dinamik stereotip; c) Moslashuv sindromi; d) Ustanovka.",
 a:["1-b, 2-d, 3-a, 4-c","1-d, 2-b, 3-c, 4-a","1-a, 2-c, 3-d, 4-b","1-c, 2-a, 3-b, 4-d"],correct:0},
 {q:"Quyidagi fikrlardan qaysilari to‘g‘ri? 1. Ehtiyoj faollik manbai. 2. Motiv faoliyat yo‘nalishini belgilaydi. 3. Qiziqish faqat biologik ehtiyojdan shakllanadi. 4. Ustanovka anglanilmagan tayyorlikdir.",
 a:["1, 2, 3","2, 3, 4","1, 3, 4","1, 2, 4"],correct:3},
 {q:"O‘qituvchi yangi metodikani o‘zlashtirishga ehtiyoj sezadi, maqsad qo‘yadi va harakat qiladi. Oldingi tajribasi idrokiga ta’sir ko‘rsatadi. Qaysi tushunchalar majmuasi mos?",
 a:["Ehtiyoj — motiv — maqsadli harakat — ustanovka","Affekt — stereotip — stress","Ambivalent hissiyot — maydon nazariyasi","Gallyutsinatsiya — sensibilizatsiya — affekt"],correct:0}
 ]
   }
   
      
