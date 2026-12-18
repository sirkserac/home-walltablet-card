"""Browser tests for the Home Wall Tablet card.

Run: pip install pytest playwright && playwright install chromium && pytest
(set CHROME=/path/to/chrome to use an installed Chrome instead).
"""

from __future__ import annotations

import json
import os
import pathlib
import re

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
HARNESS = (ROOT / "tests" / "harness" / "index.html").as_uri()
SR = "document.querySelector('home-walltablet-card').shadowRoot"


@pytest.fixture(scope="module")
def browser():
    with sync_playwright() as p:
        kw = {"executable_path": os.environ["CHROME"]} if os.environ.get("CHROME") else {}
        b = p.chromium.launch(args=["--no-sandbox"], **kw)
        yield b
        b.close()


@pytest.fixture
def page(browser):
    pg = browser.new_page(viewport={"width": 1280, "height": 800})
    pg.errors = []
    pg.requests = []
    pg.on("pageerror", lambda e: pg.errors.append(str(e)))
    pg.on("request", lambda r: pg.requests.append(r.url))
    pg.goto(HARNESS)
    yield pg
    assert pg.errors == []
    external = [u for u in pg.requests if not u.startswith(("file://", "data:"))]
    assert external == [], f"external requests: {external}"
    pg.close()


def make(page, cfg, states=None, lang="en"):
    page.evaluate("([c, s, l]) => makeCard(c, s, l)", [cfg, states or {}, lang])
    page.wait_for_timeout(150)


def text(page) -> str:
    return page.evaluate(f"{SR}.querySelector('ha-card').innerText")


def click(page, selector):
    page.evaluate(f"{SR}.querySelector({json.dumps(selector)}).click()")
    page.wait_for_timeout(60)


def tile_by_label(page, label) -> str:
    """CSS selector of the tile with this label on the visible screen."""
    i = page.evaluate(
        f"""(l) => {{ const t = [...{SR}.querySelectorAll('.lx-screen.active [data-i]')].find(e => (e.querySelector('.lx-tl,.lx-stl')||{{}}).textContent === l); return t ? t.getAttribute('data-i') : null; }}""",
        label,
    )
    assert i is not None, f"tile {label!r} not found"
    return f".lx-screen.active [data-i='{i}']"


REAL = {
    "entities": {"weather": "weather.demo_home", "outdoor_temp": "sensor.demo_outdoor"},
    "rooms": [
        {"key": "living", "label": "Living", "icon": "mdi:sofa", "chips": [{"type": "lights"}],
         "sections": [{"kind": "tiles", "role": "lights", "items": [
             {"entity": "light.demo_ceiling", "label": "Ceiling"},
             {"entity": "script.demo_all_off", "label": "All off", "confirm": True}]}]},
    ],
}
REAL_STATES = {
    "weather.demo_home": {"entity_id": "weather.demo_home", "state": "rainy", "attributes": {"temperature": 9.6}},
    "sensor.demo_outdoor": {"entity_id": "sensor.demo_outdoor", "state": "9.1", "attributes": {}},
    "light.demo_ceiling": {"entity_id": "light.demo_ceiling", "state": "on", "attributes": {"brightness": 128}},
    "script.demo_all_off": {"entity_id": "script.demo_all_off", "state": "off", "attributes": {}},
    "lock.demo_front": {"entity_id": "lock.demo_front", "state": "locked", "attributes": {}},
    "binary_sensor.demo_visitor": {"entity_id": "binary_sensor.demo_visitor", "state": "off", "attributes": {}},
}


# ------------------------------------------------------------------ demo mode and languages
@pytest.mark.parametrize("layout", ["tablet", "phone"])
@pytest.mark.parametrize("lang", ["en", "nl", "fr", "de"])
def test_demo_renders_in_every_language(page, layout, lang):
    make(page, {"layout": layout}, lang=lang)
    for key in ["living", "kitchen", "bedroom", "climate", "security", "garden"]:
        page.evaluate(f"{SR}.host._goto('{key}')")
        t = text(page)
        # No untranslated keys (like a_home or x_on) may show
        assert not re.search(r"\b(?:[a-z]+_){1,3}[a-z]+\b", t.replace("\n", " ")), t
    page.evaluate(f"{SR}.host._goto('home')")
    expected = {"en": "Partly cloudy", "nl": "Half bewolkt", "fr": "Partiellement nuageux", "de": "Teilweise bewölkt"}[lang]
    assert expected in text(page)


