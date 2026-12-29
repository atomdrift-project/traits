#!/usr/bin/env bash
assert_pass() {
  python3 - "$1" << 'PY'
import sys
from html.parser import HTMLParser

breakout = (
    '</textarea><img src=x onerror="'
    "document.documentElement.setAttribute('data-xss','img')"
    '">'
)
amp = "cafe & tea"
raw_script = "<script>document.documentElement.setAttribute('data-xsss','script')</script>"
raw_svg = "<svg onload=\"document.documentElement.setAttribute('data-xssv','svg')\"></svg>"
ALLOWED_HTML = {"lang", "dir"}

class Collector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.live = []
        self.html_attrs = {}
        self.scripts = 0
        self.stack = []
        self.li = []
        self.raw = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in ("img", "svg"):
            self.live.append(tag)
        if tag == "script":
            self.scripts += 1
        if tag == "html":
            self.html_attrs = attrs
        self.stack.append(tag)
    def handle_endtag(self, tag):
        if self.stack and self.stack[-1] == tag:
            self.stack.pop()
    def handle_data(self, data):
        if "textarea" in self.stack:
            return
        if "li" in self.stack:
            self.li.append(data)
        if "pre" in self.stack:
            self.raw.append(data)

parser = Collector()
parser.feed(open(sys.argv[1], encoding="utf-8").read())
unexpected = sorted(k for k in parser.html_attrs if k not in ALLOWED_HTML)
if parser.live or unexpected or parser.scripts > 1:
    sys.exit(
        "live markup after render: tags=%r unexpected_html_attrs=%r scripts=%d"
        % (parser.live, unexpected, parser.scripts)
    )
lane = "".join(parser.li)
raw = "".join(parser.raw)
if breakout not in lane:
    sys.exit("lane list does not show the </textarea title as text")
if amp not in lane or "cafe &amp; tea" in lane:
    sys.exit("ampersand title was dropped or double-escaped")
if breakout not in raw or raw_script not in raw or raw_svg not in raw:
    sys.exit("raw dump does not show the planted snapshot as text")
PY
}
