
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
      