def test_language_option_overrides_home_assistant(page):
    make(page, {"language": "fr"}, lang="de")
    assert "Tout est en ordre" in text(page) or "point demande" in text(page)


def test_demo_toggle_and_confirm(page):
    make(page, {"layout": "tablet"})
    page.evaluate(f"{SR}.host._goto('living')")
    sel = tile_by_label(page, "Spots")
    assert "Off" in page.evaluate(f"{SR}.querySelector(\"{sel}\").innerText")
    click(page, sel)
    assert "On" in page.evaluate(f"{SR}.querySelector(\"{sel}\").innerText")
    page.evaluate(f"{SR}.host._goto('home')")
    sel = tile_by_label(page, "All lights off")
    click(page, sel)
    assert "Tap again" in page.evaluate(f"{SR}.querySelector(\"{sel}\").innerText")
    assert "4 ·" in text(page)  # Spots were turned on above; nothing happened yet
    click(page, sel)
    assert "None" in text(page)
    assert page.evaluate("calls.length") == 0  # demo mode never calls Home Assistant


# ------------------------------------------------------------------ real configuration
def test_real_config_calls_services(page):
    make(page, REAL, REAL_STATES)
    t = text(page)
    assert "Rain" in t and "10°" in t and "9.1°" in t
    assert "Demo mode" not in t
    page.evaluate(f"{SR}.host._goto('living')")
    click(page, tile_by_label(page, "Ceiling"))
    assert page.evaluate("calls") == [["light", "toggle", {"entity_id": "light.demo_ceiling"}]]
    sel = tile_by_label(page, "All off")
    click(page, sel)
    assert page.evaluate("calls.length") == 1  # first tap only arms
    click(page, sel)
    assert page.evaluate("calls")[-1] == ["script", "turn_on", {"entity_id": "script.demo_all_off"}]


def test_missing_entities_are_not_guessed(page):
    cfg = {"rooms": [{"key": "a", "label": "A", "sections": []}]}
    make(page, cfg, {})
    t = text(page)
    assert "Indoor" not in t and "Outdoor" not in t and "Heating" not in t


# ------------------------------------------------------------------ doorbell and lock
def doorbell_cfg(**db):
    cfg = json.loads(json.dumps(REAL))
    cfg["doorbell"] = {"visitor": "binary_sensor.demo_visitor", "lock": "lock.demo_front", **db}
    return cfg


def ring(page):
    states = json.loads(json.dumps(REAL_STATES))
    states["binary_sensor.demo_visitor"]["state"] = "on"
    page.evaluate("(s) => { card.hass = Object.assign({}, hassObj, { states: s }); }", states)
    page.wait_for_timeout(100)


def test_lock_is_read_only_by_default(page):
    make(page, doorbell_cfg(), REAL_STATES)
    ring(page)
    assert page.evaluate(f"{SR}.querySelector('#lx-db').classList.contains('show')")
    tiles = page.evaluate(f"[...{SR}.querySelectorAll('#lx-db .lx-tile')].map(t => t.innerText)")
    assert any("Lock control off" in t for t in tiles)
    for n in range(len(tiles)):
        page.evaluate(f"{SR}.querySelectorAll('#lx-db .lx-tile')[{n}].click()")
        page.evaluate(f"{SR}.querySelectorAll('#lx-db .lx-tile')[{n}].click()")
    assert not any(c[0] == "lock" for c in page.evaluate("calls"))


def test_lock_control_needs_two_taps(page):
    make(page, doorbell_cfg(lock_control=True), REAL_STATES)
    ring(page)
    i = page.evaluate(f"[...{SR}.querySelectorAll('#lx-db .lx-tile')].findIndex(t => t.innerText.includes('Open door'))")
    el = f"{SR}.querySelectorAll('#lx-db .lx-tile')[{i}]"
    page.evaluate(f"{el}.click()")
    assert page.evaluate("calls") == []
    assert "Tap again" in page.evaluate(f"{el}.innerText")
    page.evaluate(f"{el}.click()")
    assert page.evaluate("calls") == [["lock", "unlock", {"entity_id": "lock.demo_front"}]]


