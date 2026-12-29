export async function handler() {
  try {
    const r = await fetch("https://api.gold-api.com/price/XAU", { cache: "no-store" });
    if (!r.ok) return { statusCode: 502, body: JSON.stringify({ error: "upstream" }) };
    const d = await r.json();
    const price = Number(d?.price);
    if (!Number.isFinite(price)) return { statusCode: 500, body: JSON.stringify({ error: "bad price" }) };
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ symbol: "XAUUSD", price, time: Date.now() })
    };
  } catch {
    return { statusCode: 500, body: JSON.stringify({ error: "fetch failed" }) };
  }
}
