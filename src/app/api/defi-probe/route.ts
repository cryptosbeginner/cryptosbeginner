// TEMPORARY discovery probe for the SimpleSwap DeFi API (no public docs).
// Read-only GETs with the DeFi key; reports status + truncated body only.
// Guarded by a one-time token. DELETE after discovery is complete.
import { NextRequest } from "next/server";

const BASE = "https://api.simpleswap.io";
const TOKEN = "6567c6822d867b74";

const CANDIDATES: string[] = [
  "/defi/currencies",
  "/defi/networks",
  "/defi/chains",
  "/defi/tokens",
  "/defi/v1/currencies",
  "/defi/v1/networks",
  "/defi/v1/tokens",
  "/v1/defi/currencies",
  "/defi",
  "/defi/v1",
  "/defi/quote?chainId=1",
  "/defi/1/quote",
  "/defi/swap/quote",
  "/v3/defi/currencies",
  "/v3/currencies", // control: does the DeFi key authenticate on the classic API?
];

async function probe(path: string, apiKey: string) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { Accept: "application/json", "x-api-key": apiKey },
      signal: AbortSignal.timeout(12000),
    });
    const text = await res.text();
    return { path, status: res.status, body: text.slice(0, 240) };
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
  for (const path of CANDIDATES) {
    results.push(await probe(path, apiKey));
  }
  return Response.json({ probedAt: new Date().toISOString(), results });
}
