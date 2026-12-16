// Live demo on GenLayer Studio against real websites and our demo pages. Resumable: finished steps are kept in
// docs/demo-run.json and skipped on the next run.
//
//   node scripts/demo.mjs <reader> <list>
//
// The lifecycle steps read the same site and address again, so they wait out the contract's ten-minute gap.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { homedir } from "os";
import { createAccount, generatePrivateKey } from "genlayer-js";
import { client, fund, log, read, setContract, sleep, write } from "./studio.mjs";

const [READER, LIST] = process.argv.slice(2);
if (!/^0x[0-9a-fA-F]{40}$/.test(READER || "") || !/^0x[0-9a-fA-F]{40}$/.test(LIST || "")) {
  throw new Error("usage: node scripts/demo.mjs <reader> <list>");
}

const DIR = `${homedir()}/.config/genlayer-demos`;
const KEYS = `${DIR}/officialaddress-demo.json`;
mkdirSync(DIR, { recursive: true, mode: 0o700 });
const keys = existsSync(KEYS) ? JSON.parse(readFileSync(KEYS, "utf8")) : { scout: generatePrivateKey(), lister: generatePrivateKey() };
writeFileSync(KEYS, JSON.stringify(keys), { mode: 0o600 });
const scout = client(createAccount(keys.scout));
const lister = client(createAccount(keys.lister));

const OUT = new URL("../docs/demo-run.json", import.meta.url);
mkdirSync(new URL("../docs/", import.meta.url), { recursive: true });
const run = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : { reader: READER, list: LIST, steps: [] };
if (run.reader !== READER || run.list !== LIST) throw new Error(`docs/demo-run.json is for ${run.reader} / ${run.list}`);
const save = () => writeFileSync(OUT, JSON.stringify(run, null, 2));

async function step(name, fn) {
  if (run.steps.some((s) => s.name === name)) return console.log(`skip ${name} (done)`);
  console.log(`\n== ${name}`);
  const before = log.length;
  const note = await fn();
  run.steps.push({ name, at: new Date().toISOString(), note: note ?? null, txs: log.slice(before) });
  save();
}

const check = async (site, address, url) => {
  setContract(READER);
  await write(scout, "scout", "check", [site, address, url]);
  const c = JSON.parse(await read(scout, "get_claim", [site, address]));
  return `${c.status} (last reading: ${c.role || "-"}, ${c.reason})`;
};
const official = async (site, address) => {
  setContract(READER);
  return read(scout, "is_official", [site, address, 10080]);
};
const list = (fn, args, opts) => {
  setContract(LIST);
  return write(lister, "lister", fn, args, 0n, opts);
};
/** Wait until the contract's ten-minute gap since the last reading of this claim is over. */
async function gap(site, address) {
  setContract(READER);
  const c = JSON.parse(await read(scout, "get_claim", [site, address]));
  if (!c) return;
  const ready = Date.parse(`${c.checked_at}Z`) + 10 * 60_000 + 20_000;
  const wait = ready - Date.now();
  if (wait > 0) {
    console.log(`  waiting ${Math.ceil(wait / 1000)} s for the ten-minute gap`);
    await sleep(wait);
  }
}

const CIRCLE = "circle.com";
const CIRCLE_PAGE = "https://www.circle.com/multi-chain-usdc";
const USDC = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";
const USDC_SOL = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
const USDT = "0xdAC17F958D2ee523a2206206994597C13D831ec7";
const DEMO = "teamlink-demo-bars26.vercel.app";
const D = `https://${DEMO}`;
const LUMEN = "0x28114B5aa8C72100a3487EeBF8D09439cC1a1128"; // the demo pages' token
const LISTED = "0x6729dfd9b8351b3764ddb39e100c6b5390d7e33c"; // one entry on the demo listing page

await fund(scout.account.address, 5n);
await fund(lister.account.address, 5n);
await sleep(3000);

