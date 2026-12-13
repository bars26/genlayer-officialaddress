# { "Depends": "py-genlayer:1jb45aa8ynh2a9c9xn3b7qqh8sm5q93hwfp7jqmwsfhh8jpz09h6" }
"""OfficialTokenList: an example consumer of OfficialAddress.

A token list that shows a project's website next to an address only if OfficialAddress says that website presents the
address as its own, confirmed within the last seven days. Anyone can add an entry; anyone can remove an entry whose
claim is no longer official or has grown older than that. The list never reads a web page itself: it trusts one
deterministic view of the reader contract, so adding and removing are ordinary transactions with no nondet step."""

import json
import re

from genlayer import *

_Err = gl.vm.UserError
MAX_AGE_MINUTES = 7 * 24 * 60
_LIST_MAX = 25


class OfficialTokenList(gl.Contract):
    reader: Address  # the OfficialAddress contract
    entries: TreeMap[str, str]  # "site|address" -> JSON entry
    order: TreeMap[str, str]  # "n" -> "site|address" (removed entries leave a gap marked "")
    count: u256
    listed: u256

    def __init__(self, reader: str):
        self.reader = Address(reader)
        self.count, self.listed = u256(0), u256(0)

    def _official(self, site: str, address: str) -> bool:
        """The one place this contract asks the reader. A deterministic view call: every validator gets the same answer
        from the same reader state."""
        return bool(gl.get_contract_at(self.reader).view().is_official(site, address, MAX_AGE_MINUTES))

    def _key(self, site, address) -> str:
        s, a = str(site or "").strip().lower().removeprefix("www.").rstrip("."), str(address or "").strip()
        if not re.match(r"^[a-z0-9.-]{3,120}$", s):
            raise _Err("site must be a domain name such as example.org (www. is dropped, as the reader does)")
        if re.match(r"^0x[0-9a-fA-F]{40}$", a):
            a = a.lower()
        elif not re.match(r"^[1-9A-HJ-NP-Za-km-z]{32,44}$", a):
            raise _Err("address must be an EVM or Solana address")
        return f"{s}|{a}"

    @gl.public.write
    def add(self, site: str, address: str, symbol: str) -> str:
        """List `address` under `site` with a short symbol. Refused unless the reader holds a fresh OFFICIAL claim."""
        k = self._key(site, address)
        sym = str(symbol or "").strip()
        if not re.match(r"^[A-Za-z0-9.$_-]{1,12}$", sym):
            raise _Err("symbol must be 1 to 12 letters, digits or . $ _ -")
        if k in self.entries:
            raise _Err("already listed")
        s, a = k.split("|")
        if not self._official(s, a):
            raise _Err(f"{s} has no fresh official claim for {a}: check it on OfficialAddress first")
        self.entries[k] = json.dumps({"site": s, "address": a, "symbol": sym, "n": int(self.count),
                                      "added_by": gl.message.sender_address.as_hex, "added_at": gl.message_raw["datetime"][:19]})
        self.order[str(int(self.count))] = k
        self.count, self.listed = u256(int(self.count) + 1), u256(int(self.listed) + 1)
        return k

    @gl.public.write
    def remove(self, site: str, address: str) -> str:
        """Anyone: drop an entry whose claim is no longer official, or no longer fresh."""
        k = self._key(site, address)
        if k not in self.entries:
            raise _Err("not listed")
        s, a = k.split("|")
        if self._official(s, a):
            raise _Err("the claim is still official and fresh")
        n = json.loads(self.entries[k])["n"]
        del self.entries[k]
        self.order[str(n)] = ""
        self.listed = u256(int(self.listed) - 1)
        return k

    @gl.public.view
    def get_entry(self, site: str, address: str) -> str:
        try:
            k = self._key(site, address)
        except Exception:
            return json.dumps(None)
        return self.entries.get(k, "null")

    @gl.public.view
    def list_entries(self, start: int, limit: int) -> str:
        """Entries in the order they were added (removed ones skipped), scanning at most 25 slots."""
        total = int(self.count)
        a = max(0, int(start))
        b = min(total, a + max(0, min(int(limit), _LIST_MAX)))
        out = [json.loads(self.entries[self.order[str(i)]]) for i in range(a, b) if self.order[str(i)]]
        return json.dumps({"slots": total, "listed": int(self.listed), "next": b, "entries": out})

    @gl.public.view
    def get_reader(self) -> str:
        return self.reader.as_hex
