#!/usr/bin/env bash
# Horse24 Ad API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./ad.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/horse24/ad" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.horse24.com/fr/auctions/details/oldenburger-next-generation-embryo-and-youngster-auction-2026-533/lots/south-west-l-o-v-e-1513
