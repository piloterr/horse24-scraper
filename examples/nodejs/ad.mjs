// Horse24 Ad API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node ad.mjs

const params = new URLSearchParams({
  "query": "https://www.horse24.com/fr/auctions/details/oldenburger-next-generation-embryo-and-youngster-auction-2026-533/lots/south-west-l-o-v-e-1513",
});

const response = await fetch(`https://api.piloterr.com/v2/horse24/ad?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
