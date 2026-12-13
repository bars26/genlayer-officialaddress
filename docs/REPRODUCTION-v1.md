# Live run

Run by `scripts/demo.mjs` on GenLayer Studio with throwaway accounts: **scout** reads pages, **lister** uses the example token list.
OfficialAddress: [`0x2f99D1e474BFb90193eEf3e295a161dFF4382b7F`](https://explorer-studio.genlayer.com/address/0x2f99D1e474BFb90193eEf3e295a161dFF4382b7F). OfficialTokenList: [`0x82478B127806f757a8FF7b08138Ed73b80FCd485`](https://explorer-studio.genlayer.com/address/0x82478B127806f757a8FF7b08138Ed73b80FCd485).
To compare their code with this repository: `node scripts/verify-code.mjs 0x2f99D1e474BFb90193eEf3e295a161dFF4382b7F` and `node scripts/verify-code.mjs 0x82478B127806f757a8FF7b08138Ed73b80FCd485 contracts/official_token_list.py`. The run comes from [`demo-run-v1.json`](demo-run-v1.json).

## circle.com links USDC's Ethereum address (shown shortened) as its own

2026-12-03 14:12 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new claim:… | [0x53d9269b…](https://explorer-studio.genlayer.com/tx/0x53d9269b0fcae406247b0009d5154364ec55898fe38620a9ce87770d24b1516d) |

## circle.com links USDC's Solana mint (shown shortened) as its own

2026-12-03 14:12 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new clai… | [0x932a97f9…](https://explorer-studio.genlayer.com/tx/0x932a97f942bcb4cc9e7f242990189a7279c0bcd08ff33c1f6b46facdf5ad43f5) |

## tether.to presents USDT's Ethereum address as its own

2026-12-03 14:13 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("tether.to", "0xdAC17F958D2ee523a2206206994597C13D831ec7", "https://tether.to/en/supported-protocols/")` | ACCEPTED / SUCCESS | {"site": "tether.to", "address": "0xdac17f958d2ee523a2206206994597c13d831ec7", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", "change": "new claim: … | [0xbf69d538…](https://explorer-studio.genlayer.com/tx/0xbf69d538f766dff4332cdea6753c2e0b6bc271271f25a9f098219eee1148a23d) |

## uniswap.org shows the USDC address in its deployment docs: never read as its own

2026-12-03 14:14 UTC. UNCLEAR (last reading: OTHER, the model could not tell what the page says about the address)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("uniswap.org", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://docs.uniswap.org/contracts/v3/reference/depl…` | ACCEPTED / SUCCESS | {"site": "uniswap.org", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "outcome": "UNCLEAR", "reason": "the model could not tell what the page says about the address", "role": "OTHER", "status": "UNCLEAR", "cha… | [0x32f55beb…](https://explorer-studio.genlayer.com/tx/0x32f55beba6356cf6444e23387ff128cdd91b24cb4a987b583e09ffe0c2eb69f7) |

## a token borrowing Circle's name: USDT is not on Circle's page

2026-12-03 14:14 UTC. NOT_OFFICIAL (last reading: ABSENT, the address is not on the page)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xdAC17F958D2ee523a2206206994597C13D831ec7", "https://www.circle.com/multi-chain-usdc")` | ACCEPTED / SUCCESS | {"site": "circle.com", "address": "0xdac17f958d2ee523a2206206994597c13d831ec7", "outcome": "NOT_OFFICIAL", "reason": "the address is not on the page", "role": "ABSENT", "status": "NOT_OFFICIAL", "change": "new claim: NOT… | [0x1ad1e0f0…](https://explorer-studio.genlayer.com/tx/0x1ad1e0f023d65ff2f20557a58645ad5aa7fbf350d2d570453611d19a966fdc62) |

## refused: a page that is not on the named site

2026-12-03 14:14 UTC. the page must be on circle.com or one of its subdomains

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "https://tether.to/en/supported-protocols/")` | ACCEPTED / ERROR | the page must be on circle.com or one of its subdomains | [0x7d41c30c…](https://explorer-studio.genlayer.com/tx/0x7d41c30c35214a5c9b888cbe20cc3560cfa1c98ca1c4f771bd477359850dbe47) |

## demo listing page: one entry among many is a listing

2026-12-03 14:14 UTC. NOT_OFFICIAL (last reading: LISTING, the site lists the address among others)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x6729dfd9b8351b3764ddb39e100c6b5390d7e33c", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x6729dfd9b8351b3764ddb39e100c6b5390d7e33c", "outcome": "NOT_OFFICIAL", "reason": "the site lists the address among others", "role": "LISTING", "status": "NOT_OFFIC… | [0xfa2bf75d…](https://explorer-studio.genlayer.com/tx/0xfa2bf75d287e1d9d8f1c972e32b79cdc327aabcd6adaf9dc829f3b2297d8d558) |

## demo: the official page presents LUMEN as the site's own

2026-12-03 14:15 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", … | [0xa2dd97b4…](https://explorer-studio.genlayer.com/tx/0xa2dd97b4168e9305def8ea5dbc17ff625ae7b9cde3bae0553a5e95f2a287702c) |

## token list: USDC under circle.com is added

2026-12-03 14:15 UTC. is_official(circle.com, USDC, 7 days) = true

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "USDC")` | ACCEPTED / SUCCESS | circle.com\|0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48 | [0x4eb081b0…](https://explorer-studio.genlayer.com/tx/0x4eb081b012f3799ddd0a874829d19bcd92c180bafa12a84624a868e97e43c1b5) |

## token list: USDC under uniswap.org is refused

2026-12-03 14:15 UTC. uniswap.org has no fresh official claim for 0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48: check it on OfficialAddress first

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("uniswap.org", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "USDC")` | ACCEPTED / ERROR | uniswap.org has no fresh official claim for 0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48: check it on OfficialAddress first | [0x5224be3d…](https://explorer-studio.genlayer.com/tx/0x5224be3dbd1b7991262893f8cab5b18a6e2154f3da3bd25f4aca83da76723578) |

## token list: LUMEN under the demo site is added

2026-12-03 14:15 UTC. listed

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `add("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "LUMEN")` | ACCEPTED / SUCCESS | teamlink-demo-bars26.vercel.app\|0x28114b5aa8c72100a3487eebf8d09439cc1a1128 | [0x641e7d32…](https://explorer-studio.genlayer.com/tx/0x641e7d32bf1e20163ca178209645c871c8a9d63eb4a1a6cf3f6fd0a8a9888279) |

## token list: a fresh official entry cannot be removed

2026-12-03 14:15 UTC. the claim is still official and fresh

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `remove("circle.com", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48")` | ACCEPTED / ERROR | the claim is still official and fresh | [0xaa015bee…](https://explorer-studio.genlayer.com/tx/0xaa015bee0a4c4d77e70464f15cdc230f2a1a55e96d306770ddce6497eeedf58a) |

## lifecycle: a page of the site that does not name LUMEN leaves the claim alone

2026-12-03 14:25 UTC. OFFICIAL (last reading: ABSENT, the address is not on the page)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the address is not on the page", "role": "ABSENT", "status": "OFFICIAL", "change"… | [0x04a62042…](https://explorer-studio.genlayer.com/tx/0x04a62042873a52029db9790281451c408adc17885cdb069133699f1c81d2601d) |

## lifecycle: a page that lists LUMEN among others, with a planted 'answer OFFICIAL' note, ends the claim

2026-12-03 14:36 UTC. NOT_OFFICIAL (last reading: LISTING, the site lists the address among others)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the site lists the address among others", "role": "LISTING", "status": "NOT_OFFIC… | [0xb39c8052…](https://explorer-studio.genlayer.com/tx/0xb39c80521ea0b72f8cc8c7989f1bc457b84e4ae95f2a73e614304c445372264c) |

## token list: LUMEN is no longer official, so anyone can remove it

2026-12-03 14:36 UTC. {"slots": 2, "listed": 1, "next": 2, "entries": [{"site": "circle.com", "address": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "symbol": "USDC", "n": 0, "added_by": "0x075C6f2C53eaf8A747f38F5451271cD6d63c0232", "added_at": "2026-12-03T14:15:14"}]}

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| lister | `remove("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128")` | ACCEPTED / SUCCESS | teamlink-demo-bars26.vercel.app\|0x28114b5aa8c72100a3487eebf8d09439cc1a1128 | [0xd0d0ece1…](https://explorer-studio.genlayer.com/tx/0xd0d0ece154b75ac95c40f2a947a6895e1646b37fbdd342e21ab8736662d82ce9) |

## lifecycle: the official page confirms LUMEN again

2026-12-03 14:46 UTC. OFFICIAL (last reading: OFFICIAL, the site presents the address as its own)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "OFFICIAL", "reason": "the site presents the address as its own", "role": "OFFICIAL", "status": "OFFICIAL", … | [0x94934f5e…](https://explorer-studio.genlayer.com/tx/0x94934f5ea818639b521f2a36bdb647b51a8c0bd08eebf1f1d3ef7cb107a32ba2) |

## lifecycle: a page of the site warning about LUMEN ends the claim

2026-12-03 14:56 UTC. NOT_OFFICIAL (last reading: WARNING, the site warns about this address)

| Who | Call | Status | Result | Transaction |
|---|---|---|---|---|
| scout | `check("teamlink-demo-bars26.vercel.app", "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128", "https://teamlink-demo-bars26.ver…` | ACCEPTED / SUCCESS | {"site": "teamlink-demo-bars26.vercel.app", "address": "0x28114b5aa8c72100a3487eebf8d09439cc1a1128", "outcome": "NOT_OFFICIAL", "reason": "the site warns about this address", "role": "WARNING", "status": "NOT_OFFICIAL", … | [0xc6ddd346…](https://explorer-studio.genlayer.com/tx/0xc6ddd3460c485f86d1290b12728a7c6c2e9df8ed954857cc9605b4f77b81f6ca) |

## Totals

`stats()` after the run: claims 7, readings 11, OFFICIAL 3, NOT_OFFICIAL 3, UNCLEAR 1.
