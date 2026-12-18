# Builds dist/home-walltablet-card.js from src/card.src.js (made by tools/convert.py) and src/demo.js.
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
version = (root / "VERSION").read_text().strip()
hdr = (
    "/*! Home Wall Tablet card v%s\n"
    " * https://github.com/sirkserac/home-walltablet-card\n"
    " * Created by KC\u2022NOVA. MIT License.\n"
    " * This card makes no network requests of its own: it only talks to Home Assistant. */\n"
    "(function () {\n"
    "  if (customElements.get(\"home-walltablet-card\")) return;\n"
    "  var VERSION = \"%s\";\n" % (version, version)
)
body = (root / "src" / "card.src.js").read_text() + "\n" + (root / "src" / "demo.js").read_text()
tail = (
    "\n  customElements.define(\"home-walltablet-card\", HomeWallTabletCard);\n"
    "  window.customCards = window.customCards || [];\n"
    "  window.customCards.push({ type: \"home-walltablet-card\", name: \"Home Wall Tablet\", description: \"A full-screen wall tablet dashboard for your home. Created by KC\u2022NOVA.\", preview: true });\n"
    "  console.info(\"%c HOME-WALLTABLET-CARD %c v\" + VERSION + \" %c created by KC\u2022NOVA\", \"background:#6d9e00;color:#181818;font-weight:700\", \"background:#202020;color:#ededed\", \"color:inherit\");\n"
    "})();\n"
)
out = hdr + body + tail
(root / "dist").mkdir(exist_ok=True)
(root / "dist" / "home-walltablet-card.js").write_text(out)
print(len(out.encode()), "bytes")
