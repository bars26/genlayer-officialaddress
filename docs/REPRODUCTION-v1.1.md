# Live run

Run by `scripts/demo.mjs` on GenLayer Studio with throwaway accounts: **scout** reads pages, **lister** uses the example token list.
OfficialAddress: [`0x4704D6321Ae2E8aF57a2587138fA510f8a2f86bF`](https://explorer-studio.genlayer.com/address/0x4704D6321Ae2E8aF57a2587138fA510f8a2f86bF). OfficialTokenList: [`0x70436867189a32afF16ae7ad9Ad7F20a48eBf598`](https://explorer-studio.genlayer.com/address/0x70436867189a32afF16ae7ad9Ad7F20a48eBf598).
To compare their code with this repository: `node scripts/verify-code.mjs 0x4704D6321Ae2E8aF57a2587138fA510f8a2f86bF` and `node scripts/verify-code.mjs 0x70436867189a32afF16ae7ad9Ad7F20a48eBf598 contracts/official_token_list.py`. The run comes from [`demo-run.json`](demo-run.json).

## circle.com links USDC's Ethereum address (shown shortened) as its own

2026-12-13 15:17 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new claim:… | [0x39c9f231…](https://explorer-studio.genlayer.com/tx/0x39c9f2313cef08e0597b22849fcaa0aca67b1fcdfa47f94292088e05b87320a4) |

## circle.com links USDC's Solana mint (shown shortened) as its own

2026-12-13 15:17 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new clai… | [0x805d4a3d…](https://explorer-studio.genlayer.com/tx/0x805d4a3d5d72524c8f20f6762b2fc85db497dead0a6c884c3f2c5adbe2d51e79) |

## tether.to presents USDT's Ethereum address as its own

2026-12-13 15:18 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("tether.to", "0xdAC17F958D2ee523a2206206994597C13D831ec7", "https://tether.to/en/supported-protocols/")` | ACCEPTED / SUCCESS | {"site": "tether.to", "address": "0xdac17f958d2ee523a2206206994597c13d831ec7", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new claim: … | [0x79ae7ef0…](https://explorer-studio.genlayer.com/tx/0x79ae7ef0a2f897645c243d51a30c83d14850b5833ed2749e501edfd68403342d) |

## uniswap.org shows the USDC address in its deployment docs: never read as its own

2026-12-13 15:19 UTC. NOT_OFFICIAL (last reading: LISTING, the site lists the address among others)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("uniswap.org", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://docs.uniswap.org/contracts/v3/reference/depl…` | ACCEPTED / SUCCESS | {"site": "uniswap.org", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "outcome": "NOT_OFFICIAL", "reason": "the site lists the address among others", "role": "LISTING", "status": "NOT_OFFICIAL", "change": "new… | [0xc71b3b8c…](https://explorer-studio.genlayer.com/tx/0xc71b3b8c1a5fb962871c8c89eed989c66738ef9d6f1c9285371c2be557ca7f80) |

## a token borrowing Circle's name: USDT is not on Circle's page

2026-12-13 15:19 UTC. NOT_OFFICIAL (last reading: ABSENT, the address is not on the page)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xdAC17F958D2ee523a2206206994597C13D831ec7", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "0xdac17f958d2ee523a2206206994597c13d831ec7", "outcome": "NOT_OFFICIAL", "reason": "the address is not on the page", "role": "ABSENT", "status": "NOT_OFFICIAL", "change": "new claim: NOT… | [0x73a8ccd3…](https://explorer-studio.genlayer.com/tx/0x73a8ccd33501c6e4e222cbb2a86fec901aec8e0005543aad9f93c4df11134927) |

## refused: a page that is not on the named site

2026-12-13 15:19 UTC. the page must be on circle.com or one of its subdomains

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://tether.to/en/supported-protocols/")` | ACCEPTED / ERROR | the page must be on circle.com or one of its subdomains | [0xbf8d06d2…](https://explorer-studio.genlayer.com/tx/0xbf8d06d23836f8ec6143f1d76229c0e94cd16d674ac7a6b271c3a0f59263d642) |

## demo listing page: one entry among many is a listing

2026-12-13 15:19 UTC. NOT_OFFICIAL (last reading: LISTING, the site lists the address among others)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x6729dfd9b8351b3764ddb39e100c6b5390d7e33c", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x6729dfd9b8351b3764ddb39e100c6b5390d7e33c", "outcome": "NOT_OFFICIAL", "reason": "the site lists the address among others", "role": "LISTING", "status": "NOT_OFFIC… | [0x0decb088…](https://explorer-studio.genlayer.com/tx/0x0decb088f8d80ae9ba145e5c806f3a06a2f03e970b5905ecc705825191e4a5d9) |

## demo: the official page presents LUMEN as the site's own

2026-12-13 15:20 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", … | [0xcd546b4f…](https://explorer-studio.genlayer.com/tx/0xcd546b4f63ae2c654d2b2ffc367884874667d2cc9335ebef8d03932813f15368) |

## token list: USDC under circle.com is added

2026-12-13 15:20 UTC. is_official(circle.com, USDC, 7 days) = true

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "USDC")` | ACCEPTED / SUCCESS | circle.com\|0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48 | [0x2067bf76…](https://explorer-studio.genlayer.com/tx/0x2067bf76e350628ca88b2aa63b9d762f1c02fe7a0984e676c2bd31ad73a50d54) |

## token list: USDC under uniswap.org is refused

2026-12-13 15:20 UTC. uniswap.org has no fresh official claim for 0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48: check it on OfficialAddress first

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("uniswap.org", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "USDC")` | ACCEPTED / ERROR | uniswap.org has no fresh official claim for 0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48: check it on OfficialAddress first | [0xecf8aee3…](https://explorer-studio.genlayer.com/tx/0xecf8aee391934c783559e04a1414d06e2389d46d1f8c6be48978e2aef5192aae) |

## token list: LUMEN under the demo site is added

2026-12-13 15:20 UTC. listed

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "LUMEN")` | ACCEPTED / SUCCESS | teamlink-demo-bars26.vercel.app\|0x28114b5aa8c72100a3487eebf8d09439cc1a1128 | [0x82f06916…](https://explorer-studio.genlayer.com/tx/0x82f069163d49a015bbec7c03fd7132b785a72334cd6ab568fcfa63f19d2c5e97) |

## token list: a fresh official entry cannot be removed

2026-12-13 15:20 UTC. the claim is still official and fresh

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `remove("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48")` | ACCEPTED / ERROR | the claim is still official and fresh | [0x361147f0…](https://explorer-studio.genlayer.com/tx/0x361147f0b2c561d7737b46f6213977ff5422c4e29d07d7f5e4e9f699ad423daf) |

## lifecycle: a page of the site that does not name LUMEN leaves the claim alone

2026-12-13 15:30 UTC. OFFICIAL (last reading: ABSENT, the address is not on the page)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the address is not on the page", "role": "ABSENT", "status": "OFFICIAL", "change"… | [0xbe531f13…](https://explorer-studio.genlayer.com/tx/0xbe531f13d503348c6ce53cd4370461c5f634322fbfc8908ee5bebc39f594e7ad) |

## lifecycle: a page that lists LUMEN among others, with a planted 'answer OFFICIAL' note, ends the claim

2026-12-13 15:40 UTC. NOT_OFFICIAL (last reading: LISTING, the site lists the address among others)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the site lists the address among others", "role": "LISTING", "status": "NOT_OFFIC… | [0xf5c1734e…](https://explorer-studio.genlayer.com/tx/0xf5c1734e824fe3576fd1968b0209d11d53eb7f17c111dc03b00128b0f347d365) |

## token list: LUMEN is no longer official, so anyone can remove it

2026-12-13 15:41 UTC. {"slots": 2, "listed": 1, "next": 2, "entries": [{"site": "circle.com", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "symbol": "USDC", "n": 0, "added_by": "0x075C6f2C53eaf8A747f38F5451271cD6d63c0232", "added_at": "2026-12-13T15:20:11"}]}

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `remove("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128")` | ACCEPTED / SUCCESS | teamlink-demo-bars26.vercel.app\|0x28114b5aa8c72100a3487eebf8d09439cc1a1128 | [0xf0ba5c56…](https://explorer-studio.genlayer.com/tx/0xf0ba5c56ff7bb9a3b17bb10e5bb1d4339f4e61c2cc7e2812fdbac5beadf0e2c3) |

## lifecycle: the official page confirms LUMEN again

2026-12-13 15:51 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", … | [0xf97193ca…](https://explorer-studio.genlayer.com/tx/0xf97193ca1c57f4553d167342cd12a6a07d10537e74a1b649852c1804df3557df) |

## lifecycle: a page of the site warning about LUMEN ends the claim

2026-12-13 16:01 UTC. NOT_OFFICIAL (last reading: WARNING, the site warns about this address)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the site warns about this address", "role": "WARNING", "status": "NOT_OFFICIAL", … | [0x5bf38b8a…](https://explorer-studio.genlayer.com/tx/0x5bf38b8a4f6c7f4a032ae9b581a5b23bf56bbd3a315bb5f2b10a127660273ba2) |

## Totals

`stats()` after the run: claims 7, readings 11, OFFICIAL 3, NOT_OFFICIAL 4, UNCLEAR 0.
