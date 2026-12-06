// TEMPORARY discovery probe round 2 for the SimpleSwap DeFi API.
// Read-only GETs only. DELETE after discovery is complete.
import { NextRequest } from "next/server";

const TOKEN = "6567c6822d867b74";

const TARGETS: string[] = [
  // Other path shapes on the API host
  "https://api.simpleswap.io/api/defi/currencies",
  "https://api.simpleswap.io/defi-api/currencies",
  "https://api.simpleswap.io/dex/currencies",
  "https://api.simpleswap.io/defi/pairs",
  "https://api.simpleswap.io/defi/exchanges",
  // Main site backend
  "https://simpleswap.io/api/defi/currencies",
  "https://simpleswap.io/api/defi/networks",
  // Possible dedicated hosts
  "https://defi.simpleswap.io/",
  "https://defi.simpleswap.io/currencies",
  "https://api.defi.simpleswap.io/currencies",
  // v3 behaviour with the DeFi key: same-network pair universe
  "https://api.simpleswap.io/v3/pairs/eth/eth",
  "https://api.simpleswap.io/v3/estimates?fixed=false&tickerFrom=eth&tickerTo=usdt&networkFrom=eth&networkTo=eth&amount=0.2&reverse=false",
  "https://api.simpleswap.io/v3/ranges?fixed=false&tickerFrom=eth&tickerTo=usdt&networkFrom=eth&networkTo=eth",
];

async function probe(url: string, apiKey: string) {
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json", "x-api-key": apiKey },
      signal: AbortSignal.timeout(12000),
    });
    const text = await res.text();
    return { url, status: res.status, body: text.slice(0, 260) };
  } catch (err) {
    return { url, status: 0, body: err instanceof Error ? err.message : "fetch failed" };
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
  for (const url of TARGETS) {
    results.push(await probe(url, apiKey));
  }
  return Response.json({ probedAt: new Date().toISOString(), results });
}
