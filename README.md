<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=horse24-scraper"><img src="images/banner.png" alt="Horse24 Scraper API by Piloterr – scrape Horse24 data as JSON" width="100%"></a>
</p>

# Horse24 Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=horse24-scraper) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Horse24 Scraper API** lets you extract public data from Horse24 as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Horse24 Ad API** — Read one Horse24 auction lot: price, pedigree, breed, colour, height, seller and location.
- **Horse24 Search API** — List the lots of a Horse24 auction with price, sire, birth date and lot number, or the auctions on the home page.

Use it for listing monitoring, price benchmarks, stock sourcing or market analytics on second-hand and vehicle marketplaces.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Horse24 Ad API](#horse24-ad-api) | `/v2/horse24/ad` | 200 | Read one Horse24 auction lot |
| [Horse24 Search API](#horse24-search-api) | `/v2/horse24/search` | 200 | List the lots of a Horse24 auction with price, sire, birth date and lot number, or the auctions on the home page. |

## Table of contents

- [How it works](#how-it-works)
- [Horse24 Ad API](#horse24-ad-api)
- [Horse24 Search API](#horse24-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=horse24-scraper).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Horse24 Ad API

Read one Horse24 auction lot: price, pedigree, breed, colour, height, seller and location.

`GET | POST https://api.piloterr.com/v2/horse24/ad` · **200 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Full https://www.horse24.com URL of one lot, with /lots/ in the path and the lot number of the site at the end. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/horse24/ad",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://www.horse24.com/fr/auctions/details/oldenburger-next-generation-embryo-and-youngster-auction-2026-533/lots/south-west-l-o-v-e-1513",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type Horse24Ad = {
  id?: string;
  url?: string;
  name?: string;
  sire?: string;
  year?: number;
  breed?: string;
  color?: string;
  image?: string;
  price?: number;
  gender?: string;
  height?: string;
  seller?: string;
  life_id?: string;
  currency?: string;
  dam_sire?: string;
  location?: string;
  birth_date?: string;
  lot_number?: number;
  description?: string;
  price_display?: string;
};

const params = new URLSearchParams({
  "query": "https://www.horse24.com/fr/auctions/details/oldenburger-next-generation-embryo-and-youngster-auction-2026-533/lots/south-west-l-o-v-e-1513",
});

const response = await fetch(`https://api.piloterr.com/v2/horse24/ad?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as Horse24Ad;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/horse24/ad
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://www.horse24.com/fr/auctions/details/oldenburger-next-generation-embryo-and-youngster-auction-2026-533/lots/south-west-l-o-v-e-1513"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "id": "1513",
  "url": "https://www.horse24.com/fr/auctions/details/oldenburger-next-generation-embryo-and-youngster-auction-2026-533/lots/south-west-l-o-v-e-1513",
  "name": "South-West-L-O-V-E",
  "sire": "Latinum",
  "year": 2024,
  "breed": "Oldenburger",
  "color": "Alezan",
  "image": "https://horse24-medias.s3.amazonaws.com/prod_oldenburger_yi1gr/lots/25353/lot-image_1795791534451_png",
  "price": 5500,
  "gender": "Jument",
  "height": "166 cm",
  "seller": "example",
  "life_id": "DE 433330243524",
  "currency": "EUR",
  "dam_sire": "De Niro",
  "location": "Danemark",
  "birth_date": "09.05.2024",
  "lot_number": 5,
  "description": "From a highly successful dam line",
  "price_display": "€ 5.500"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `id` | string | Lot id on Horse24. |
| `url` | string | URL of the lot. |
| `name` | string | Horse or lot name. |
| `sire` | string | Sire. |
| `year` | integer | Birth year. |
| `breed` | string | Breed, in the language of the page. |
| `color` | string | Coat colour, in the language of the page. |
| `image` | string | Main image URL. |
| `price` | integer | Hammer price, else latest bid, else opening price. |
| `gender` | string | Sex, in the language of the page. |
| `height` | string | Height at the withers as written on the page. |
| `seller` | string | Owner name shown on the lot. |
| `life_id` | string | Life number, or the note shown in its place. |
| `currency` | string | EUR when there is a price. |
| `dam_sire` | string | Sire of the dam. |
| `location` | string | Last part of the owner line: town or country. |
| `birth_date` | string | Birth date as written on the page. |
| `lot_number` | integer | Number of the lot in the auction. |
| `description` | string | Short lot description. |
| `price_display` | string | Price with the euro sign. |

## Horse24 Search API

List the lots of a Horse24 auction with price, sire, birth date and lot number, or the auctions on the home page.

`GET | POST https://api.piloterr.com/v2/horse24/search` · **200 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | A full https://www.horse24.com URL of the home page or of an auction, or a keyword matched against the auction links of the French home page. |
| `page` | number | — | Integer from 1. Only page 1 exists; a higher page answers 404. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/horse24/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "oldenburg",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type Horse24Search = {
  results?: {
    id?: string;
    url?: string;
    name?: string;
    sire?: string;
    year?: number;
    image?: string;
    price?: number;
    gender?: string;
    life_id?: string;
    currency?: string;
    dam_sire?: string;
    birth_date?: string;
    lot_number?: number;
    description?: string;
    price_display?: string;
  }[];
  pagination?: {
    next?: unknown;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "oldenburg",
});

const response = await fetch(`https://api.piloterr.com/v2/horse24/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as Horse24Search;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/horse24/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "oldenburg"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "id": "1509",
      "url": "https://www.horse24.com/fr/auctions/details/oldenburger-next-generation-embryo-and-youngster-auction-2026-533/lots/cero-white-t-1509",
      "name": "Cero White T",
      "sire": "Cero Blue TN",
      "year": 2024,
      "image": "https://horse24-medias.s3.amazonaws.com/prod_oldenburger_yi1gr/lots/25346/lot-image_1795791468848_png",
      "price": 8500,
      "gender": "Stallion",
      "life_id": "DE 431319809024",
      "currency": "EUR",
      "dam_sire": "Linton",
      "birth_date": "2024-05-24",
      "lot_number": 1,
      "description": "Like father, like son!",
      "price_display": "€ 8.500"
    },
    {
      "id": "1510",
      "url": "https://www.horse24.com/fr/auctions/details/oldenburger-next-generation-embryo-and-youngster-auction-2026-533/lots/burning-man-sv-1510",
      "name": "Burning Man SV",
      "sire": "Baloutaire PS",
      "year": 2024,
      "image": "https://horse24-medias.s3.amazonaws.com/prod_oldenburger_yi1gr/lots/25343/lot-image_1795791444757_png",
      "price": 7000,
      "gender": "Stallion",
      "life_id": "DE 418180615924",
      "currency": "EUR",
      "dam_sire": "Kanndarco",
      "birth_date": "2024-05-16",
      "lot_number": 2,
      "description": "Son of the 1.60 m star Baloutaire PS",
      "price_display": "€ 7.000"
    }
  ],
  "pagination": {
    "next": null,
    "page": 1,
    "per_page": 24,
    "total_pages": 1,
    "total_results": 24
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] | Lots of the auction (id, name, url, price, price_display, currency, gender, birth_date, year, sire, dam_sire, life_id, lot_number, description, image), or the a |
| `results[].id` | string |  |
| `results[].url` | string |  |
| `results[].name` | string |  |
| `results[].sire` | string |  |
| `results[].year` | integer |  |
| `results[].image` | string |  |
| `results[].price` | integer |  |
| `results[].gender` | string |  |
| `results[].life_id` | string |  |
| `results[].currency` | string |  |
| `results[].dam_sire` | string |  |
| `results[].birth_date` | string |  |
| `results[].lot_number` | integer |  |
| `results[].description` | string |  |
| `results[].price_display` | string |  |
| `pagination` | object | page, per_page, total_results, total_pages and next. Everything comes on page 1, so next is null. |
| `pagination.next` | null |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | integer |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Ad | Search |
|---|---|---|
| cURL (Bash) | [`ad`](examples/curl/ad.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`ad`](examples/php/ad.php) | [`search`](examples/php/search.php) |
| C# | [`ad`](examples/csharp/Ad.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`ad`](examples/go/ad.go) | [`search`](examples/go/search.go) |
| Java | [`ad`](examples/java/AdExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`ad`](examples/ruby/ad.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`ad`](examples/nodejs/ad.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Listing monitoring** — Get alerted when new ads matching your criteria are published.
- **Price benchmarks** — Compute market prices per model, category or location.
- **Sourcing** — Find stock, vehicles, parts or equipment faster than manual browsing.
- **Market analytics** — Measure supply, turnover and pricing trends over time.
- **Data products** — Feed valuation models and dashboards with structured listings.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — Horse24 plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=horse24-scraper).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Horse24?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/horse24/ad` **200**, `/v2/horse24/search` **200**. See the [Piloterr website](https://www.piloterr.com?utm_source=github&utm_medium=referral&utm_campaign=horse24-scraper) for plans.

### What data does the Horse24 API return?

Each endpoint returns structured JSON: **Horse24 Ad** — `id`, `url`, `name`, `sire`, `year`, `breed`; **Horse24 Search** — `results[]`, `results[].id`, `results[].url`, `results[].name`, `results[].sire`, `results[].year`.

### How do I paginate Horse24 results?

Use the `page` parameter and keep requesting while the response indicates more results.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [Agriaffaires Scraper API](https://github.com/piloterr/agriaffaires-scraper)
- [AllKeyShop Scraper API](https://github.com/piloterr/allkeyshop-scraper)
- [Amber Scraper API](https://github.com/piloterr/amberstudent-scraper)
- [Aqar Scraper API](https://github.com/piloterr/aqar-scraper)
- [Arabam Scraper API](https://github.com/piloterr/arabam-scraper)
- [Artnet Scraper API](https://github.com/piloterr/artnet-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=horse24-scraper).
- 🔑 [Get your API key](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=horse24-scraper).

---

<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=horse24-scraper">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=horse24-scraper">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Horse24 is a trademark of its respective owner. This repository is not affiliated with or endorsed by Horse24. Examples are released under the MIT license.</sub>
