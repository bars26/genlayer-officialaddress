"""Shared helpers for the direct-mode tests: pages are mocked, and the model answers what each test says."""

import json
import re
import sys

READER_PATH = "contracts/official_address.py"
LIST_PATH = "contracts/official_token_list.py"
NOW = "2026-12-03T12:00:00Z"
SITE = "lumen.example.org"
PAGE = "https://lumen.example.org/token"
OTHER_PAGE = "https://docs.lumen.example.org/faq"
EVM = "0x1a29Bc6838Ed205ed29546afd9318c3FA5A66868"
EVM_KEY = EVM.lower()
SOL = "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"


def page(body, title="Lumen Garden"):
    filler = "<p>We meet every week to plant, water and map new gardens across the city.</p>" * 6
    return f"<html><head><title>{title}</title><script>var t='{EVM}';</script></head><body><h1>Lumen</h1>{body}{filler}</body></html>"


OFFICIAL_PAGE = page(f"<p>The only official LUMEN contract is <code>{EVM}</code>. Anything else using our name is not ours.</p>")
NO_ADDRESS = page("<p>Nothing about contracts here.</p>")
SHORT = "<html><body><p>Loading…</p></body></html>"


def at(vm, ts):
    vm.warp(ts)
    raw = getattr(sys.modules.get("genlayer.gl"), "message_raw", None)
    if isinstance(raw, dict):
        raw["datetime"] = ts


def serve(vm, html=OFFICIAL_PAGE, answer="OFFICIAL", pages=(PAGE, OTHER_PAGE), status=200):
    vm.clear_mocks()
    if html is not None:
        for p in pages:
            vm.mock_web("^" + re.escape(p) + "$", {"method": "GET", "response": {"status": status, "headers": {}, "body": html.encode()}})
    vm.mock_llm(r"(?s).*", answer)


class Reader:
    """A deployed OfficialAddress. check() mocks the page first and returns the parsed result."""

    def __init__(self, vm, deploy, who):
        self.vm, self.who = vm, who
        at(vm, NOW)
        vm.sender = who
        self.c = deploy(READER_PATH)

    def check(self, site=SITE, address=EVM, url=PAGE, **serve_args):
        serve(self.vm, **serve_args)
        self.vm.sender = self.who
        return json.loads(self.c.check(site, address, url))

    def claim(self, site=SITE, address=EVM):
        return json.loads(self.c.get_claim(site, address))

    def readings(self, site=SITE, address=EVM, start=0, limit=25):
        return json.loads(self.c.list_readings(site, address, start, limit))

    def stats(self):
        return json.loads(self.c.stats())
