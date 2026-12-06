// TEMPORARY discovery probe round 3 for the SimpleSwap DeFi API.
// Read-only GETs only. DELETE after discovery is complete.
import { NextRequest } from "next/server";

const TOKEN = "6567c6822d867b74";
const BASE = "https://api.simpleswap.io";

const PATHS: string[] = [
  "/v3/pairs",
  "/v3/pairs/pepe/eth",
  "/v3/currencies/pepe/eth",
  "/v3/ranges?fixed=false&tickerFrom=pepe&tickerTo=usdt&networkFrom=eth&networkTo=eth",
  "/v3/estimates?fixed=false&tickerFrom=pepe&tickerTo=usdt&networkFrom=eth&networkTo=eth&amount=1000000",
  "/v3/estimates?fixed=false&tickerFrom=eth&tickerTo=usdt&networkFrom=eth&networkTo=eth&amount=0.2",
  "/v3/pairs/usdt/eth",
];

async function probe(path: string, apiKey: string) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { Accept: "application/json", "x-api-key": apiKey },
      signal: AbortSignal.timeout(12000),
    });
    const text = await res.text();
    return { path, status: res.status, body: text.slice(0, 300) };
  } catch (err) {
    return { path, status: 0, body: err instanceof Error ? err.message : "fetch failed" };
  }
}

export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.get("k") !== TOKEN) {
    return new Response("Not found", { status: 404 });
  }
  const apiKey = process.env.SIMPLESWAP_DEFI_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "SIMPLESWAP_DEFI_API_KEY is not configured" }, { status: 503 });
  }
  const results = [];
  for (const path of PATHS) {
    results.push(await probe(path, apiKey));
  }
  return Response.json({ probedAt: new Date().toISOString(), results });
}
