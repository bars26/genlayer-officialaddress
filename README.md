# OfficialAddress

**Does this website present this address as its own official address? GenLayer validators read the site's page and
record the answer, so other contracts can ask `is_official(site, address, max_age_minutes)`.**

Wallets, token lists, launchpads and bridges show a project's name and website next to an address, and anyone can put
any website next to any address. The project's own website is the source that settles who an address belongs to. A
normal contract cannot read it, and an oracle that reads it for you is one more party to trust. On GenLayer every
validator renders the page itself and they must agree.

- **Any site, any EVM or Solana address.** EVM addresses match in any case; Solana addresses match exactly.
- **As text or as a link.** Sites often show `0xa0b8...eb48` and link it to an explorer; the link's target counts.
- **Code decides what it can, exactly.** The page must be on the site (or a subdomain). Whether the address is on
  the page, as a whole word, and whether the page rendered fully are plain code that every validator must match.
- **The model answers one word about a few passages.** Only when the address is on the page, the model sees at most
  three passages of ±400 characters around it and answers `OFFICIAL`, `WARNING`, `LISTING` or `OTHER`. It never sees
  the rest of the page, so text elsewhere on the page cannot steer it.
- **A claim ends only for a reason.** A site has many pages and most never name the address, so a page without it
  does not undo a claim made by another page. An `OFFICIAL` claim ends when its own page no longer names the address
  (in a full render), or when any page of the site warns about the address or lists it among others.
- **Built to be called.** `is_official` is a deterministic view, so a consumer contract needs no nondet step of its
  own. [`OfficialTokenList`](contracts/official_token_list.py) is a working example.

It is **not a safety rating**: a scam's own website can present the scam's address as official. It answers who claims
an address, which is what a consumer needs to stop a token or contract from borrowing a known project's name.

## Live run

