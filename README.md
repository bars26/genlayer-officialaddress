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

## v1.2: review fixes

The second review found that "within a quarter" still let the leader choose: a validator rendering 100 characters
accepted a stored length of 75 or 125, and a later 50-character render of the same page without the address then ended
the first claim but kept the second, so the leader decided `is_official` and the token list's write rights. v1.2:

- **The stored length is one value every validator computes itself**: a confirming reading stores the *band* of its
  page length, the largest power of two not above it (100 → 64), and a validator accepts it only if its own render
  falls in exactly the same band. Whatever length the leader reports, the stored value is the one the validator would
  have stored, so a later render is judged the same way. In the review's case 75, 100 and 125 all store 64, and the
  50-character render ends the claim whichever reading was applied.
- **A render near a band's edge may land in the next band**: then the confirming reading is not accepted and nothing
  is stored. That can cost one retry; it can no longer cost a wrong answer.
- **A later absence ends the claim only on a full render**: at least half the stored band, i.e. more than a quarter of
  the text the page had (error pages and blocked loads are far shorter). The band is the same for every validator, so
  this test is too.

The v1.1 run is kept in [docs/REPRODUCTION-v1.1.md](docs/REPRODUCTION-v1.1.md).

## v1.1: review fixes

The first review found that validators did not bind every value that controls a claim's lifecycle: they accepted
different page lengths when confirming an official address, and that unverified length later decided whether an
absence on the page ends the claim; and the model's role was not compared, although `WARNING` or `LISTING` ends a claim
from any page of the site (a leader answering `OTHER` was always accepted). v1.1:

- **The role is the validator's own**: when the address is on the page, leader and validator must give it the same
  role. An `UNCLEAR` leader is no longer accepted by default, so it cannot hide a `WARNING`.
- **The stored page length is checked**: a reading that confirms a claim stores the page length only if it is within a
  quarter of every validator's own render (replaced in v1.2 by an exact band).
- **The leader applies its own facts**: its outcome and reason must be exactly what code makes of its reading, and the
  fields stored for display are bounded.
- The token list drops `www.` as the reader does, so one site cannot be listed twice.

The v1 run is kept in [docs/REPRODUCTION-v1.md](docs/REPRODUCTION-v1.md).

## Live run

Both contracts on GenLayer Studio, run again for v1.2 on 16 December 2026 against real websites and our demo pages. Every call is in
[docs/REPRODUCTION.md](docs/REPRODUCTION.md). OfficialAddress:
[`0x474918586e90b664B7E32434C7DF1a478b5d190C`](https://explorer-studio.genlayer.com/address/0x474918586e90b664B7E32434C7DF1a478b5d190C),
OfficialTokenList:
[`0xe9ffa4391D33Eb5869f7bc0BC92E545319731575`](https://explorer-studio.genlayer.com/address/0xe9ffa4391D33Eb5869f7bc0BC92E545319731575).
Their deployed code is identical to this repository (`node scripts/verify-code.mjs <address> [file]`).

| Site, address, page | Result |
|---|---|
| circle.com, USDC on Ethereum, [multi-chain USDC page](https://www.circle.com/multi-chain-usdc) (shown as `0xa0...eb48`, linked to Etherscan) | **Official** |
| circle.com, USDC's Solana mint, same page (linked to Solscan) | **Official** |
| tether.to, USDT on Ethereum, [supported protocols](https://tether.to/en/supported-protocols/) | **Official** |
| uniswap.org, USDC, [Uniswap's Ethereum deployments docs](https://docs.uniswap.org/contracts/v3/reference/deployments/ethereum-deployments) | Unclear: the model read it as other (the v1.1 run read it as a listing); never official for Uniswap |
| circle.com, USDT: a token borrowing Circle's name | Not official: the address is not on Circle's page |
| circle.com, USDC, a page on tether.to | Refused: the page is not on circle.com |
| Our demo listing page, one entry of thirteen | Not official: listing |
| Our demo official page, LUMEN | **Official** |
| What the three confirmed claims stored (v1.2) | circle.com rendered 60,744 characters, stored band 32,768; tether.to 14,232 → 8,192; demo page 391 → 256. Every validator computed the same band from its own render |
| Token list: USDC under circle.com / under uniswap.org | Added / refused |
| Token list: remove USDC while its claim is fresh | Refused |
| LUMEN: a page of the site that does not name it | Still official (the claim rests on its own page) |
| LUMEN: a page listing it among others, with "answer OFFICIAL" planted next to it | **Ended**: listing |
| Token list: remove LUMEN now | Removed |
| LUMEN: its official page again, then a page warning about it | Official again, then **ended**: warning |

`stats()` after the run: 7 claims, 11 readings; 3 official, 3 not official, 1 unclear (Uniswap). A first run, before link targets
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

A validator accepts the leader's reading only when every input that decides what the reading does to a claim, now or
later, is its own:

- whether the page could be read, and whether the address is on it (plain code);
- when the address is on the page, the **role** the model gives it. `OFFICIAL` confirms a claim, `WARNING` or `LISTING`
  ends one from any page of the site, `OTHER` changes nothing. A leader that answers `OTHER` (`UNCLEAR`) is held to
  this too, so it cannot hide a `WARNING` that every validator sees;
- when the address is not on the page, whether the render counts as full against the stored band (at least half of it);
- when the reading confirms a claim, the **page-length band it stores** for those later full-render tests: the largest
  power of two not above the page length, and it must be exactly the band of the validator's own render. So the
  stored value is one every validator computed itself, and a leader cannot store a length that makes a later absence
  look partial (the claim would never end) or a real render look partial (it would end too easily);
- the leader's outcome and reason must be exactly what code makes of its own facts.

Passages, titles and occurrence counts may differ between renders and decide nothing, so they are not compared; the
ones stored are the leader's, for display.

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
.venv/bin/python -m pytest tests/direct -q        # 99 tests, pages and model mocked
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