def test_unlock_action_on_ordinary_tile_does_nothing(page):
    cfg = json.loads(json.dumps(REAL))
    cfg["rooms"][0]["sections"][0]["items"].append({"entity": "lock.demo_front", "label": "Sneaky", "action": "unlock"})
    make(page, cfg, REAL_STATES)
    page.evaluate(f"{SR}.host._goto('living')")
    sel = tile_by_label(page, "Sneaky")
    click(page, sel)
    click(page, sel)
    assert not any(c[0] == "lock" for c in page.evaluate("calls"))


# ------------------------------------------------------------------ hostile configuration
def test_labels_and_states_are_escaped(page):
    evil = "<img src=x onerror=window.pwned=1>"
    cfg = {"home": {"title": evil, "attention": [{"entity": "binary_sensor.demo_x", "label": evil}]},
           "rooms": [{"key": "r", "label": evil, "icon": evil, "group": evil,
                      "sections": [{"kind": "tiles", "title": evil, "items": [{"entity": "sensor.demo_x", "label": evil, "icon": evil}]},
                                   {"kind": "stats", "items": [{"entity": "sensor.demo_y", "label": evil}]}]}]}
    states = {"binary_sensor.demo_x": {"entity_id": "binary_sensor.demo_x", "state": "unavailable", "attributes": {}},
              "sensor.demo_y": {"entity_id": "sensor.demo_y", "state": evil, "attributes": {}}}
    for layout in ["tablet", "phone"]:
        make(page, dict(cfg, layout=layout), states)
        page.evaluate(f"{SR}.host._goto('r')")
        page.wait_for_timeout(200)
        assert page.evaluate("window.pwned") is None
        assert page.evaluate(f"{SR}.querySelectorAll('img').length") == 0


def test_bad_colors_paths_and_heights_are_ignored(page):
    cfg = json.loads(json.dumps(REAL))
    cfg["colors"] = {"accent": "red;}</style><img src=x onerror=window.pwned=1>", "background": "#123456"}
    cfg["height"] = "100px;background:url(https://example.com/x)"
    cfg["rooms"][0]["sections"][0]["items"] += [
        {"label": "Bad link", "action": "navigate", "path": "javascript:alert(1)", "static": True},
        {"label": "Other site", "action": "navigate", "path": "//example.com/x", "static": True},
    ]
    make(page, cfg, REAL_STATES)
    assert page.evaluate("window.pwned") is None
    styles = page.evaluate(f"[...{SR}.querySelectorAll('style')].map(s => s.textContent).join('')")
    assert "--void:#123456" in styles and "example.com" not in styles and "red;}" not in styles
    assert "example.com" not in page.evaluate(f"{SR}.querySelector('ha-card').getAttribute('style')")
    page.evaluate(f"{SR}.host._goto('living')")
    before = page.url
    click(page, tile_by_label(page, "Bad link"))
    click(page, tile_by_label(page, "Other site"))
    assert page.url == before


def test_more_info_only_for_valid_entity_ids(page):
    cfg = json.loads(json.dumps(REAL))
    cfg["rooms"][0]["sections"].append({"kind": "stats", "items": [{"entity": "sensor.demo_outdoor", "label": "Out", "more_entity": "not an entity"}]})
    make(page, cfg, REAL_STATES)
    page.evaluate(f"{SR}.host._goto('living')")
    click(page, tile_by_label(page, "Out"))
    assert page.evaluate("events") == []


# ------------------------------------------------------------------ embedded cards
def test_embedded_card_is_created_only_when_its_screen_opens(page):
    cfg = json.loads(json.dumps(REAL))
    cfg["rooms"].append({"key": "energy", "label": "Energy", "sections": [{"kind": "card", "card": {"type": "energy-distribution"}}]})
    make(page, cfg, REAL_STATES)
    assert page.evaluate("created") == []
    page.evaluate(f"{SR}.host._goto('energy')")
    page.wait_for_timeout(150)
    assert page.evaluate("created") == [{"type": "energy-distribution"}]
    assert "embedded:energy-distribution" in text(page)