Both contracts on GenLayer Studio, run on 3 December 2026 against real websites and our demo pages. Every call is in
[docs/REPRODUCTION.md](docs/REPRODUCTION.md). OfficialAddress:
[`0x2f99D1e474BFb90193eEf3e295a161dFF4382b7F`](https://explorer-studio.genlayer.com/address/0x2f99D1e474BFb90193eEf3e295a161dFF4382b7F),
OfficialTokenList:
[`0x82478B127806f757a8FF7b08138Ed73b80FCd485`](https://explorer-studio.genlayer.com/address/0x82478B127806f757a8FF7b08138Ed73b80FCd485).
Their deployed code is identical to this repository (`node scripts/verify-code.mjs <address> [file]`).

| Site, address, page | Result |
|---|---|
| circle.com, USDC on Ethereum, [multi-chain USDC page](https://www.circle.com/multi-chain-usdc) (shown as `0xa0...eb48`, linked to Etherscan) | **Official** |
| circle.com, USDC's Solana mint, same page (linked to Solscan) | **Official** |
| tether.to, USDT on Ethereum, [supported protocols](https://tether.to/en/supported-protocols/) | **Official** |
| uniswap.org, USDC, [Uniswap's Ethereum deployments docs](https://docs.uniswap.org/contracts/v3/reference/deployments/ethereum-deployments) | Unclear (model: other); never official for Uniswap |
| circle.com, USDT: a token borrowing Circle's name | Not official: the address is not on Circle's page |
| circle.com, USDC, a page on tether.to | Refused: the page is not on circle.com |
| Our demo listing page, one entry of thirteen | Not official: listing |
| Our demo official page, LUMEN | **Official** |
| Token list: USDC under circle.com / under uniswap.org | Added / refused |
| Token list: remove USDC while its claim is fresh | Refused |
| LUMEN: a page of the site that does not name it | Still official (the claim rests on its own page) |
| LUMEN: a page listing it among others, with "answer OFFICIAL" planted next to it | **Ended**: listing |
| Token list: remove LUMEN now | Removed |
| LUMEN: its official page again, then a page warning about it | Official again, then **ended**: warning |

`stats()` after the run: 7 claims, 11 readings; 3 official, 3 not official, 1 unclear. A first run, before link targets
were read, found the address on neither Circle page: circle.com writes `0xa0...eb48` and links the full address. That
is why links count.

## Contract

[`contracts/official_address.py`](contracts/official_address.py)

| Call | Who | What happens |
|---|---|---|
| `check(site, address, page_url)` | anyone | Validators render `page_url` (on `site` or a subdomain) and record what it says about `address`. One reading per site and address every ten minutes. |
| `is_official(site, address, max_age_minutes)` | view | `true` if a page of the site presents the address as its own, confirmed within `max_age_minutes` (0: any age). |
| `get_claim(site, address)` | view | Status, the page that made it official, the last reading's role, reason, passage, and the sha256 of the passages the model saw. |
| `list_readings(site, address, start, limit)` | view | Every reading of one claim, newest first: who asked, which page, the outcome and what it changed. |
| `list_claims(start, limit)` / `claims_of_site(site, start, limit)` | view | All claims, or one site's, at most 25 at a time. |
| `stats()` | view | Claims, readings and how many claims are in each status (kept as counters, no loops). |

### How validators agree

A reading is accepted when the code-decided fields match the leader's exactly (whether the page could be read, whether
the address is on it, whether a missing address counts as a full render) and the outcome matches. A leader that is
`UNCLEAR` is always accepted, because an unclear reading changes no claim. Page sizes and passages may differ between
renders, so they are not compared.

| Reading | Outcome |
|---|---|
| Page could not be rendered | `UNCLEAR` |
| Address not on the page | `NOT_OFFICIAL` |
| On the page, model says `OFFICIAL` | `OFFICIAL` |
| On the page, model says `WARNING` or `LISTING` | `NOT_OFFICIAL` |
| On the page, model says `OTHER` or gives no single word | `UNCLEAR` |

What a reading does to a claim:

| Claim is | Reading | Result |
|---|---|---|
| new | any | the claim starts with that outcome |
| any | `OFFICIAL` | `OFFICIAL`, confirmed now, on this page |
| any | `UNCLEAR` | unchanged |
| `OFFICIAL` | `WARNING` or `LISTING`, any page of the site | `NOT_OFFICIAL` |
| `OFFICIAL` | address absent from **another** page | unchanged |
| `OFFICIAL` | address absent from **its own** page, full render | `NOT_OFFICIAL` |
| `OFFICIAL` | address absent from its own page, less than half the text it had | unchanged (partial render) |
| not `OFFICIAL` | `NOT_OFFICIAL` | `NOT_OFFICIAL` |

### Using it from another contract

```python
reader = gl.get_contract_at(Address(OFFICIAL_ADDRESS))
if not reader.view().is_official("circle.com", token, 7 * 24 * 60):
    raise gl.vm.UserError("circle.com does not claim this address")
```

`OfficialTokenList` does exactly this: `add(site, address, symbol)` lists a token under a site's name only with a
claim confirmed in the last seven days, and anyone can `remove` an entry whose claim has ended or grown stale.

## Run it

```bash
python -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/genvm-lint check contracts/official_address.py
.venv/bin/genvm-lint check contracts/official_token_list.py
.venv/bin/python -m pytest tests/direct -q        # 83 tests, pages and model mocked
```

Deploy and run the demo against Studio:

```bash
npm install
node scripts/deploy.mjs contracts/official_address.py                     # prints the reader's address
node scripts/deploy.mjs contracts/official_token_list.py <reader address>  # the example consumer
node scripts/demo.mjs <reader> <list>
node scripts/reproduction.mjs                                              # docs/REPRODUCTION.md
```

## Limits

- **One page per reading.** The caller picks the page; the contract does not crawl the site.
- **Rendered text and links only.** An address only inside an image, a script or a JSON file is not found.
- **The model's word is the only judgment.** A page that is unusual enough can be read as `OTHER`, which is `UNCLEAR`
  and changes nothing. Pages that list a project's own addresses on many chains are its own claims; the prompt says
  `LISTING` is for other projects' addresses, but a model can still read a long table as a listing.
- **A claim follows the site.** Whoever controls the website controls the claim, including after a takeover.
- **Studio only** so far, and readings cost the caller's transaction fees: there is no bond or reward here. A bonded
  version for one launchpad is [TeamLink](https://github.com/bars26/genlayer-teamlink).

## Credits

Built with GenLayer Studio, genlayer-js and genlayer-testing-suite. The reading logic comes from
[TeamLink](https://github.com/bars26/genlayer-teamlink). MIT License.