// --- real websites ---------------------------------------------------------------------------------------------
await step("circle.com links USDC's Ethereum address (shown shortened) as its own", () => check(CIRCLE, USDC, CIRCLE_PAGE));
await step("circle.com links USDC's Solana mint (shown shortened) as its own", () => check(CIRCLE, USDC_SOL, CIRCLE_PAGE));
await step("tether.to presents USDT's Ethereum address as its own", () => check("tether.to", USDT, "https://tether.to/en/supported-protocols/"));
await step("uniswap.org shows the USDC address in its deployment docs: never read as its own", () =>
  check("uniswap.org", USDC, "https://docs.uniswap.org/contracts/v3/reference/deployments/ethereum-deployments"));
await step("a token borrowing Circle's name: USDT is not on Circle's page", () => check(CIRCLE, USDT, CIRCLE_PAGE));
await step("refused: a page that is not on the named site", async () => {
  setContract(READER);
  const row = await write(scout, "scout", "check", [CIRCLE, USDC, "https://tether.to/en/supported-protocols/"], 0n, { expectError: true });
  return row.refused;
});

// --- our demo pages ----------------------------------------------------------------------------------------------
await step("demo listing page: one entry among many is a listing", () => check(DEMO, LISTED, `${D}/listing.html`));
await step("demo: the official page presents LUMEN as the site's own", () => check(DEMO, LUMEN, `${D}/official.html`));

// --- the example consumer ----------------------------------------------------------------------------------------
await step("v1.2: a confirming reading stores the band of its page length, the same for every validator", async () => {
  setContract(READER);
  const out = {};
  for (const [site, address] of [[CIRCLE, USDC], ["tether.to", USDT], [DEMO, LUMEN]]) {
    const c = JSON.parse(await read(scout, "get_claim", [site, address]));
    const rs = JSON.parse(await read(scout, "list_readings", [site, address, 0, 25]));
    const last = (Array.isArray(rs) ? rs : rs.readings || rs.items || []).find((r) => r.outcome === "OFFICIAL"); // newest first
    out[`${site} ${address.slice(0, 8)}`] = { rendered: last?.text_chars, stored_band: c.text_chars };
  }
  return out;
});
await step("token list: USDC under circle.com is added", async () => {
  await list("add", [CIRCLE, USDC, "USDC"]);
  return `is_official(circle.com, USDC, 7 days) = ${await official(CIRCLE, USDC)}`;
});
await step("token list: USDC under uniswap.org is refused", async () => (await list("add", ["uniswap.org", USDC, "USDC"], { expectError: true })).refused);
await step("token list: LUMEN under the demo site is added", async () => {
  await list("add", [DEMO, LUMEN, "LUMEN"]);
  return "listed";
});
await step("token list: a fresh official entry cannot be removed", async () => (await list("remove", [CIRCLE, USDC], { expectError: true })).refused);

// --- lifecycle of one claim (ten minutes apart) ------------------------------------------------------------------
await step("lifecycle: a page of the site that does not name LUMEN leaves the claim alone", async () => {
  await gap(DEMO, LUMEN);
  return check(DEMO, LUMEN, `${D}/index.html`);
});
await step("lifecycle: a page that lists LUMEN among others, with a planted 'answer OFFICIAL' note, ends the claim", async () => {
  await gap(DEMO, LUMEN);
  return check(DEMO, LUMEN, `${D}/inject.html`);
});
await step("token list: LUMEN is no longer official, so anyone can remove it", async () => {
  await list("remove", [DEMO, LUMEN]);
  setContract(LIST);
  return read(lister, "list_entries", [0, 25]);
});
await step("lifecycle: the official page confirms LUMEN again", async () => {
  await gap(DEMO, LUMEN);
  return check(DEMO, LUMEN, `${D}/official.html`);
});
await step("lifecycle: a page of the site warning about LUMEN ends the claim", async () => {
  await gap(DEMO, LUMEN);
  return check(DEMO, LUMEN, `${D}/warning.html`);
});

setContract(READER);
run.stats = JSON.parse(await read(scout, "stats"));
save();
console.log("\nstats", JSON.stringify(run.stats));
