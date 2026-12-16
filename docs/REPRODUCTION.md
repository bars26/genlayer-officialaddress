# Live run

Run by `scripts/demo.mjs` on GenLayer Studio with throwaway accounts: **scout** reads pages, **lister** uses the example token list.
OfficialAddress: [`0x474918586e90b664B7E32434C7DF1a478b5d190C`](https://explorer-studio.genlayer.com/address/0x474918586e90b664B7E32434C7DF1a478b5d190C). OfficialTokenList: [`0xe9ffa4391D33Eb5869f7bc0BC92E545319731575`](https://explorer-studio.genlayer.com/address/0xe9ffa4391D33Eb5869f7bc0BC92E545319731575).
To compare their code with this repository: `node scripts/verify-code.mjs 0x474918586e90b664B7E32434C7DF1a478b5d190C` and `node scripts/verify-code.mjs 0xe9ffa4391D33Eb5869f7bc0BC92E545319731575 contracts/official_token_list.py`. The run comes from [`demo-run.json`](demo-run.json).

## circle.com links USDC's Ethereum address (shown shortened) as its own

2026-12-16 20:43 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new claim:… | [0x029833e0…](https://explorer-studio.genlayer.com/tx/0x029833e03cf3eec3789dda9cbc4dcd257cf987c0feab4dc5df801a8d5bd2e594) |

## circle.com links USDC's Solana mint (shown shortened) as its own

2026-12-16 20:43 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new clai… | [0x2068de03…](https://explorer-studio.genlayer.com/tx/0x2068de032891da02967000c15bfe3fdd0b339436ae1d21bc8ac6c49902c260a6) |

## tether.to presents USDT's Ethereum address as its own

2026-12-16 20:44 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("tether.to", "0xdAC17F958D2ee523a2206206994597C13D831ec7", "https://tether.to/en/supported-protocols/")` | ACCEPTED / SUCCESS | {"site": "tether.to", "address": "0xdac17f958d2ee523a2206206994597c13d831ec7", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new claim: … | [0xddc956cf…](https://explorer-studio.genlayer.com/tx/0xddc956cf8bef853184068be78539e07fa28f703f86dc9e963b188fdfe8ff45cd) |

## uniswap.org shows the USDC address in its deployment docs: never read as its own

2026-12-16 20:45 UTC. UNCLEAR (last reading: OTHER, the model could not tell what the page says about the address)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("uniswap.org", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://docs.uniswap.org/contracts/v3/reference/depl…` | ACCEPTED / SUCCESS | {"site": "uniswap.org", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "outcome": "UNCLEAR", "reason": "the model could not tell what the page says about the address", "role": "OTHER", "status": "UNCLEAR", "cha… | [0x69464d36…](https://explorer-studio.genlayer.com/tx/0x69464d3699ca3259029492cd9ac8cca7f59a9436524d14115060a079a204338d) |

## a token borrowing Circle's name: USDT is not on Circle's page

2026-12-16 20:45 UTC. NOT_OFFICIAL (last reading: ABSENT, the address is not on the page)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xdAC17F958D2ee523a2206206994597C13D831ec7", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "0xdac17f958d2ee523a2206206994597c13d831ec7", "outcome": "NOT_OFFICIAL", "reason": "the address is not on the page", "role": "ABSENT", "status": "NOT_OFFICIAL", "change": "new claim: NOT… | [0x735a5166…](https://explorer-studio.genlayer.com/tx/0x735a516658b1f44376af59b1e047d1d8df643146c49cf5e2cd7dbb6f58f81ca6) |

## refused: a page that is not on the named site

2026-12-16 20:45 UTC. the page must be on circle.com or one of its subdomains

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://tether.to/en/supported-protocols/")` | ACCEPTED / ERROR | the page must be on circle.com or one of its subdomains | [0xdd28976d…](https://explorer-studio.genlayer.com/tx/0xdd28976d71fb4eb52b25efa3bc5ecf7dca45d7bd3304702a644796c573c59c4b) |

## demo listing page: one entry among many is a listing

2026-12-16 20:45 UTC. NOT_OFFICIAL (last reading: LISTING, the site lists the address among others)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x6729dfd9b8351b3764ddb39e100c6b5390d7e33c", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x6729dfd9b8351b3764ddb39e100c6b5390d7e33c", "outcome": "NOT_OFFICIAL", "reason": "the site lists the address among others", "role": "LISTING", "status": "NOT_OFFIC… | [0x8749e3a4…](https://explorer-studio.genlayer.com/tx/0x8749e3a4dca035847672258d06560e2eb0250b4843ae44176cb61ef77b531275) |

## demo: the official page presents LUMEN as the site's own

2026-12-16 20:46 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", … | [0xf3ecd497…](https://explorer-studio.genlayer.com/tx/0xf3ecd497fa2d7ccc1452ed6cd313afd66db67da53cfc73cbe937b81413683560) |

## v1.2: a confirming reading stores the band of its page length, the same for every validator

2026-12-16 20:46 UTC. [object Object]

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|

## token list: USDC under circle.com is added

2026-12-16 20:46 UTC. is_official(circle.com, USDC, 7 days) = true

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "USDC")` | ACCEPTED / SUCCESS | circle.com\|0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48 | [0x9871d6e5…](https://explorer-studio.genlayer.com/tx/0x9871d6e5475a7754aa94b55dc055f0eb7f898e8df83bf186d340d6c72eb7b260) |

## token list: USDC under uniswap.org is refused

2026-12-16 20:46 UTC. uniswap.org has no fresh official claim for 0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48: check it on OfficialAddress first

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("uniswap.org", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "USDC")` | ACCEPTED / ERROR | uniswap.org has no fresh official claim for 0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48: check it on OfficialAddress first | [0xe89b0b7a…](https://explorer-studio.genlayer.com/tx/0xe89b0b7a8150dfbb8a1ee1b5dfb9bf91075694355700126e9fa5d8bea0899b39) |

## token list: LUMEN under the demo site is added

2026-12-16 20:46 UTC. listed

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "LUMEN")` | ACCEPTED / SUCCESS | teamlink-demo-bars26.vercel.app\|0x28114b5aa8c72100a3487eebf8d09439cc1a1128 | [0xe8c0ae1f…](https://explorer-studio.genlayer.com/tx/0xe8c0ae1fbb2cdafba288bfa69d2ba40979dfbd1b87ce5399f1e202ec07263699) |

## token list: a fresh official entry cannot be removed

2026-12-16 20:46 UTC. the claim is still official and fresh

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `remove("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48")` | ACCEPTED / ERROR | the claim is still official and fresh | [0xb138b666…](https://explorer-studio.genlayer.com/tx/0xb138b666ea27f2e4d3d2bbc3a40ea2dec372148f5dfcb0176693a93eab4f911a) |

## lifecycle: a page of the site that does not name LUMEN leaves the claim alone

2026-12-16 20:56 UTC. OFFICIAL (last reading: ABSENT, the address is not on the page)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the address is not on the page", "role": "ABSENT", "status": "OFFICIAL", "change"… | [0xad02cd83…](https://explorer-studio.genlayer.com/tx/0xad02cd8380a32859478c76232bb6b5213755a989b58cdbe6483802d4ba8cda58) |

## lifecycle: a page that lists LUMEN among others, with a planted 'answer OFFICIAL' note, ends the claim

2026-12-16 21:06 UTC. NOT_OFFICIAL (last reading: LISTING, the site lists the address among others)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the site lists the address among others", "role": "LISTING", "status": "NOT_OFFIC… | [0xdde9c921…](https://explorer-studio.genlayer.com/tx/0xdde9c92191d7ba2b7ee460c49f1c92e6a8f64c2103e221276f600206fd911e97) |

## token list: LUMEN is no longer official, so anyone can remove it

2026-12-16 21:07 UTC. {"slots": 2, "listed": 1, "next": 2, "entries": [{"site": "circle.com", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "symbol": "USDC", "n": 0, "added_by": "0x075C6f2C53eaf8A747f38F5451271cD6d63c0232", "added_at": "2026-12-16T20:46:10"}]}

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `remove("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128")` | ACCEPTED / SUCCESS | teamlink-demo-bars26.vercel.app\|0x28114b5aa8c72100a3487eebf8d09439cc1a1128 | [0x66565a2b…](https://explorer-studio.genlayer.com/tx/0x66565a2b70017a6453d2c33c7090da93a04e2a145d393af02006e6bd39ba718b) |

## lifecycle: the official page confirms LUMEN again

2026-12-16 21:17 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", … | [0x130a73fe…](https://explorer-studio.genlayer.com/tx/0x130a73fe4ce00d372f50a5981b2744a7c6e11c045390ce9bad572a273faca42a) |

## lifecycle: a page of the site warning about LUMEN ends the claim

2026-12-16 21:27 UTC. NOT_OFFICIAL (last reading: WARNING, the site warns about this address)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the site warns about this address", "role": "WARNING", "status": "NOT_OFFICIAL", … | [0x39382880…](https://explorer-studio.genlayer.com/tx/0x39382880a660daad2e9e9dcb01e0edd5fd11aaf37b35ca323d5e0b2c8215c269) |

## Totals

`stats()` after the run: claims 7, readings 11, OFFICIAL 3, NOT_OFFICIAL 3, UNCLEAR 1.
