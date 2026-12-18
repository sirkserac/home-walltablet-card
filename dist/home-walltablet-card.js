/*! Home Wall Tablet card v1.0.0
 * https://github.com/sirkserac/home-walltablet-card
 * Created by KC•NOVA. MIT License.
 * This card makes no network requests of its own: it only talks to Home Assistant. */
(function () {
  if (customElements.get("home-walltablet-card")) return;
  var VERSION = "1.0.0";
  var ACTIVE = ["on", "playing", "heat", "cool", "heat_cool", "auto", "dry", "fan_only", "armed_home", "armed_away", "armed_night", "armed_vacation", "open", "opening", "active"];
  var ALARM = { disarmed: ["a_disarmed", "off"], armed_home: ["a_home", "on"], armed_away: ["a_away", "on"], armed_night: ["a_night", "on"], armed_vacation: ["a_vacation", "on"], armed_custom_bypass: ["a_bypass", "on"], arming: ["a_arming", "on"], disarming: ["a_disarming", "on"], pending: ["a_pending", "warn"], triggered: ["a_triggered", "warn"] };
  var WEATHER = { "clear-night": "mdi:weather-night", cloudy: "mdi:weather-cloudy", fog: "mdi:weather-fog", hail: "mdi:weather-hail", lightning: "mdi:weather-lightning", "lightning-rainy": "mdi:weather-lightning-rainy", partlycloudy: "mdi:weather-partly-cloudy", pouring: "mdi:weather-pouring", rainy: "mdi:weather-rainy", snowy: "mdi:weather-snowy", "snowy-rainy": "mdi:weather-snowy-rainy", sunny: "mdi:weather-sunny", windy: "mdi:weather-windy", "windy-variant": "mdi:weather-windy-variant", exceptional: "mdi:alert" };
  function weatherText(st) { var k = "w_" + String(st).replace(/-variant$/, "").replace(/-/g, "_"); var s = L(k); return s === k ? st : s; }
  /* ---------- texts: English, Dutch, French, German ---------- */
  var SUPPORTED = ["en", "nl", "fr", "de"];
  var LOCALE = { en: "en-GB", nl: "nl-BE", fr: "fr-BE", de: "de-DE" };
  var I18N = {
    en: {
      error: "Home Wall Tablet error", tabs: "Tabs", overview: "Overview", rooms: "Rooms", home_group: "Home", show_menu: "Show menu",
      welcome: "Welcome home", all_ok: "All good", attn_one: "1 item needs attention", attn_n: "{n} items need attention",
      indoor: "Indoor", outdoor: "Outdoor", heating: "Heating", lights_on_l: "Lights on", lights: "Lights", none: "None",
      status_now: "Home now", today: "Today", quick: "Quick", page: "Page {n}", mode_now: "Mode now",
      list_empty: "The list is empty", n_done: "{n} done", n_more: "+ {n} more", loading: "Loading…", n_on_list: "{n} on the list",
      unavailable: "Unavailable", unknown: "Unknown", not_found: "Not found", active: "Active", not_active: "Not active", busy: "Running…",
      on: "On", off: "Off", on_pct: "On · {n} %", playing: "Playing", paused: "Paused", standby: "Standby", buffering: "Loading",
      open: "Open", closed: "Closed", motion: "Motion", quiet: "Quiet", locked: "Locked", unlocked: "Unlocked", jammed: "Jammed",
      tap_again: "Tap again", boost: "Boost",
      light_on_1: "1 light on", lights_on_n: "{n} lights on", all_lights_off: "All lights off", x_on: "{x} on", all_off: "All off",
      thermostat: "Thermostat", x_unavailable: "{x} unavailable", x_unknown: "{x} unknown", x_open: "{x} open", heating_off: "Heating off",
      target: "target", alarm_x: "Alarm {x}", door_open_1: "1 door open", doors_open_n: "{n} doors open", all_doors_closed: "All doors closed",
      db_title: "Someone is at the door", db_sub: "Front door", db_rang: "rang at {t}", db_closes: "Closes in {t}", close: "Close",
      live: "● LIVE", talk: "Talk", talk_sub: "Opens the camera", garage: "Garage door", open_door: "Open door", no_lock: "No lock set up",
      lock_readonly: "Lock control off", silence: "Silence", silence_sub: "Stops the chime", replies: "Quick reply through the doorbell",
      cam_alt: "Doorbell camera", card_missing: "This card could not be loaded: {x}", demo: "Demo mode – add rooms in the card configuration",
      a_disarmed: "Disarmed", a_home: "Home", a_away: "Away", a_night: "Night", a_vacation: "Vacation", a_bypass: "Custom",
      a_arming: "Arming", a_pending: "Entry delay", a_triggered: "ALARM!", a_disarming: "Disarming",
      w_clear_night: "Clear", w_cloudy: "Cloudy", w_fog: "Fog", w_hail: "Hail", w_lightning: "Thunderstorm", w_lightning_rainy: "Thunder and rain",
      w_partlycloudy: "Partly cloudy", w_pouring: "Pouring", w_rainy: "Rain", w_snowy: "Snow", w_snowy_rainy: "Sleet", w_sunny: "Sunny",
      w_windy: "Windy", w_exceptional: "Exceptional",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    },
    nl: {
      error: "Home Wall Tablet fout", tabs: "Tabbladen", overview: "Overzicht", rooms: "Kamers", home_group: "Woning", show_menu: "Menu tonen",
      welcome: "Welkom thuis", all_ok: "Alles in orde", attn_one: "1 punt vraagt aandacht", attn_n: "{n} punten vragen aandacht",
      indoor: "Binnen", outdoor: "Buiten", heating: "Verwarming", lights_on_l: "Lichten aan", lights: "Lichten", none: "Geen",
      status_now: "Woning nu", today: "Vandaag", quick: "Snel", page: "Pagina {n}", mode_now: "Stand nu",
      list_empty: "De lijst is leeg", n_done: "{n} afgevinkt", n_more: "+ {n} meer", loading: "Laden…", n_on_list: "{n} op de lijst",
      unavailable: "Onbeschikbaar", unknown: "Onbekend", not_found: "Niet gevonden", active: "Actief", not_active: "Niet actief", busy: "Bezig…",
      on: "Aan", off: "Uit", on_pct: "Aan · {n} %", playing: "Speelt", paused: "Gepauzeerd", standby: "Stand-by", buffering: "Laden",
      open: "Open", closed: "Dicht", motion: "Beweging", quiet: "Rustig", locked: "Op slot", unlocked: "Open", jammed: "Geblokkeerd",
      tap_again: "Tik nog eens", boost: "Boost",
      light_on_1: "1 licht aan", lights_on_n: "{n} lichten aan", all_lights_off: "Alle lichten uit", x_on: "{x} aan", all_off: "Alles uit",
      thermostat: "Thermostaat", x_unavailable: "{x} onbeschikbaar", x_unknown: "{x} onbekend", x_open: "{x} open", heating_off: "Verwarming uit",
      target: "doel", alarm_x: "Alarm {x}", door_open_1: "1 deur open", doors_open_n: "{n} deuren open", all_doors_closed: "Alle deuren dicht",
      db_title: "Er is iemand aan de deur", db_sub: "Voordeur", db_rang: "aangebeld om {t}", db_closes: "Sluit vanzelf over {t}", close: "Sluiten",
      live: "● LIVE", talk: "Spreken", talk_sub: "Opent de camera", garage: "Garagepoort", open_door: "Deur openen", no_lock: "Geen slot ingesteld",
      lock_readonly: "Bediening slot uit", silence: "Bel stil", silence_sub: "Stopt de bel", replies: "Snel antwoord via de bel",
      cam_alt: "Beeld deurbel", card_missing: "Deze kaart kon niet geladen worden: {x}", demo: "Demomodus – voeg kamers toe in de kaartconfiguratie",
      a_disarmed: "Uitgeschakeld", a_home: "Thuis", a_away: "Afwezig", a_night: "Nacht", a_vacation: "Vakantie", a_bypass: "Aangepast",
      a_arming: "Wordt ingeschakeld", a_pending: "Inloopvertraging", a_triggered: "ALARM!", a_disarming: "Wordt uitgeschakeld",
      w_clear_night: "Helder", w_cloudy: "Bewolkt", w_fog: "Mist", w_hail: "Hagel", w_lightning: "Onweer", w_lightning_rainy: "Onweer en regen",
      w_partlycloudy: "Half bewolkt", w_pouring: "Stortregen", w_rainy: "Regen", w_snowy: "Sneeuw", w_snowy_rainy: "Natte sneeuw", w_sunny: "Zonnig",
      w_windy: "Winderig", w_exceptional: "Uitzonderlijk",
      days: ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"]
    },
    fr: {
      error: "Erreur Home Wall Tablet", tabs: "Onglets", overview: "Aperçu", rooms: "Pièces", home_group: "Maison", show_menu: "Afficher le menu",
      welcome: "Bienvenue à la maison", all_ok: "Tout est en ordre", attn_one: "1 point demande votre attention", attn_n: "{n} points demandent votre attention",
      indoor: "Intérieur", outdoor: "Extérieur", heating: "Chauffage", lights_on_l: "Lumières allumées", lights: "Lumières", none: "Aucune",
      status_now: "La maison", today: "Aujourd'hui", quick: "Rapide", page: "Page {n}", mode_now: "Mode actuel",
      list_empty: "La liste est vide", n_done: "{n} cochés", n_more: "+ {n} de plus", loading: "Chargement…", n_on_list: "{n} sur la liste",
      unavailable: "Indisponible", unknown: "Inconnu", not_found: "Introuvable", active: "Actif", not_active: "Inactif", busy: "En cours…",
      on: "Allumé", off: "Éteint", on_pct: "Allumé · {n} %", playing: "En lecture", paused: "En pause", standby: "Veille", buffering: "Chargement",
      open: "Ouvert", closed: "Fermé", motion: "Mouvement", quiet: "Calme", locked: "Verrouillé", unlocked: "Déverrouillé", jammed: "Bloqué",
      tap_again: "Touchez encore", boost: "Boost",
      light_on_1: "1 lumière allumée", lights_on_n: "{n} lumières allumées", all_lights_off: "Toutes les lumières éteintes", x_on: "{x} allumé", all_off: "Tout est éteint",
      thermostat: "Thermostat", x_unavailable: "{x} indisponible", x_unknown: "{x} inconnu", x_open: "{x} ouvert", heating_off: "Chauffage éteint",
      target: "consigne", alarm_x: "Alarme {x}", door_open_1: "1 porte ouverte", doors_open_n: "{n} portes ouvertes", all_doors_closed: "Toutes les portes fermées",
      db_title: "Quelqu'un est à la porte", db_sub: "Porte d'entrée", db_rang: "a sonné à {t}", db_closes: "Se ferme dans {t}", close: "Fermer",
      live: "● EN DIRECT", talk: "Parler", talk_sub: "Ouvre la caméra", garage: "Porte de garage", open_door: "Ouvrir la porte", no_lock: "Aucune serrure configurée",
      lock_readonly: "Commande de la serrure désactivée", silence: "Silence", silence_sub: "Arrête la sonnerie", replies: "Réponse rapide par la sonnette",
      cam_alt: "Image de la sonnette", card_missing: "Cette carte n'a pas pu être chargée : {x}", demo: "Mode démo – ajoutez des pièces dans la configuration",
      a_disarmed: "Désactivée", a_home: "Présent", a_away: "Absent", a_night: "Nuit", a_vacation: "Vacances", a_bypass: "Personnalisé",
      a_arming: "Activation", a_pending: "Délai d'entrée", a_triggered: "ALARME !", a_disarming: "Désactivation",
      w_clear_night: "Dégagé", w_cloudy: "Nuageux", w_fog: "Brouillard", w_hail: "Grêle", w_lightning: "Orage", w_lightning_rainy: "Orage et pluie",
      w_partlycloudy: "Partiellement nuageux", w_pouring: "Averses", w_rainy: "Pluie", w_snowy: "Neige", w_snowy_rainy: "Neige fondue", w_sunny: "Ensoleillé",
      w_windy: "Venteux", w_exceptional: "Exceptionnel",
      days: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"]
    },
    de: {
      error: "Home Wall Tablet Fehler", tabs: "Registerkarten", overview: "Übersicht", rooms: "Räume", home_group: "Zuhause", show_menu: "Menü anzeigen",
      welcome: "Willkommen zu Hause", all_ok: "Alles in Ordnung", attn_one: "1 Punkt braucht Aufmerksamkeit", attn_n: "{n} Punkte brauchen Aufmerksamkeit",
      indoor: "Innen", outdoor: "Außen", heating: "Heizung", lights_on_l: "Lichter an", lights: "Lichter", none: "Keine",
      status_now: "Zuhause jetzt", today: "Heute", quick: "Schnell", page: "Seite {n}", mode_now: "Modus jetzt",
      list_empty: "Die Liste ist leer", n_done: "{n} erledigt", n_more: "+ {n} weitere", loading: "Lädt…", n_on_list: "{n} auf der Liste",
      unavailable: "Nicht verfügbar", unknown: "Unbekannt", not_found: "Nicht gefunden", active: "Aktiv", not_active: "Nicht aktiv", busy: "Läuft…",
      on: "An", off: "Aus", on_pct: "An · {n} %", playing: "Spielt", paused: "Pausiert", standby: "Standby", buffering: "Lädt",
      open: "Offen", closed: "Geschlossen", motion: "Bewegung", quiet: "Ruhig", locked: "Verriegelt", unlocked: "Entriegelt", jammed: "Blockiert",
      tap_again: "Nochmals tippen", boost: "Boost",
      light_on_1: "1 Licht an", lights_on_n: "{n} Lichter an", all_lights_off: "Alle Lichter aus", x_on: "{x} an", all_off: "Alles aus",
      thermostat: "Thermostat", x_unavailable: "{x} nicht verfügbar", x_unknown: "{x} unbekannt", x_open: "{x} offen", heating_off: "Heizung aus",
      target: "Soll", alarm_x: "Alarm {x}", door_open_1: "1 Tür offen", doors_open_n: "{n} Türen offen", all_doors_closed: "Alle Türen geschlossen",
      db_title: "Jemand ist an der Tür", db_sub: "Haustür", db_rang: "geklingelt um {t}", db_closes: "Schließt in {t}", close: "Schließen",
      live: "● LIVE", talk: "Sprechen", talk_sub: "Öffnet die Kamera", garage: "Garagentor", open_door: "Tür öffnen", no_lock: "Kein Schloss eingerichtet",
      lock_readonly: "Schlosssteuerung aus", silence: "Stumm", silence_sub: "Stoppt den Gong", replies: "Schnellantwort über die Klingel",
      cam_alt: "Bild der Türklingel", card_missing: "Diese Karte konnte nicht geladen werden: {x}", demo: "Demomodus – Räume in der Kartenkonfiguration hinzufügen",
      a_disarmed: "Unscharf", a_home: "Zuhause", a_away: "Abwesend", a_night: "Nacht", a_vacation: "Urlaub", a_bypass: "Benutzerdefiniert",
      a_arming: "Wird scharf geschaltet", a_pending: "Eingangsverzögerung", a_triggered: "ALARM!", a_disarming: "Wird unscharf geschaltet",
      w_clear_night: "Klar", w_cloudy: "Bewölkt", w_fog: "Nebel", w_hail: "Hagel", w_lightning: "Gewitter", w_lightning_rainy: "Gewitter und Regen",
      w_partlycloudy: "Teilweise bewölkt", w_pouring: "Starkregen", w_rainy: "Regen", w_snowy: "Schnee", w_snowy_rainy: "Schneeregen", w_sunny: "Sonnig",
      w_windy: "Windig", w_exceptional: "Außergewöhnlich",
      days: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"]
    }
  };
  var LANG = "en";
  function L(key, vars) {
    var s = (I18N[LANG] && I18N[LANG][key] != null) ? I18N[LANG][key] : I18N.en[key];
    if (s == null) return key;
    if (vars) Object.keys(vars).forEach(function (k) { s = String(s).split("{" + k + "}").join(vars[k]); });
    return s;
  }

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(v, dec) {
    var n = Number(v);
    if (isNaN(n)) return String(v);
    return n.toLocaleString(LOCALE[LANG], { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function deg(v) {
    var n = Number(v);
    if (v == null || isNaN(n)) return "–";
    return (Math.round(n * 10) / 10).toLocaleString(LOCALE[LANG], { maximumFractionDigits: 1 }) + "°";
  }
  function inList(list, v) { return !!list && [].concat(list).indexOf(v) > -1; }
  var ENTITY_RE = /^[a-z_]+\.[a-z0-9_]+$/;
  var COLOR_RE = /^(#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(,\s*[\d.]+\s*)?\))$/;
  var COLOR_KEYS = { background: "--void", panel: "--panel", tile: "--tile", accent: "--green", text: "--ink", text_dim: "--dim", warning: "--warn" };
  function safePath(p) { return typeof p === "string" && p.charAt(0) === "/" && p.charAt(1) !== "/" && p.indexOf("\\") === -1 ? p : null; }

  var CSS = [
    ":host{display:block;--void:#181818;--panel:#202020;--tile:#2a2a2a;--green:#6d9e00;--ink:#ededed;--dim:#8a8a8a;--warn:#ff9800}",
    "ha-card{background:var(--void);border-radius:14px;overflow:hidden;position:relative;font-family:'Inter',sans-serif;color:var(--ink);min-height:600px;box-shadow:none}",
    ".lx-frame{display:flex;height:100%;width:100%}",
    ".lx-rail{width:76px;flex-shrink:0;background:var(--panel);display:flex;flex-direction:column;align-items:center;padding:12px 0;gap:4px;border-right:1px solid rgba(255,255,255,.06);overflow:hidden;box-sizing:border-box}",
    ".lx-rb{position:relative;width:56px;height:54px;flex-shrink:0;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;color:var(--dim);transition:background .2s,color .2s;-webkit-tap-highlight-color:transparent}",
    ".lx-rb ha-icon{--mdc-icon-size:19px}",
    ".lx-rl{font-size:9px;margin-top:3px;line-height:1;text-align:center;white-space:nowrap}",
    ".lx-rb.active{background:rgba(109,158,0,.15);color:var(--green);box-shadow:inset 0 0 0 1px var(--green)}",
    ".lx-badge{position:absolute;top:3px;right:3px;min-width:15px;height:15px;padding:0 3px;box-sizing:border-box;border-radius:8px;background:var(--green);color:#181818;font-size:9px;font-weight:700;display:none;align-items:center;justify-content:center}",
    ".lx-badge.show{display:flex}",
    ".lx-wdot{position:absolute;top:5px;right:6px;width:9px;height:9px;border-radius:50%;background:var(--warn);box-shadow:0 0 6px rgba(255,152,0,.7);display:none}",
    ".lx-wdot.show{display:block}",
    ".lx-badge.show~.lx-wdot.show{right:auto;left:6px}",
    ".lx-content{flex:1;min-width:0;position:relative;overflow:hidden}",
    ".lx-screen{position:absolute;inset:0;overflow-y:auto;padding:20px 24px;box-sizing:border-box;display:flex;flex-direction:column;gap:14px;opacity:0;pointer-events:none;transition:opacity .2s}",
    ".lx-screen.active{opacity:1;pointer-events:auto}",
    ".lx-head{display:flex;align-items:baseline;justify-content:space-between}",
    ".lx-title{font-size:24px;font-weight:700;margin:0}",
    ".lx-clock{font-size:13px;color:var(--dim)}",
    ".lx-chips{display:flex;gap:8px;flex-wrap:wrap}",
    ".lx-chips:empty{display:none}",
    ".lx-chip{font-size:12px;color:var(--dim);background:var(--tile);border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:6px 12px;display:flex;align-items:center;gap:6px}",
    ".lx-chip.ok{color:var(--ink)}",
    ".lx-chip.on{color:var(--green);background:rgba(109,158,0,.12);border-color:rgba(109,158,0,.5);font-weight:600}",
    ".lx-chip.warn{color:var(--warn);background:rgba(255,152,0,.08);border-color:rgba(255,152,0,.45);font-weight:600}",
    ".lx-cd{width:7px;height:7px;border-radius:50%;background:currentColor;display:none}",
    ".lx-chip.on .lx-cd,.lx-chip.warn .lx-cd{display:block}",
    ".lx-cols{display:flex;gap:24px;align-items:flex-start;min-height:0}",
    ".lx-col{display:flex;flex-direction:column;gap:8px;min-width:0}",
    ".lx-col.left{flex:1}",
    ".lx-col.right{flex-shrink:0}",
    ".lx-sl{font-size:11px;color:var(--dim);text-transform:uppercase;letter-spacing:.5px;margin:10px 0 0;font-weight:500}",
    ".lx-col>.lx-sl:first-child{margin-top:0}",
    ".lx-grid{display:grid;gap:10px}",
    ".lx-sgrid{display:grid;gap:8px}",
    ".lx-note{font-size:12px;color:var(--dim);line-height:1.5;margin:4px 2px 0}",
    ".lx-tile{position:relative;height:104px;box-sizing:border-box;background:linear-gradient(145deg,#2e2e2e,#262626);border:1px solid rgba(255,255,255,.06);border-radius:12px;box-shadow:0 3px 6px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.04);padding:12px 6px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;transition:transform .12s;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}",
    ".lx-tile:active{transform:scale(.96)}",
    ".lx-glow{position:absolute;bottom:-6px;left:15%;width:70%;height:14px;border-radius:50%;background:var(--green);filter:blur(10px);opacity:0;pointer-events:none}",
    ".lx-tile.on .lx-glow{opacity:.75;animation:lxpulse 2s ease-in-out infinite}",
    "@keyframes lxpulse{0%,100%{opacity:.45}50%{opacity:.9}}",
    ".lx-ring{position:relative;width:40px;height:40px;flex-shrink:0;box-sizing:border-box;border-radius:50%;background:linear-gradient(145deg,#333,#262626);border:2px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;box-shadow:2px 2px 5px rgba(0,0,0,.45),inset 0 1px 1px rgba(255,255,255,.06)}",
    ".lx-ring ha-icon{--mdc-icon-size:18px;color:var(--dim)}",
    ".lx-tile.on .lx-ring{border-color:var(--green);box-shadow:2px 2px 5px rgba(0,0,0,.45),0 0 10px rgba(109,158,0,.6)}",
    ".lx-tile.on .lx-ring ha-icon,.lx-tile.on .lx-tv{color:var(--green)}",
    ".lx-tile.warn .lx-ring,.lx-tile.confirm .lx-ring{border-color:var(--warn);box-shadow:0 0 10px rgba(255,152,0,.45)}",
    ".lx-tile.warn .lx-ring ha-icon,.lx-tile.warn .lx-tv,.lx-tile.confirm .lx-tv,.lx-tile.confirm .lx-ring ha-icon{color:var(--warn)}",
    ".lx-tile.confirm{border-color:rgba(255,152,0,.6)}",
    ".lx-tile.disabled{cursor:not-allowed;background:transparent;border:1px dashed rgba(255,255,255,.14);box-shadow:none}",
    ".lx-tl{position:relative;font-size:11px;font-weight:500;text-align:center;line-height:1.2}",
    ".lx-tv{position:relative;font-size:10px;color:var(--dim);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}",
    ".lx-stat{height:64px;box-sizing:border-box;background:var(--tile);border-radius:10px;border:1px solid rgba(255,255,255,.08);padding:10px 12px;display:flex;align-items:center;gap:10px;cursor:pointer;min-width:0;-webkit-tap-highlight-color:transparent}",
    ".lx-si{width:34px;height:34px;flex-shrink:0;border-radius:8px;background:var(--panel);display:flex;align-items:center;justify-content:center}",
    ".lx-si ha-icon{--mdc-icon-size:17px;color:var(--green)}",
    ".lx-stx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}",
    ".lx-stl{font-size:10px;color:var(--dim);text-transform:uppercase;letter-spacing:.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".lx-stv{font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".lx-sd{width:8px;height:8px;flex-shrink:0;border-radius:50%;background:var(--green)}",
    ".lx-stat.on .lx-stv{color:var(--green)}.lx-stat.on .lx-si{box-shadow:0 0 8px rgba(109,158,0,.4)}",
    ".lx-stat.off .lx-stv{color:var(--dim)}.lx-stat.off .lx-si ha-icon{color:var(--dim)}.lx-stat.off .lx-sd{background:rgba(255,255,255,.12)}",
    ".lx-stat.warn{border-color:rgba(255,152,0,.55)}.lx-stat.warn .lx-stv,.lx-stat.warn .lx-si ha-icon{color:var(--warn)}.lx-stat.warn .lx-sd{background:var(--warn)}",
    ".lx-hero{display:flex;align-items:center;gap:16px;padding:18px 20px;background:var(--tile);border-radius:14px;border:1px solid rgba(255,255,255,.08);cursor:pointer}",
    ".lx-hero.on{border-color:rgba(109,158,0,.5);box-shadow:0 0 18px rgba(109,158,0,.12)}",
    ".lx-hero .lx-ring{width:56px;height:56px}.lx-hero .lx-ring ha-icon{--mdc-icon-size:24px}",
    ".lx-hero.on .lx-ring{border-color:var(--green);box-shadow:0 0 10px rgba(109,158,0,.6)}.lx-hero.on .lx-ring ha-icon{color:var(--green)}",
    ".lx-hl{font-size:11px;color:var(--dim);text-transform:uppercase;letter-spacing:.5px}",
    ".lx-hv{font-size:26px;font-weight:700}.lx-hero.on .lx-hv{color:var(--green)}",
    ".lx-hs{font-size:13px;color:var(--dim);margin-top:2px}",
    ".lx-hr{margin-left:auto;text-align:right}.lx-hrv{font-size:15px;font-weight:700}",
    ".lx-attn{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;border:1px solid transparent}",
    ".lx-attn.warn{background:rgba(255,152,0,.08);border-color:rgba(255,152,0,.4)}",
    ".lx-attn.ok{background:rgba(109,158,0,.08);border-color:rgba(109,158,0,.35)}",
    ".lx-attn ha-icon{--mdc-icon-size:20px}",
    ".lx-attn.warn ha-icon,.lx-attn.warn .lx-at{color:var(--warn)}.lx-attn.ok ha-icon,.lx-attn.ok .lx-at{color:var(--green)}",
    ".lx-at{font-size:13px;font-weight:600;white-space:nowrap}",
    ".lx-ac{display:flex;gap:8px;flex-wrap:wrap;flex:1;min-width:0}",
    ".lx-ac span{font-size:11px;background:var(--tile);border-radius:999px;padding:5px 10px;cursor:pointer}",
    ".lx-wx{display:flex;align-items:center;gap:18px;padding:14px 18px;background:var(--tile);border-radius:14px;border:1px solid rgba(255,255,255,.08)}",
    ".lx-wi{--mdc-icon-size:34px;color:var(--green)}",
    ".lx-wdiv{width:1px;align-self:stretch;background:rgba(255,255,255,.1)}",
    ".lx-wl{font-size:10px;color:var(--dim);text-transform:uppercase;letter-spacing:.5px}",
    ".lx-wv{font-size:17px;font-weight:700}.lx-wv.big{font-size:22px}.lx-wv.on{color:var(--green)}.lx-wv.off{color:var(--dim)}",
    ".lx-wc{font-size:13px;color:var(--dim)}",
    ".lx-click{cursor:pointer}",
    ".lx-db{position:absolute;inset:0;z-index:20;background:rgba(10,10,10,.72);display:none;align-items:center;justify-content:center}",
    ".lx-db.show{display:flex}",
    ".lx-dbp{width:min(820px,92%);box-sizing:border-box;background:var(--panel);border:1px solid rgba(109,158,0,.45);border-radius:14px;box-shadow:0 30px 60px -20px rgba(0,0,0,.8),0 0 30px rgba(109,158,0,.15);padding:22px 24px;display:flex;flex-direction:column;gap:16px}",
    ".lx-dbh{display:flex;align-items:center;gap:14px}",
    ".lx-dbdot{width:12px;height:12px;flex-shrink:0;border-radius:50%;background:var(--green);animation:lxring 1.6s ease-in-out infinite}",
    "@keyframes lxring{0%,100%{box-shadow:0 0 0 0 rgba(109,158,0,.7)}50%{box-shadow:0 0 0 8px rgba(109,158,0,0)}}",
    ".lx-dbt{font-size:22px;font-weight:700}.lx-dbs{font-size:13px;color:var(--dim);margin-top:2px}",
    ".lx-x{width:44px;height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:var(--tile);display:flex;align-items:center;justify-content:center;cursor:pointer;margin-left:auto}",
    ".lx-x ha-icon{color:var(--dim)}",
    ".lx-dbv{position:relative;height:min(400px,45vh);border-radius:12px;background:#0e0e0e;border:1px solid rgba(255,255,255,.08);overflow:hidden;display:flex;align-items:center;justify-content:center}",
    ".lx-dbv ha-camera-stream,.lx-dbv img{width:100%;height:100%;object-fit:contain;display:block}",
    ".lx-dbtag{position:absolute;left:12px;font-size:11px;background:rgba(0,0,0,.55);border-radius:999px;padding:5px 10px;z-index:2}",
    ".lx-dbtag.top{top:12px;font-weight:700;letter-spacing:.5px}.lx-dbtag.bot{bottom:12px}",
    ".lx-embed{display:block;min-width:0;margin-bottom:10px}",
    ".lx-embed.panel{background:var(--panel);border-radius:14px;border:1px solid rgba(255,255,255,.06);box-sizing:border-box;padding:4px}",
    ".lx-demo{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-size:11px;color:var(--dim);pointer-events:none;z-index:20}",
    ".lx-err{padding:16px;color:#ff8a80;font-family:monospace;font-size:12px;white-space:pre-wrap}",
    ".lx-rep{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}",
    ".lx-repb{min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:var(--tile);color:var(--ink);font-family:'Inter',sans-serif;font-size:13px;cursor:pointer;padding:6px 8px}",
    ".lx-repb.sent{border-color:var(--green);color:var(--green)}",
    ".lx-phone{height:auto!important;min-height:0;border-radius:0}",
    ".lx-phone .lx-pscreens{position:relative}",
    ".lx-phone .lx-screen{position:static;opacity:1;display:none;padding:16px 14px calc(96px + env(safe-area-inset-bottom));overflow:visible;gap:12px}",
    ".lx-phone .lx-screen.active{display:flex}",
    ".lx-phone .lx-cols{flex-direction:column;gap:12px;align-items:stretch}",
    ".lx-phone .lx-col.right{width:auto!important}",
    ".lx-phone .lx-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}",
    ".lx-phone .lx-hero{padding:14px 16px;gap:14px}.lx-phone .lx-hv{font-size:22px}.lx-phone .lx-hero .lx-ring{width:48px;height:48px}",
    ".lx-pnav{position:fixed;left:0;right:0;bottom:0;z-index:15;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));background:var(--panel);border-top:1px solid rgba(255,255,255,.06);padding:6px 6px calc(8px + env(safe-area-inset-bottom));font-family:'Inter',sans-serif}",
    ".lx-pnav .lx-rb{width:auto;height:56px}.lx-pnav .lx-rl{font-size:10px;margin-top:4px}.lx-pnav .lx-rb ha-icon{--mdc-icon-size:21px}",
    ".lx-pnav .lx-badge{right:auto;left:50%;margin-left:6px;top:2px}",
    ".lx-pnav .lx-wdot,.lx-pnav .lx-badge.show~.lx-wdot.show{right:auto;left:50%;margin-left:-16px;top:4px}",
    ".lx-back{display:flex;align-items:center;gap:2px;font-size:13px;color:var(--green);cursor:pointer;height:28px;width:max-content}",
    ".lx-pwx{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;align-items:center;padding:12px 14px;background:var(--tile);border-radius:14px;border:1px solid rgba(255,255,255,.08)}",
    ".lx-pwx .lx-wi{--mdc-icon-size:26px}.lx-pwx .lx-wv{font-size:15px}.lx-pwx .lx-wv.big{font-size:17px}",
    ".lx-phone .lx-attn{flex-wrap:wrap}",
    ".lx-row{height:64px;box-sizing:border-box;background:linear-gradient(145deg,#2e2e2e,#262626);border:1px solid rgba(255,255,255,.06);border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:12px;cursor:pointer;box-shadow:0 3px 6px rgba(0,0,0,.35);-webkit-tap-highlight-color:transparent}",
    ".lx-row.on .lx-ring{border-color:var(--green);box-shadow:0 0 10px rgba(109,158,0,.5)}.lx-row.on .lx-ring ha-icon,.lx-row.on .lx-rst{color:var(--green)}",
    ".lx-row.warn{border-color:rgba(255,152,0,.45)}.lx-row.warn .lx-ring{border-color:var(--warn)}.lx-row.warn .lx-ring ha-icon,.lx-row.warn .lx-rst{color:var(--warn)}",
    ".lx-rtx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.lx-rn{font-size:14px;font-weight:600}.lx-rst{font-size:12px;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".lx-rbadge{min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:var(--green);color:#181818;font-size:11px;font-weight:700;display:none;align-items:center;justify-content:center}.lx-rbadge.show{display:flex}",
    ".lx-rwarn{width:9px;height:9px;border-radius:50%;background:var(--warn);box-shadow:0 0 6px rgba(255,152,0,.7);display:none}.lx-rwarn.show{display:block}",
    ".lx-chev{--mdc-icon-size:18px;color:var(--dim)}",
    ".lx-phone .lx-db{position:fixed;z-index:30;align-items:stretch}",
    ".lx-phone .lx-dbp{width:100%;max-width:none;min-height:100%;border-radius:0;border:0;overflow-y:auto;padding:20px 16px calc(20px + env(safe-area-inset-bottom))}",
    ".lx-phone .lx-dbv{height:min(300px,40vh)}",
    ".lx-phone .lx-rep{grid-template-columns:repeat(2,minmax(0,1fr))}",
    ".lx-todo{display:flex;flex-direction:column;gap:6px}",
    ".lx-ti{min-height:44px;box-sizing:border-box;background:var(--tile);border-radius:10px;border:1px solid rgba(255,255,255,.08);padding:8px 12px;display:flex;align-items:center;gap:10px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}",
    ".lx-ti:active{transform:scale(.98)}",
    ".lx-ti ha-icon{--mdc-icon-size:20px;color:var(--dim);flex-shrink:0}",
    ".lx-tt{font-size:13px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".lx-ti.done ha-icon{color:var(--green)}.lx-ti.done .lx-tt{color:var(--dim);text-decoration:line-through}",
    ".lx-tmore,.lx-tempty{font-size:12px;color:var(--dim);padding:4px 2px}",
    ".lx-seg{display:flex;gap:2px;background:var(--tile);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:3px;width:max-content}",
    ".lx-sb{font-size:13px;color:var(--dim);padding:7px 16px;border-radius:8px;cursor:pointer;-webkit-tap-highlight-color:transparent;user-select:none}",
    ".lx-sb.on{color:var(--green);background:rgba(109,158,0,.12);box-shadow:inset 0 0 0 1px var(--green);font-weight:600}",
    ".lx-cols.lx-page{display:none}.lx-cols.lx-page.on{display:flex}",
    ".lx-phone .lx-seg{width:auto}.lx-phone .lx-sb{flex:1;text-align:center}",
    ".lx-pnav{transition:transform .3s ease}",
    ".lx-dbv{flex-shrink:0}",
    ".lx-phone.lx-navhide .lx-pnav{transform:translateY(110%)}",
    ".lx-phone.lx-navhide .lx-screen{padding-bottom:28px}",
    ".lx-pgrip{position:fixed;left:50%;bottom:0;width:120px;height:22px;margin-left:-60px;z-index:14;display:none;align-items:center;justify-content:center;cursor:pointer}",
    ".lx-pgrip::after{content:'';width:56px;height:5px;border-radius:3px;background:rgba(255,255,255,.28)}",
    ".lx-phone.lx-navhide .lx-pgrip{display:flex}"
  ].join("");

  class HomeWallTabletCard extends HTMLElement {
    setConfig(config) {
      if (config && typeof config !== "object") throw new Error("Invalid configuration");
      this._demoMode = !config || !Array.isArray(config.rooms) || !config.rooms.length;
      this.config = this._demoMode ? Object.assign(demoConfig(), config && config.layout ? { layout: config.layout } : {}, config && config.language ? { language: config.language } : {}) : config;
      this.rooms = (this.config.rooms || []).filter(function (r) { return r && r.key; });
      this.ent = Object.assign({ weather: null, indoor_temp: null, outdoor_temp: null, heating: null, heating_boost: null, heating_screen: null, heating_on_states: ["heat", "on", "comfort", "Comfort"] }, this.config.entities || {});
      this._lang = SUPPORTED.indexOf(this.config.language) > -1 ? this.config.language : null;
      this._demo = this._demoMode ? demoStates() : null;
      this._built = false;
    }

    getCardSize() { return 14; }

    static getStubConfig() { return { layout: "tablet" }; }

    _useLang() {
      var l = this._lang;
      if (!l && this._hass) { var h = String((this._hass.locale && this._hass.locale.language) || this._hass.language || "en").slice(0, 2); l = SUPPORTED.indexOf(h) > -1 ? h : "en"; }
      LANG = l || "en";
    }

    _colors() {
      var c = this.config.colors || {}, out = "";
      Object.keys(COLOR_KEYS).forEach(function (k) { if (c[k] && COLOR_RE.test(String(c[k]).trim())) out += COLOR_KEYS[k] + ":" + String(c[k]).trim() + ";"; });
      return out ? "<style>:host{" + out + "}</style>" : "";
    }

    set hass(hass) {
      this._hass = hass;
      this._useLang();
      try {
        if (!this._built) { this._build(); this._built = true; this._startTick(); this._todoStart(); }
        this._render();
      } catch (e) {
        var root = this.shadowRoot || this.attachShadow({ mode: "open" });
        root.innerHTML = "<style>" + CSS + "</style><ha-card><div class=\"lx-err\">" + esc(L("error")) + ":\n" + esc(e.message) + "</div></ha-card>";
        this._built = false;
      }
    }

    connectedCallback() { if (this._built) { this._startTick(); this._todoStart(); } }
    disconnectedCallback() {
      if (this._tick) { clearInterval(this._tick); this._tick = null; }
      this._todoStop();
      if (this._navWin) { window.removeEventListener("pointerdown", this._navWin, true); this._navWin = null; }
    }

    /* ---------- to-do lists ---------- */
    _todoStart() {
      var self = this;
      if (this._demoMode) { this._todoDemo(); return; }
      if (this._todoUnsubs || !this._hass || !this._hass.connection || !this._todoCfg) return;
      this._todoUnsubs = [];
      this._todoItems = this._todoItems || {};
      var ents = {};
      Object.keys(this._todoCfg).forEach(function (tid) { ents[self._todoCfg[tid].entity] = true; });
      Object.keys(ents).forEach(function (ent) {
        var p = self._hass.connection.subscribeMessage(function (msg) {
          self._todoItems[ent] = (msg && msg.items) || [];
          self._todoRender(ent);
        }, { type: "todo/item/subscribe", entity_id: ent });
        self._todoUnsubs.push(p);
        if (p && p.catch) p.catch(function (err) { console.warn("home-walltablet-card: todo", ent, err); });
      });
    }
    _todoStop() {
      (this._todoUnsubs || []).forEach(function (p) { if (p && p.then) p.then(function (un) { try { un(); } catch (e) {} }).catch(function () {}); });
      this._todoUnsubs = null;
    }
    _todoRender(ent) {
      var self = this, root = this._root;
      if (!root) return;
      this._useLang();
      Object.keys(this._todoCfg || {}).forEach(function (tid) {
        var cfg = self._todoCfg[tid];
        if (cfg.entity !== ent) return;
        var box = root.querySelector("#" + tid);
        if (!box) return;
        var all = self._todoItems[ent] || [];
        var open = all.filter(function (it) { return it.status === "needs_action"; });
        var done = all.length - open.length;
        if (!open.length) { box.innerHTML = "<div class=\"lx-tempty\">" + esc(L("list_empty")) + (done ? " (" + esc(L("n_done", { n: done })) + ")" : "") + "</div>"; return; }
        var show = cfg.max > 0 ? open.slice(0, cfg.max) : open;
        var h = "";
        show.forEach(function (it) { h += "<div class=\"lx-ti\" role=\"button\" tabindex=\"0\" data-todo-ent=\"" + esc(ent) + "\" data-todo-uid=\"" + esc(it.uid) + "\"><ha-icon icon=\"mdi:checkbox-blank-circle-outline\"></ha-icon><span class=\"lx-tt\">" + esc(it.summary) + "</span></div>"; });
        var rest = open.length - show.length, extra = [];
        if (rest > 0) extra.push(L("n_more", { n: rest }));
        if (done) extra.push(L("n_done", { n: done }));
        if (extra.length) h += "<div class=\"lx-tmore\">" + esc(extra.join(" · ")) + "</div>";
        box.innerHTML = h;
      });
    }
    _todoDone(el) {
      if (el.classList.contains("done")) return;
      el.classList.add("done");
      var ic = el.querySelector("ha-icon");
      if (ic) ic.setAttribute("icon", "mdi:check-circle");
      if (this._demoMode) {
        var uid = el.getAttribute("data-todo-uid"), ent = el.getAttribute("data-todo-ent"), me = this;
        (this._todoItems[ent] || []).forEach(function (it) { if (it.uid === uid) it.status = "completed"; });
        setTimeout(function () { me._todoRender(ent); }, 400);
        return;
      }
      this._call("todo", "update_item", { entity_id: el.getAttribute("data-todo-ent"), item: el.getAttribute("data-todo-uid"), status: "completed" });
    }
    _todoDemo() {
      var self = this;
      this._todoItems = this._todoItems || {};
      Object.keys(this._todoCfg || {}).forEach(function (tid) {
        var ent = self._todoCfg[tid].entity;
        if (!self._todoItems[ent]) self._todoItems[ent] = DEMO_TODO.map(function (s, i) { return { uid: "d" + i, summary: s, status: "needs_action" }; });
        self._todoRender(ent);
      });
    }

    _st(id) {
      if (!id) return undefined;
      if (this._demo) return this._demo[id];
      return this._hass ? this._hass.states[id] : undefined;
    }
    _call(domain, service, data) {
      if (this._demo) { demoCall(this._demo, domain, service, data || {}); this._render(); return; }
      if (!this._hass) return;
      var p = this._hass.callService(domain, service, data || {});
      if (p && p.catch) p.catch(function (err) { console.warn("home-walltablet-card:", domain + "." + service, err); });
    }
    _more(id) {
      if (!id || this._demoMode || !ENTITY_RE.test(id)) return;
      this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: id } }));
    }
    _time() { var d = new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }

    /* ---------- building ---------- */
    _reg(item, type, roomKey, role) {
      var i = this._items.length;
      this._items.push({ cfg: item, t: type, room: roomKey, role: role || null, last: null });
      return i;
    }

    _tileHtml(item, roomKey, role) {
      var i = this._reg(item, "tile", roomKey, role);
      return "<div class=\"lx-tile\" data-i=\"" + i + "\" role=\"button\" tabindex=\"0\"><div class=\"lx-glow\"></div><div class=\"lx-ring\"><ha-icon icon=\"" + esc(item.icon || "mdi:power") + "\"></ha-icon></div><div class=\"lx-tl\">" + esc(item.label || item.entity) + "</div><div class=\"lx-tv\"></div></div>";
    }

    _statHtml(item, roomKey) {
      var i = this._reg(item, "stat", roomKey);
      return "<div class=\"lx-stat\" data-i=\"" + i + "\" role=\"button\" tabindex=\"0\"><div class=\"lx-si\"><ha-icon icon=\"" + esc(item.icon || "mdi:information-outline") + "\"></ha-icon></div><div class=\"lx-stx\"><div class=\"lx-stl\">" + esc(item.label || item.entity) + "</div><div class=\"lx-stv\">–</div></div><div class=\"lx-sd\"></div></div>";
    }

    _sectionHtml(sec, roomKey, idx) {
      var h = "";
      if (sec.title) h += "<div class=\"lx-sl\">" + esc(sec.title) + "</div>";
      var kind = sec.kind || "tiles";
      var self = this;
      if (kind === "tiles") {
        h += "<div class=\"lx-grid\" style=\"grid-template-columns:repeat(" + (sec.cols || 3) + ",minmax(0,1fr))\">";
        (sec.items || []).filter(function (it) { return !it.admin_only || !!(self._hass && self._hass.user && self._hass.user.is_admin); }).forEach(function (it) { h += self._tileHtml(it, roomKey, sec.role || (sec.count ? "devices" : null)); });
        h += "</div>";
      } else if (kind === "stats") {
        var sc = this._phone ? (sec.phone_cols || Math.min(sec.cols || 1, 2)) : (sec.cols || 1);
        h += "<div class=\"lx-sgrid\" style=\"grid-template-columns:repeat(" + sc + ",minmax(0,1fr))\">";
        (sec.items || []).forEach(function (it) { h += self._statHtml(it, roomKey); });
        h += "</div>";
      } else if (kind === "hero") {
        var i = this._reg(sec, "hero", roomKey);
        h += "<div class=\"lx-hero\" data-i=\"" + i + "\" role=\"button\" tabindex=\"0\"><div class=\"lx-ring\"><ha-icon icon=\"" + esc(sec.icon || "mdi:radiator") + "\"></ha-icon></div><div><div class=\"lx-hl\">" + esc(sec.label || L("mode_now")) + "</div><div class=\"lx-hv\">–</div><div class=\"lx-hs\"></div></div>" + (sec.right_entity ? "<div class=\"lx-hr\"><div class=\"lx-hl\">" + esc(sec.right_label || "") + "</div><div class=\"lx-hrv\">–</div></div>" : "") + "</div>";
      } else if (kind === "card" && sec.card && typeof sec.card === "object") {
        var cid = "lx-card-" + roomKey + "-" + idx;
        this._cardCfg[cid] = sec.card;
        h += "<div class=\"lx-embed" + (sec.panel === false ? "" : " panel") + "\" id=\"" + cid + "\" data-screen=\"" + esc(roomKey) + "\"></div>";
      } else if (kind === "note") {
        h += "<p class=\"lx-note\">" + esc(sec.text || "") + "</p>";
      } else if (kind === "todo") {
        var tid = "lx-todo-" + roomKey + "-" + idx;
        this._todoCfg = this._todoCfg || {};
        this._todoCfg[tid] = { entity: sec.entity || "todo.shopping_list", max: this._phone ? (sec.phone_max_items || 0) : (sec.max_items || 8) };
        h += "<div class=\"lx-todo\" id=\"" + tid + "\"><div class=\"lx-tempty\">" + esc(L("loading")) + "</div></div>";
      }
      return h;
    }

    _head(title, key) {
      return "<div class=\"lx-head\"><h1 class=\"lx-title\">" + esc(title) + "</h1><span class=\"lx-clock\" data-clock=\"1\">&nbsp;</span></div>";
    }

    _colsHtml(sections, room, base, extraCls, rightWidth) {
      var self = this, left = "", right = "";
      (sections || []).forEach(function (sec, idx) {
        var html = self._sectionHtml(sec, room.key, base + idx);
        if (sec.col === "right") right += html; else left += html;
      });
      var h = "<div class=\"lx-cols" + (extraCls || "") + "\"><div class=\"lx-col left\">" + left + "</div>";
      if (right) h += "<div class=\"lx-col right\" style=\"width:" + (rightWidth || room.right_width || 380) + "px\">" + right + "</div>";
      return h + "</div>";
    }

    _roomScreen(room) {
      var self = this;
      var h = this._head(room.label, room.key);
      if (room.pages && room.pages.length) {
        this._page = this._page || {};
        if (this._page[room.key] == null) this._page[room.key] = 0;
        var cur = this._page[room.key];
        h += "<div class=\"lx-seg\" role=\"tablist\">" + room.pages.map(function (pg, pi) {
          return "<span class=\"lx-sb" + (pi === cur ? " on" : "") + "\" role=\"tab\" tabindex=\"0\" data-page=\"" + esc(room.key) + "|" + pi + "\">" + esc(pg.label || L("page", { n: pi + 1 })) + "</span>";
        }).join("") + "</div>";
        h += "<div class=\"lx-chips\" id=\"lx-chips-" + esc(room.key) + "\"></div>";
        room.pages.forEach(function (pg, pi) {
          h += self._colsHtml(pg.sections, room, (pi + 1) * 100, " lx-page" + (pi === cur ? " on" : "") + "\" data-room=\"" + esc(room.key) + "\" data-pi=\"" + pi, pg.right_width);
        });
        return h;
      }
      h += "<div class=\"lx-chips\" id=\"lx-chips-" + esc(room.key) + "\"></div>";
      h += this._colsHtml(room.sections, room, 0, "", room.right_width);
      return h;
    }

    _setPage(roomKey, pi) {
      this._page = this._page || {};
      this._page[roomKey] = pi;
      this._root.querySelectorAll("[data-page]").forEach(function (el) {
        var p = el.getAttribute("data-page").split("|");
        if (p[0] === roomKey) el.classList.toggle("on", parseInt(p[1], 10) === pi);
      });
      this._root.querySelectorAll(".lx-page[data-room=\"" + roomKey + "\"]").forEach(function (el) {
        el.classList.toggle("on", parseInt(el.getAttribute("data-pi"), 10) === pi);
      });
      this._mountCards(roomKey);
    }

    _wxBar(phone) {
      var e = this.ent, parts = [], div = phone ? "" : "<span class=\"lx-wdiv\"></span>";
      if (e.weather) parts.push("<div class=\"lx-click\" data-more=\"" + esc(e.weather) + "\" style=\"display:flex;align-items:center;gap:" + (phone ? 8 : 12) + "px\"><ha-icon class=\"lx-wi\" id=\"lx-wx-i\" icon=\"mdi:weather-partly-cloudy\"></ha-icon><div><div class=\"lx-wv big\" id=\"lx-wx-t\">–</div><div class=\"lx-wc\" id=\"lx-wx-c\"" + (phone ? " style=\"font-size:10px\"" : "") + ">&nbsp;</div></div></div>");
      if (e.indoor_temp) parts.push("<div class=\"lx-click\" data-more=\"" + esc(e.indoor_temp) + "\"><div class=\"lx-wl\">" + esc(L("indoor")) + "</div><div class=\"lx-wv\" id=\"lx-wx-in\">–</div></div>");
      if (e.outdoor_temp) parts.push("<div class=\"lx-click\" data-more=\"" + esc(e.outdoor_temp) + "\"><div class=\"lx-wl\">" + esc(L("outdoor")) + "</div><div class=\"lx-wv\" id=\"lx-wx-out\">–</div></div>");
      if (e.heating && !phone) parts.push("<div class=\"lx-click\" " + (e.heating_screen ? "data-go=\"" + esc(e.heating_screen) + "\"" : "data-more=\"" + esc(e.heating) + "\"") + "><div class=\"lx-wl\">" + esc(L("heating")) + "</div><div class=\"lx-wv\" id=\"lx-wx-heat\">–</div></div>");
      var lights = "<div" + (phone ? "" : " style=\"text-align:right\"") + "><div class=\"lx-wl\">" + esc(L(phone ? "lights" : "lights_on_l")) + "</div><div class=\"lx-wv\" id=\"lx-wx-lights\">–</div></div>";
      if (phone) return "<div class=\"lx-pwx\">" + parts.join("") + lights + "</div>";
      return "<div class=\"lx-wx\">" + parts.join(div) + "<span style=\"flex:1\"></span>" + lights + "</div>";
    }

    _attnHtml() {
      return "<div class=\"lx-attn ok\" id=\"lx-attn\"><ha-icon id=\"lx-attn-i\" icon=\"mdi:check-circle-outline\"></ha-icon><span class=\"lx-at\" id=\"lx-attn-t\">" + esc(L("all_ok")) + "</span><div class=\"lx-ac\" id=\"lx-attn-c\"></div></div>";
    }

    _homeScreen() {
      var home = this.config.home || {}, self = this;
      var h = this._head(home.title || L("welcome"), "home");
      h += this._attnHtml();
      h += this._wxBar(false);
      h += "<div class=\"lx-cols\">";
      if (home.card && typeof home.card === "object") {
        this._cardCfg["lx-card-home"] = home.card;
        h += "<div class=\"lx-embed panel\" id=\"lx-card-home\" data-screen=\"home\" style=\"width:" + (Number(home.card_width) || 400) + "px;flex-shrink:0\"></div>";
      }
      h += "<div class=\"lx-col left\">";
      if (home.status) {
        h += "<div class=\"lx-sl\">" + esc(home.status_title || L("status_now")) + "</div><div class=\"lx-sgrid\" style=\"grid-template-columns:repeat(3,minmax(0,1fr))\">";
        home.status.forEach(function (it) { h += self._statHtml(it, "home"); });
        h += "</div>";
      }
      if (home.today) {
        h += "<div class=\"lx-sl\">" + esc(home.today_title || L("today")) + "</div><div class=\"lx-sgrid\" style=\"grid-template-columns:repeat(" + Math.min(home.today.length, 4) + ",minmax(0,1fr))\">";
        home.today.forEach(function (it) { h += self._statHtml(it, "home"); });
        h += "</div>";
      }
      if (home.quick && home.quick.length) {
        h += "<div class=\"lx-sl\">" + esc(home.quick_title || L("quick")) + "</div><div class=\"lx-grid\" style=\"grid-template-columns:repeat(" + (home.quick_cols || Math.min(home.quick.length, 5)) + ",minmax(0,1fr))\">";
        home.quick.forEach(function (it) { h += self._tileHtml(it, "home"); });
        h += "</div>";
      }
      h += "</div></div>";
      return h;
    }

    _doorbellHtml() {
      var db = this.config.doorbell;
      if (!db || !db.visitor) return "";
      var self = this;
      var title = db.title || L("db_title");
      var h = "<div class=\"lx-db\" id=\"lx-db\"><div class=\"lx-dbp\" role=\"dialog\" aria-label=\"" + esc(title) + "\">";
      h += "<div class=\"lx-dbh\"><span class=\"lx-dbdot\"></span><div><div class=\"lx-dbt\">" + esc(title) + "</div><div class=\"lx-dbs\" id=\"lx-dbs\">&nbsp;</div></div><div class=\"lx-x\" data-db=\"close\" role=\"button\" tabindex=\"0\" aria-label=\"" + esc(L("close")) + "\"><ha-icon icon=\"mdi:close\"></ha-icon></div></div>";
      h += "<div class=\"lx-dbv\" id=\"lx-dbv\"><span class=\"lx-dbtag top\">" + esc(L("live")) + "</span><span class=\"lx-dbtag bot\" id=\"lx-dbcd\"></span></div>";
      h += "<div class=\"lx-grid\" style=\"grid-template-columns:repeat(4,minmax(0,1fr))\">";
      if (db.camera) h += self._tileHtml({ entity: db.camera, label: L("talk"), icon: "mdi:microphone", action: db.talk_navigate ? "navigate" : "more", path: db.talk_navigate, static: true, sub: db.talk_sub || L("talk_sub") }, "db");
      if (db.garage) h += self._tileHtml({ entity: db.garage, label: db.garage_label || L("garage"), icon: "mdi:garage", active_entity: db.garage_state, active_state: db.garage_open_state || ["open", "opening", "on"], on_text: L("open"), off_text: L("closed"), confirm: true }, "db");
      if (db.lock && db.lock_control === true) h += self._tileHtml({ entity: db.lock, label: L("open_door"), icon: "mdi:lock-open-variant", action: "unlock", confirm: true, format_lock: true }, "db");
      else if (db.lock) h += self._tileHtml({ entity: db.lock, label: L("open_door"), icon: "mdi:lock-outline", action: "more", format_lock: true, readonly: true }, "db");
      else h += "<div class=\"lx-tile disabled\" aria-disabled=\"true\"><div class=\"lx-ring\"><ha-icon icon=\"mdi:lock-outline\"></ha-icon></div><div class=\"lx-tl\" style=\"color:var(--dim)\">" + esc(L("open_door")) + "</div><div class=\"lx-tv\">" + esc(L("no_lock")) + "</div></div>";
      if (db.silence && db.silence.length) h += self._tileHtml({ label: L("silence"), icon: "mdi:volume-off", action: "silence", static: true, sub: L("silence_sub"), entities: db.silence }, "db");
      h += "</div>";
      if (db.replies && db.replies.length && db.reply_entity) {
        h += "<div class=\"lx-sl\">" + esc(db.replies_title || L("replies")) + "</div><div class=\"lx-rep\">";
        db.replies.forEach(function (r, i) { h += "<button type=\"button\" class=\"lx-repb\" data-reply=\"" + i + "\">" + esc(r.label) + "</button>"; });
        h += "</div>";
      }
      h += "</div></div>";
      return h;
    }

    _build() {
      this._cardCfg = {};
      if (this.config.layout === "phone") { this._phone = true; this._buildPhone(); return; }
      var self = this;
      this._items = [];
      var root = this.shadowRoot || this.attachShadow({ mode: "open" });
      var height = typeof this.config.height === "string" && /^[\w\s().%+\-*\/,]+$/.test(this.config.height) ? this.config.height : "calc(100vh - var(--header-height, 0px))";

      var rail = "<nav class=\"lx-rail\" aria-label=\"" + esc(L("tabs")) + "\">";
      var nav = [{ key: "home", icon: "mdi:home-heart", label: (this.config.home || {}).nav_label || L("overview") }].concat(this.rooms.map(function (r) { return { key: r.key, icon: r.icon, label: r.rail_label || r.label }; }));
      nav.forEach(function (r) {
        rail += "<div class=\"lx-rb\" data-go=\"" + esc(r.key) + "\" role=\"button\" tabindex=\"0\" aria-label=\"" + esc(r.label) + "\"><ha-icon icon=\"" + esc(r.icon || "mdi:circle-outline") + "\"></ha-icon><span class=\"lx-rl\">" + esc(r.label) + "</span><span class=\"lx-badge\" id=\"lx-badge-" + esc(r.key) + "\"></span><span class=\"lx-wdot\" id=\"lx-wdot-" + esc(r.key) + "\"></span></div>";
      });
      rail += "</nav>";

      var screens = "<div class=\"lx-content\"><div class=\"lx-screen active\" data-panel=\"home\">" + this._homeScreen() + "</div>";
      this.rooms.forEach(function (room) { screens += "<div class=\"lx-screen\" data-panel=\"" + esc(room.key) + "\">" + self._roomScreen(room) + "</div>"; });
      screens += "</div>";

      root.innerHTML = "<style>" + CSS + "</style>" + this._colors() + "<ha-card style=\"height:" + esc(height) + "\"><div class=\"lx-frame\">" + rail + screens + "</div>" + this._doorbellHtml() + this._demoNote() + "</ha-card>";
      this._root = root;
      this._wire();
      this._goto("home");
    }

    _demoNote() { return this._demoMode ? "<div class=\"lx-demo\">" + esc(L("demo")) + "</div>" : ""; }

    _navWake() {
      var sec = Number(this.config.phone_nav_autohide);
      if (!this._phone || !sec || !this._root) return;
      var card = this._root.querySelector("ha-card");
      if (!card) return;
      card.classList.remove("lx-navhide");
      clearTimeout(this._navT);
      this._navT = setTimeout(function () { card.classList.add("lx-navhide"); }, sec * 1000);
    }

    _navKeys() {
      var keys = Array.isArray(this.config.phone_nav) ? this.config.phone_nav.filter(function (k) { return typeof k === "string"; }) : ["home", "rooms"];
      return keys.length ? keys : ["home", "rooms"];
    }

    _buildPhone() {
      var self = this;
      this._items = [];
      var root = this.shadowRoot || this.attachShadow({ mode: "open" });
      var nav = this._navKeys();
      var byKey = {};
      this.rooms.forEach(function (r) { byKey[r.key] = r; });
      var defs = { home: { icon: "mdi:home-heart", label: (this.config.home || {}).nav_label || L("overview") }, rooms: { icon: "mdi:sofa", label: this.config.rooms_label || L("rooms") } };
      var navHtml = "<nav class=\"lx-pnav\" style=\"--n:" + nav.length + "\" aria-label=\"" + esc(L("tabs")) + "\">";
      nav.forEach(function (k) {
        var d = defs[k] || (byKey[k] ? { icon: byKey[k].icon, label: byKey[k].nav_label || byKey[k].rail_label || byKey[k].label } : { icon: "mdi:circle-outline", label: k });
        navHtml += "<div class=\"lx-rb\" data-go=\"" + esc(k) + "\" role=\"button\" tabindex=\"0\" aria-label=\"" + esc(d.label) + "\"><ha-icon icon=\"" + esc(d.icon) + "\"></ha-icon><span class=\"lx-rl\">" + esc(d.label) + "</span><span class=\"lx-badge\" id=\"lx-badge-" + esc(k) + "\"></span><span class=\"lx-wdot\" id=\"lx-wdot-" + esc(k) + "\"></span></div>";
      });
      navHtml += "</nav>";
      var screens = "<div class=\"lx-pscreens\"><div class=\"lx-screen active\" data-panel=\"home\">" + this._phoneHome() + "</div>";
      screens += "<div class=\"lx-screen\" data-panel=\"rooms\">" + this._phoneRooms(nav) + "</div>";
      this.rooms.forEach(function (room) {
        var back = nav.indexOf(room.key) === -1 ? "<div class=\"lx-back\" data-go=\"rooms\" role=\"button\" tabindex=\"0\"><ha-icon icon=\"mdi:chevron-left\" style=\"--mdc-icon-size:18px\"></ha-icon>" + esc(self.config.rooms_label || L("rooms")) + "</div>" : "";
        screens += "<div class=\"lx-screen\" data-panel=\"" + esc(room.key) + "\">" + back + self._roomScreen(room) + "</div>";
      });
      screens += "</div>";
      var grip = this.config.phone_nav_autohide ? "<div class=\"lx-pgrip\" role=\"button\" aria-label=\"" + esc(L("show_menu")) + "\"></div>" : "";
      root.innerHTML = "<style>" + CSS + "</style>" + this._colors() + "<ha-card class=\"lx-phone\">" + screens + navHtml + grip + this._doorbellHtml() + this._demoNote() + "</ha-card>";
      this._root = root;
      this._wire();
      this._goto("home");
      this._navWake();
      if (this.config.phone_nav_autohide && !this._navWin) { var me = this; this._navWin = function () { me._navWake(); }; window.addEventListener("pointerdown", this._navWin, true); }
    }

    _phoneHome() {
      var home = this.config.home || {}, self = this;
      var h = this._head(home.title || L("welcome"), "home");
      h += this._attnHtml();
      h += this._wxBar(true);
      var st = home.phone_status || home.status || [];
      if (st.length) {
        h += "<div class=\"lx-sl\">" + esc(home.status_title || L("status_now")) + "</div><div class=\"lx-sgrid\" style=\"grid-template-columns:repeat(2,minmax(0,1fr))\">";
        st.forEach(function (it) { h += self._statHtml(it, "home"); });
        h += "</div>";
      }
      if (home.quick && home.quick.length) {
        h += "<div class=\"lx-sl\">" + esc(home.quick_title || L("quick")) + "</div><div class=\"lx-grid\">";
        home.quick.forEach(function (it) { h += self._tileHtml(it, "home"); });
        h += "</div>";
      }
      (home.blocks || []).forEach(function (b) {
        if (!b || !(b.items || []).length) return;
        h += "<div class=\"lx-sl\">" + esc(b.title || "") + "</div><div class=\"lx-grid\">";
        b.items.forEach(function (it) { h += self._tileHtml(it, "home"); });
        h += "</div>";
      });
      return h;
    }

    _phoneRooms(nav) {
      var h = this._head(this.config.rooms_label || L("rooms"), "rooms"), groups = [], seen = {};
      this.rooms.forEach(function (r) {
        if (nav.indexOf(r.key) > -1) return;
        var g = r.group || L("home_group");
        if (!seen[g]) { seen[g] = []; groups.push(g); }
        seen[g].push(r);
      });
      groups.forEach(function (g) {
        h += "<div class=\"lx-sl\">" + esc(g) + "</div><div class=\"lx-sgrid\" style=\"grid-template-columns:minmax(0,1fr)\">";
        seen[g].forEach(function (r) {
          h += "<div class=\"lx-row\" id=\"lx-row-" + esc(r.key) + "\" data-go=\"" + esc(r.key) + "\" role=\"button\" tabindex=\"0\"><div class=\"lx-ring\"><ha-icon icon=\"" + esc(r.icon || "mdi:circle-outline") + "\"></ha-icon></div><div class=\"lx-rtx\"><span class=\"lx-rn\">" + esc(r.label) + "</span><span class=\"lx-rst\" id=\"lx-rst-" + esc(r.key) + "\">&nbsp;</span></div><span class=\"lx-rbadge\" id=\"lx-rbadge-" + esc(r.key) + "\"></span><span class=\"lx-rwarn\" id=\"lx-rwarn-" + esc(r.key) + "\"></span><ha-icon class=\"lx-chev\" icon=\"mdi:chevron-right\"></ha-icon></div>";
        });
        h += "</div>";
      });
      return h;
    }

    _wire() {
      var self = this, root = this._root;
      root.addEventListener("click", function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var pg = t.closest("[data-page]");
        if (pg) { var pp = pg.getAttribute("data-page").split("|"); self._setPage(pp[0], parseInt(pp[1], 10)); return; }
        var go = t.closest("[data-go]");
        if (go) { self._goto(go.getAttribute("data-go")); return; }
        var db = t.closest("[data-db]");
        if (db) { if (db.getAttribute("data-db") === "close") self._closeDb(); return; }
        if (t.closest(".lx-pgrip")) { self._navWake(); return; }
        var rep = t.closest("[data-reply]");
        if (rep) { self._reply(parseInt(rep.getAttribute("data-reply"), 10), rep); return; }
        var more = t.closest("[data-more]");
        if (more) { self._more(more.getAttribute("data-more")); return; }
        var tdi = t.closest("[data-todo-uid]");
        if (tdi) { self._todoDone(tdi); return; }
        var el = t.closest("[data-i]");
        if (el) {
          if (self._held) { self._held = false; return; }
          self._tap(parseInt(el.getAttribute("data-i"), 10), el);
        }
      });
      root.addEventListener("keydown", function (ev) {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        var t = ev.target;
        if (t && t.closest && (t.closest("[data-i]") || t.closest("[data-go]") || t.closest("[data-page]") || t.closest("[data-todo-uid]") || t.closest("[data-db]"))) { ev.preventDefault(); t.click(); }
      });
      root.addEventListener("pointerdown", function (ev) {
        self._navWake();
        var t = ev.target && ev.target.closest ? ev.target.closest(".lx-tile[data-i]") : null;
        if (!t) return;
        self._held = false;
        clearTimeout(self._holdT);
        self._holdT = setTimeout(function () {
          var it = self._items[parseInt(t.getAttribute("data-i"), 10)];
          if (!it || !it.cfg) return;
          var c = it.cfg, id = c.more_entity || c.state_entity || c.entity;
          if (id && id.indexOf("script.") !== 0) { self._held = true; self._more(id); }
        }, 600);
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (n) { root.addEventListener(n, function () { clearTimeout(self._holdT); }); });
      if (self._phone && self.config.phone_swipe) {
        var sx = null, sy = 0, st = 0;
        root.addEventListener("touchstart", function (ev) { if (ev.touches.length !== 1 || self._dbOpen) { sx = null; return; } sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; st = Date.now(); }, { passive: true });
        root.addEventListener("touchend", function (ev) {
          if (sx == null || !ev.changedTouches || !ev.changedTouches.length) return;
          var t = ev.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
          if (Date.now() - st > 800 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
          clearTimeout(self._holdT);
          var keys = self._navKeys(), cur = keys.indexOf(self._current); if (cur < 0) cur = 0;
          self._goto(keys[(cur + (dx < 0 ? 1 : -1) + keys.length) % keys.length]);
        }, { passive: true });
      }
    }

    _goto(key) {
      if (!this._root.querySelector(".lx-screen[data-panel=\"" + key + "\"]")) return;
      this._current = key;
      this._root.querySelectorAll(".lx-screen").forEach(function (el) { el.classList.toggle("active", el.getAttribute("data-panel") === key); });
      var navKey = key;
      if (this._phone && key !== "home" && this._navKeys().indexOf(key) === -1) navKey = "rooms";
      this._root.querySelectorAll(".lx-rb").forEach(function (el) { el.classList.toggle("active", el.getAttribute("data-go") === navKey); });
      if (this._phone && this._built) { try { window.scrollTo(0, 0); } catch (e) {} }
      this._mountCards(key);
    }

    /* ---------- embedded Home Assistant cards (kind: card) ---------- */
    _mountCards(key) {
      var self = this;
      if (!this._root || !this._cardCfg) return;
      this._root.querySelectorAll(".lx-embed[data-screen=\"" + key + "\"]").forEach(function (slot) {
        if (slot.firstChild || slot._loading) return;
        var pageEl = slot.closest(".lx-page");
        if (pageEl && !pageEl.classList.contains("on")) return;
        var cfg = self._cardCfg[slot.id];
        if (!cfg || !window.loadCardHelpers) return;
        slot._loading = true;
        window.loadCardHelpers().then(function (helpers) {
          var el = helpers.createCardElement(cfg);
          el.hass = self._hass;
          slot.appendChild(el);
        }).catch(function (err) {
          slot.innerHTML = "<p class=\"lx-note\">" + esc(L("card_missing", { x: (cfg.type || "?") })) + "</p>";
          console.warn("home-walltablet-card: card", err);
        });
      });
    }

    /* ---------- actions ---------- */
    _tap(i, el) {
      var it = this._items[i];
      if (!it) return;
      var c = it.cfg, self = this;
      if (it.t === "stat") {
        if (c.goto) { this._goto(c.goto); return; }
        this._more(c.more_entity || c.entity);
        return;
      }
      if (it.t === "hero") { this._more(c.entity); return; }
      this._useLang();
      if (c.confirm && !it.armed) {
        it.armed = true; it.last = null;
        el.classList.add("confirm");
        var tv = el.querySelector(".lx-tv");
        if (tv) tv.textContent = L("tap_again");
        clearTimeout(it.armT);
        it.armT = setTimeout(function () { it.armed = false; it.last = null; el.classList.remove("confirm"); self._render(); }, 3000);
        return;
      }
      if (it.armed) { it.armed = false; clearTimeout(it.armT); el.classList.remove("confirm"); it.last = null; }
      if (c.action === "more") { this._more(c.more_entity || c.entity); return; }
      if (c.action === "assist") {
        this.dispatchEvent(new CustomEvent("hass-action", { bubbles: true, composed: true, detail: { config: { tap_action: { action: "assist", pipeline_id: c.pipeline_id || "preferred", start_listening: c.start_listening !== false } }, action: "tap" } }));
        return;
      }
      if (c.action === "silence") {
        (c.entities || []).forEach(function (mp) { self._call("media_player", "media_stop", { entity_id: mp }); });
        return;
      }
      if (c.action === "unlock") {
        /* Only reachable for a doorbell lock with lock_control: true, and only after a second tap. */
        if (it.room === "db" && (this.config.doorbell || {}).lock_control === true && c.entity === this.config.doorbell.lock) this._call("lock", "unlock", { entity_id: c.entity });
        return;
      }
      if (c.action === "navigate" && safePath(c.path)) {
        if (it.room === "db") this._closeDb();
        if (this._demoMode) return;
        history.pushState(null, "", safePath(c.path));
        window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
        return;
      }
      if (c.on_script || c.off_script) {
        var on = this._evTile(c).state === "on";
        var sc = on ? c.off_script : c.on_script;
        if (sc) this._call("script", "turn_on", { entity_id: sc });
        return;
      }
      var id = c.entity;
      if (!id || !ENTITY_RE.test(id)) return;
      var d = id.split(".")[0];
      if (d === "switch" || d === "light" || d === "input_boolean" || d === "fan" || d === "media_player" || d === "cover" || d === "automation") this._call(d, "toggle", { entity_id: id });
      else if (d === "script") this._call("script", "turn_on", { entity_id: id });
      else if (d === "input_button" || d === "button") this._call(d, "press", { entity_id: id });
      else if (d === "scene") this._call("scene", "turn_on", { entity_id: id });
      else this._more(id);
    }

    _reply(i, el) {
      var db = this.config.doorbell || {}, r = (db.replies || [])[i];
      if (!r || !db.reply_entity) return;
      this._call("select", "select_option", { entity_id: db.reply_entity, option: r.option });
      el.classList.add("sent");
      setTimeout(function () { el.classList.remove("sent"); }, 2500);
    }

    /* ---------- states ---------- */
    _evTile(c) {
      if (c.static) return { state: "off", value: c.sub || "" };
      if (c.format_lock) {
        var lk = this._st(c.entity);
        if (!lk || lk.state === "unavailable") return { state: "warn", value: L("unavailable") };
        var lmap = { locked: [L("locked"), "ok"], unlocked: [L("unlocked"), "warn"], open: [L("open"), "warn"], jammed: [L("jammed"), "warn"], locking: [L("busy"), "on"], unlocking: [L("busy"), "on"], opening: [L("busy"), "on"] };
        var lm = lmap[lk.state] || [lk.state, "off"];
        return { state: lm[1], value: lm[0] + (c.readonly ? " · " + L("lock_readonly") : "") };
      }
      if (c.active_entity) {
        var a = this._st(c.active_entity);
        if (!a || a.state === "unavailable") return { state: "warn", value: L("unavailable") };
        var act = inList(c.active_state == null ? "on" : c.active_state, a.state);
        return { state: act ? "on" : "off", value: act ? (c.on_text || L("active")) : (c.off_text || "") };
      }
      var se = c.state_entity || c.entity;
      var s = this._st(se);
      if (!s) return { state: "warn", value: L("not_found") };
      if (s.state === "unavailable") return { state: "warn", value: L("unavailable") };
      var d = se.split(".")[0];
      if (d === "script" || d === "input_button" || d === "button" || d === "scene") return { state: s.state === "on" ? "on" : "off", value: s.state === "on" ? L("busy") : (c.sub || "") };
      if (d === "input_text") return { state: "off", value: c.sub || s.state };
      if (d === "media_player") {
        var mm = { playing: L("playing"), paused: L("paused"), on: L("on"), idle: L("standby"), standby: L("standby"), off: L("off"), buffering: L("buffering"), unknown: L("unknown") };
        var mon = s.state === "playing" || s.state === "on";
        return { state: mon ? "on" : "off", value: mm[s.state] || s.state };
      }
      if (s.state === "unknown") return { state: "off", value: L("unknown") };
      var on = ACTIVE.indexOf(s.state) > -1;
      var v = on ? (c.on_text || L("on")) : (c.off_text || L("off"));
      if (on && s.attributes && s.attributes.brightness && !c.on_text) v = L("on_pct", { n: Math.round(s.attributes.brightness / 2.55) });
      return { state: on ? "on" : "off", value: v };
    }

    _evStat(c) {
      var s = this._st(c.entity);
      if (!s) return { state: "warn", value: L("not_found") };
      if (s.state === "unavailable") return { state: "warn", value: L("unavailable") };
      if (s.state === "unknown") return { state: "warn", value: L("unknown") };
      var f = c.format;
      var a = s.attributes || {};
      if (!f) {
        var d = c.entity.split(".")[0];
        if (d === "climate") f = "climate";
        else if (d === "alarm_control_panel") f = "alarm";
        else if (d === "todo") f = "todo";
        else if (d === "timer") f = "timer";
        else if (d === "lock") f = "lock";
        else if (d === "binary_sensor") f = (a.device_class === "motion" || a.device_class === "occupancy" || a.device_class === "presence") ? "motion" : "door";
        else if (d === "switch" || d === "input_boolean" || d === "light") f = "onoff";
        else f = isNaN(parseFloat(s.state)) ? "text" : "number";
      }
      var r;
      switch (f) {
        case "door": r = s.state === "on" ? { state: "warn", value: c.on_text || L("open") } : { state: "ok", value: c.off_text || L("closed") }; break;
        case "motion": r = s.state === "on" ? { state: "on", value: c.on_text || L("motion") } : { state: "ok", value: c.off_text || L("quiet") }; break;
        case "alarm": var m = ALARM[s.state] || [s.state, "ok"]; r = { state: m[1], value: L(m[0]) }; break;
        case "lock": r = s.state === "locked" ? { state: "ok", value: L("locked") } : s.state === "unlocked" || s.state === "open" ? { state: "warn", value: L("unlocked") } : { state: "off", value: s.state }; break;
        case "climate":
          if (s.state === "off") r = { state: "off", value: c.off_text || L("off") };
          else r = { state: "ok", value: (a.current_temperature != null ? deg(a.current_temperature) + " → " : "") + (a.temperature != null ? deg(a.temperature) : s.state) };
          break;
        case "onoff": r = ACTIVE.indexOf(s.state) > -1 ? { state: "on", value: c.on_text || L("on") } : { state: "off", value: c.off_text || L("off") }; break;
        case "timer": r = s.state === "active" ? { state: "on", value: c.on_text || L("active") } : { state: "off", value: c.off_text || L("not_active") }; break;
        case "todo": var n = parseInt(s.state, 10) || 0; r = n > 0 ? { state: "ok", value: L("n_on_list", { n: n }) } : { state: "off", value: L("list_empty") }; break;
        case "temp": r = { state: "ok", value: deg(s.state) }; break;
        case "number":
          var v = parseFloat(s.state), unit = c.unit != null ? c.unit : (a.unit_of_measurement || "");
          if (c.kw && Math.abs(v) >= 1000) { v = v / 1000; unit = "kW"; }
          var dec = c.decimals != null ? c.decimals : (Math.abs(v) >= 100 ? 0 : 1);
          var st = "ok";
          if (c.on_above != null && v > c.on_above) st = "on";
          if (c.off_below != null && v < c.off_below) st = "off";
          if (c.warn_above != null && v > c.warn_above) st = "warn";
          if (c.warn_below != null && v < c.warn_below) st = "warn";
          if (c.state) st = c.state;
          r = { state: st, value: (c.prefix || "") + fmt(v, dec) + (unit ? " " + unit : "") };
          break;
        default: r = { state: c.state || "ok", value: (c.prefix || "") + s.state };
      }
      if (c.map && c.map[s.state]) { var mp = [].concat(c.map[s.state]); r = { state: mp[1] || r.state, value: mp[0] || r.value }; }
      if (inList(c.on_states, s.state)) r.state = "on";
      if (inList(c.off_states, s.state)) r.state = "off";
      if (inList(c.warn_states, s.state)) r.state = "warn";
      return r;
    }

    _evHero(c) {
      var s = this._st(c.entity), b = this._st(c.boost_entity), m = this._st(c.sub_entity), rr = this._st(c.right_entity);
      var boost = !!b && b.state === "active";
      var on = boost || (!!s && inList(c.on_states, s.state));
      var sub = "";
      if (m) sub = (c.sub_prefix || "") + m.state + (c.sub_suffix && c.sub_suffix[m.state] ? " · " + c.sub_suffix[m.state] : "");
      var right = rr ? ((c.right_map && c.right_map[rr.state]) || (rr.state === "unavailable" ? L("unavailable") : rr.state)) : "";
      if (rr && !(c.right_map && c.right_map[rr.state]) && !isNaN(parseFloat(rr.state))) right = fmt(parseFloat(rr.state), 1) + (rr.attributes && rr.attributes.unit_of_measurement ? " " + rr.attributes.unit_of_measurement : "");
      var val = s ? ((c.map && c.map[s.state]) || s.state) : "–";
      return { state: on ? "on" : "off", value: boost ? L("boost") : val, sub: sub, right: right };
    }

    _ev(it) {
      if (it.t === "tile") return this._evTile(it.cfg);
      if (it.t === "hero") return this._evHero(it.cfg);
      return this._evStat(it.cfg);
    }

    /* ---------- rendering ---------- */
    _render() {
      if (!this._built && !this._root) return;
      var self = this, root = this._root;
      var roomOn = {}, roomWarn = {}, lightsOn = [], roomLights = {}, roomDevices = {};

      root.querySelectorAll("[data-i]").forEach(function (el) {
        var i = parseInt(el.getAttribute("data-i"), 10), it = self._items[i];
        if (!it) return;
        if (it.cfg.show_if_any_on) el.style.display = it.cfg.show_if_any_on.some(function (id) { var x = self._st(id); return !!x && x.state === "on"; }) ? "" : "none";
        var r = self._ev(it);
        if (it.room !== "db") {
          if (r.state === "warn") roomWarn[it.room] = (roomWarn[it.room] || 0) + 1;
          if (it.t === "tile" && it.role && r.state === "on") {
            roomOn[it.room] = (roomOn[it.room] || 0) + 1;
            if (it.role === "lights") { lightsOn.push(it.cfg.short || it.cfg.label); (roomLights[it.room] = roomLights[it.room] || []).push(it.cfg.label); }
            else (roomDevices[it.room] = roomDevices[it.room] || []).push(it.cfg.label);
          }
        }
        if (it.armed) return;
        var key = r.state + "|" + r.value + "|" + (r.sub || "") + "|" + (r.right || "");
        if (it.last === key) return;
        it.last = key;
        el.classList.remove("on", "off", "warn", "ok");
        el.classList.add(r.state);
        if (it.t === "tile") { var tv = el.querySelector(".lx-tv"); if (tv) tv.textContent = r.value; }
        else if (it.t === "stat") { var sv = el.querySelector(".lx-stv"); if (sv) sv.textContent = r.value; }
        else if (it.t === "hero") {
          el.querySelector(".lx-hv").textContent = r.value;
          el.querySelector(".lx-hs").textContent = r.sub;
          var hr = el.querySelector(".lx-hrv"); if (hr) hr.textContent = r.right;
        }
      });

      /* badges in the navigation */
      var nav = this._phone ? this._navKeys() : [];
      var kOn = 0, kWarn = 0;
      ["home"].concat(this.rooms.map(function (r) { return r.key; })).forEach(function (k) {
        if (self._phone && k !== "home" && nav.indexOf(k) === -1) { kOn += roomOn[k] || 0; kWarn += roomWarn[k] || 0; }
        var b = root.getElementById("lx-badge-" + k), w = root.getElementById("lx-wdot-" + k);
        if (b) { var n = k === "home" ? 0 : (roomOn[k] || 0); b.textContent = String(n); b.classList.toggle("show", n > 0); }
        if (w) w.classList.toggle("show", k !== "home" && (roomWarn[k] || 0) > 0);
      });

      if (this._phone) {
        var kb = root.getElementById("lx-badge-rooms"), kw = root.getElementById("lx-wdot-rooms");
        if (kb) { kb.textContent = String(kOn); kb.classList.toggle("show", kOn > 0); }
        if (kw) kw.classList.toggle("show", kWarn > 0);
      }

      /* chips per room, and the room list on the phone */
      this.rooms.forEach(function (room) {
        var objs = (room.chips || []).map(function (ch) { return self._chip(ch, room.key, roomLights, roomDevices, roomWarn); }).filter(Boolean);
        var box = root.getElementById("lx-chips-" + room.key);
        if (box) {
          var html = objs.map(function (o) { return "<span class=\"lx-chip " + o.cls + "\"><span class=\"lx-cd\"></span>" + esc(o.text) + "</span>"; }).join("");
          if (box._html !== html) { box._html = html; box.innerHTML = html; }
        }
        var row = root.getElementById("lx-row-" + room.key);
        if (row) {
          var main = objs.filter(function (o) { return o.cls; });
          var txt = (main.length ? main : objs).slice(0, 3).map(function (o) { return o.text; }).join(" · ");
          var rs = root.getElementById("lx-rst-" + room.key);
          if (rs && rs.textContent !== txt) rs.textContent = txt || " ";
          var nOn = roomOn[room.key] || 0, nW = roomWarn[room.key] || 0;
          row.classList.toggle("on", nOn > 0 && !nW);
          row.classList.toggle("warn", nW > 0);
          var rb = root.getElementById("lx-rbadge-" + room.key);
          if (rb) { rb.textContent = String(nOn); rb.classList.toggle("show", nOn > 0); }
          var rw = root.getElementById("lx-rwarn-" + room.key);
          if (rw) rw.classList.toggle("show", nW > 0);
        }
      });

      this._renderHome(lightsOn);
      this._renderDoorbell();

      this._mountCards(this._current);
      if (!this._demoMode) root.querySelectorAll(".lx-embed > *").forEach(function (el) { el.hass = self._hass; });
    }

    _chipHtml(cls, text) { return { cls: cls, text: text }; }

    _chip(ch, key, roomLights, roomDevices, roomWarn) {
      var s;
      switch (ch.type) {
        case "lights":
          var l = (roomLights[key] || []).length;
          return l > 0 ? this._chipHtml("on", l === 1 ? L("light_on_1") : L("lights_on_n", { n: l })) : this._chipHtml("", L("all_lights_off"));
        case "devices":
          var dv = roomDevices[key] || [];
          return dv.length ? this._chipHtml("on", L("x_on", { x: dv.join(", ") })) : this._chipHtml("", ch.off_text || L("all_off"));
        case "climate":
          s = this._st(ch.entity);
          if (!s || s.state === "unavailable") return this._chipHtml("warn", L("x_unavailable", { x: ch.label || L("thermostat") }));
          if (s.state === "off") return this._chipHtml("", ch.off_text || L("heating_off"));
          return this._chipHtml("ok", deg(s.attributes.current_temperature) + " · " + L("target") + " " + deg(s.attributes.temperature));
        case "temp":
          s = this._st(ch.entity);
          return s ? this._chipHtml("ok", (ch.prefix || "") + deg(s.state)) : "";
        case "entity":
          s = this._st(ch.entity);
          if (!s) return "";
          if (s.state === "unavailable") return this._chipHtml("warn", L("x_unavailable", { x: ch.label || ch.entity }));
          var on = ACTIVE.indexOf(s.state) > -1;
          return on ? this._chipHtml("on", ch.on_text || L("on")) : this._chipHtml("", ch.off_text || L("off"));
        case "state":
          s = this._st(ch.entity);
          if (!s) return "";
          var cls = inList(ch.on_states, s.state) ? "on" : inList(ch.warn_states, s.state) ? "warn" : "ok";
          var txt = (ch.map && ch.map[s.state]) || s.state;
          return this._chipHtml(cls, (ch.prefix || "") + txt);
        case "alarm":
          s = this._st(ch.entity);
          if (!s) return "";
          var m = ALARM[s.state] || [s.state, "ok"];
          return this._chipHtml(m[1] === "off" ? "" : m[1], L("alarm_x", { x: L(m[0]).toLowerCase() }));
        case "doors":
          var self = this, open = (ch.entities || []).filter(function (id) { var d = self._st(id); return d && d.state === "on"; });
          return open.length ? this._chipHtml("warn", open.length === 1 ? L("door_open_1") : L("doors_open_n", { n: open.length })) : this._chipHtml("on", ch.closed_text || L("all_doors_closed"));
        case "attention":
          var n = roomWarn[key] || 0;
          return n ? this._chipHtml("warn", n === 1 ? L("attn_one") : L("attn_n", { n: n })) : "";
      }
      return "";
    }

    _renderHome(lightsOn) {
      var root = this._root, e = this.ent, home = this.config.home || {}, self = this;
      var clock = L("days")[new Date().getDay()] + " " + this._time();
      root.querySelectorAll("[data-clock]").forEach(function (c) { if (c.textContent !== clock) c.textContent = clock; });

      var w = this._st(e.weather), wi = root.getElementById("lx-wx-i");
      if (w && wi) {
        wi.setAttribute("icon", WEATHER[w.state] || "mdi:weather-partly-cloudy");
        root.getElementById("lx-wx-t").textContent = w.attributes && w.attributes.temperature != null ? Math.round(w.attributes.temperature) + "°" : "–";
        root.getElementById("lx-wx-c").textContent = weatherText(w.state);
      }
      var ins = this._st(e.indoor_temp), ie = root.getElementById("lx-wx-in");
      if (ins && ie) ie.textContent = deg(ins.attributes && ins.attributes.current_temperature != null ? ins.attributes.current_temperature : ins.state);
      var out = this._st(e.outdoor_temp), oe = root.getElementById("lx-wx-out");
      if (out && oe) oe.textContent = deg(out.attributes && out.attributes.current_temperature != null ? out.attributes.current_temperature : out.state);
      var hs = this._st(e.heating), hb = this._st(e.heating_boost), he = root.getElementById("lx-wx-heat");
      if (he) {
        var boost = !!hb && (hb.state === "active" || hb.state === "on");
        var hmap = (e.heating_map && e.heating_map[hs && hs.state]) || null;
        he.textContent = boost ? L("boost") : hs ? (hmap || (hs.entity_id.indexOf("climate.") === 0 && hs.attributes.current_temperature != null ? deg(hs.attributes.current_temperature) + " → " + deg(hs.attributes.temperature) : hs.state)) : "–";
        he.className = "lx-wv" + ((boost || (hs && inList(e.heating_on_states, hs.state))) ? " on" : "");
      }
      var le = root.getElementById("lx-wx-lights");
      if (le) {
        le.textContent = lightsOn.length === 0 ? L("none") : lightsOn.length === 1 ? "1 · " + lightsOn[0] : lightsOn.length + " · " + lightsOn.slice(0, 2).join(", ") + (lightsOn.length > 2 ? "…" : "");
        le.className = "lx-wv " + (lightsOn.length ? "on" : "off");
      }

      /* attention bar */
      var probs = [];
      (home.attention || []).forEach(function (a) {
        var s = self._st(a.entity), lab = a.label || a.entity;
        if (!s || s.state === "unavailable") probs.push([L("x_unavailable", { x: lab }), a.entity]);
        else if (s.state === "unknown") probs.push([L("x_unknown", { x: lab }), a.entity]);
        else if (inList(a.warn_states, s.state)) probs.push([a.warn_text || (lab + ": " + s.state), a.entity]);
        else if (s.entity_id.indexOf("binary_sensor.") === 0 && s.state === "on" && ["door", "window", "garage_door", "opening"].indexOf(s.attributes.device_class) > -1) probs.push([L("x_open", { x: lab }), a.entity]);
      });
      var key = probs.map(function (p) { return p[0]; }).join("|");
      if (this._attnKey !== key) {
        this._attnKey = key;
        var box = root.getElementById("lx-attn");
        box.style.display = (!probs.length && home.attention_hide_ok) ? "none" : "";
        box.className = "lx-attn " + (probs.length ? "warn" : "ok");
        root.getElementById("lx-attn-i").setAttribute("icon", probs.length ? "mdi:alert-outline" : "mdi:check-circle-outline");
        root.getElementById("lx-attn-t").textContent = probs.length === 0 ? L("all_ok") : probs.length === 1 ? L("attn_one") : L("attn_n", { n: probs.length });
        root.getElementById("lx-attn-c").innerHTML = probs.map(function (p) { return "<span data-more=\"" + esc(p[1]) + "\">" + esc(p[0]) + "</span>"; }).join("");
      }
    }

    /* ---------- doorbell ---------- */
    _renderDoorbell() {
      var db = this.config.doorbell;
      if (!db || !db.visitor) return;
      var v = this._st(db.visitor), on = !!v && inList(db.visitor_states || ["on"], v.state);
      if (on && !this._dbPrevOn) { this._dbAt = Date.now(); this._openDb(); }
      this._dbPrevOn = on;
      if (this._camEl) {
        this._camEl.hass = this._hass;
        var cs = this._st(db.camera);
        if (cs && this._camEl.stateObj !== cs) this._camEl.stateObj = cs;
      }
    }

    _openDb() {
      var box = this._root.getElementById("lx-db");
      if (!box) return;
      box.classList.add("show");
      this._dbOpen = true;
      this._useLang();
      this._root.getElementById("lx-dbs").textContent = (this.config.doorbell.subtitle || L("db_sub")) + " · " + L("db_rang", { t: this._time() });
      this._updateCountdown();
      if (!this._camEl && !this._camImg) this._mountCam();
    }

    _closeDb() {
      var box = this._root.getElementById("lx-db");
      if (box) box.classList.remove("show");
      this._dbOpen = false;
      if (this._camEl && this._camEl.parentNode) this._camEl.parentNode.removeChild(this._camEl);
      if (this._camImg && this._camImg.parentNode) this._camImg.parentNode.removeChild(this._camImg);
      this._camEl = null; this._camImg = null;
    }

    _updateCountdown() {
      if (!this._dbOpen) return;
      var tmo = (this.config.doorbell.timeout || 120) * 1000;
      var left = Math.max(0, tmo - (Date.now() - this._dbAt));
      if (left <= 0) { this._closeDb(); return; }
      var s = Math.ceil(left / 1000), el = this._root.getElementById("lx-dbcd");
      if (el) el.textContent = L("db_closes", { t: Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2) });
    }

    _mountCam() {
      var self = this, cam = this.config.doorbell.camera, box = this._root.getElementById("lx-dbv");
      if (box && this._demoMode) { if (!box.querySelector(".lx-dbdemo")) box.insertAdjacentHTML("beforeend", "<ha-icon class=\"lx-dbdemo\" icon=\"mdi:doorbell-video\" style=\"position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);--mdc-icon-size:72px;color:var(--dim)\"></ha-icon>"); return; }
      if (!cam || !box) return;
      var fallback = function () {
        if (!self._dbOpen || self._camImg || self._camEl) return;
        var img = document.createElement("img");
        img.alt = L("cam_alt");
        self._camImg = img;
        box.appendChild(img);
        self._refreshImg();
      };
      var ready = customElements.get("ha-camera-stream") ? Promise.resolve() :
        (window.loadCardHelpers ? window.loadCardHelpers().then(function (h) {
          h.createCardElement({ type: "picture-entity", entity: cam, camera_view: "live", show_name: false, show_state: false });
          return Promise.race([customElements.whenDefined("ha-camera-stream"), new Promise(function (r) { setTimeout(r, 3000); })]);
        }) : Promise.resolve());
      ready.then(function () {
        if (!self._dbOpen || self._camEl) return;
        if (!customElements.get("ha-camera-stream")) { fallback(); return; }
        var el = document.createElement("ha-camera-stream");
        el.hass = self._hass;
        el.stateObj = self._st(cam);
        el.muted = false;
        el.controls = true;
        el.allowExoPlayer = true;
        self._camEl = el;
        box.appendChild(el);
      }).catch(fallback);
    }

    _refreshImg() {
      if (!this._camImg) return;
      var s = this._st(this.config.doorbell.camera);
      var pic = s && s.attributes && s.attributes.entity_picture;
      if (typeof pic === "string" && pic.charAt(0) === "/" && pic.charAt(1) !== "/") this._camImg.src = pic + (pic.indexOf("?") > -1 ? "&" : "?") + "t=" + Date.now();
    }

    _startTick() {
      var self = this, n = 0;
      if (this._tick) clearInterval(this._tick);
      this._tick = setInterval(function () {
        n++;
        if (self._dbOpen) { self._updateCountdown(); if (n % 2 === 0) self._refreshImg(); }
        if (n % 15 === 0 && self._root) {
          self._useLang();
          var clock = L("days")[new Date().getDay()] + " " + self._time();
          self._root.querySelectorAll("[data-clock]").forEach(function (c) { c.textContent = clock; });
        }
      }, 1000);
    }
  }


  /* ---------- demo mode: a made-up home with simulated devices (used when no rooms are configured) ---------- */
  var DEMO_TODO = ["Milk", "Bread", "Coffee beans", "Batteries (AA)", "Dish soap"];

  function demoStates() {
    var s = {};
    function add(id, state, attrs) { s[id] = { entity_id: id, state: state, attributes: attrs || {} }; }
    add("weather.home", "partlycloudy", { temperature: 14.2, friendly_name: "Home" });
    add("sensor.outdoor_temperature", "13.8", { unit_of_measurement: "°C", device_class: "temperature" });
    add("climate.living_room", "heat", { current_temperature: 20.6, temperature: 21, hvac_action: "heating" });
    add("climate.bedroom", "heat", { current_temperature: 18.4, temperature: 18 });
    add("input_select.heating_mode", "Comfort", { options: ["Comfort", "Eco", "Night", "Away"] });
    add("timer.heating_boost", "idle", {});
    add("light.living_ceiling", "on", { brightness: 204 });
    add("light.living_floor_lamp", "on", { brightness: 128 });
    add("light.living_spots", "off", {});
    add("light.kitchen", "on", { brightness: 255 });
    add("light.kitchen_counter", "off", {});
    add("light.dining", "off", {});
    add("light.bedroom", "off", {});
    add("light.bedside", "off", {});
    add("light.hall", "off", {});
    add("light.garden", "off", {});
    add("switch.coffee_machine", "on", {});
    add("switch.dishwasher", "off", {});
    add("switch.garden_pump", "off", {});
    add("fan.bathroom", "off", {});
    add("media_player.living_room", "playing", { media_title: "Morning jazz" });
    add("media_player.kitchen_radio", "off", {});
    add("cover.living_blinds", "open", {});
    add("cover.garage_door", "closed", {});
    add("binary_sensor.front_door", "off", { device_class: "door" });
    add("binary_sensor.back_door", "off", { device_class: "door" });
    add("binary_sensor.bedroom_window", "on", { device_class: "window" });
    add("binary_sensor.hall_motion", "off", { device_class: "motion" });
    add("binary_sensor.doorbell_visitor", "off", {});
    add("alarm_control_panel.home", "disarmed", {});
    add("lock.front_door", "locked", {});
    add("camera.doorbell", "idle", {});
    add("sensor.house_power", "1240", { unit_of_measurement: "W" });
    add("sensor.solar_power", "2860", { unit_of_measurement: "W" });
    add("sensor.energy_today", "8.4", { unit_of_measurement: "kWh" });
    add("sensor.washing_machine", "Rinsing", {});
    add("sensor.living_humidity", "48", { unit_of_measurement: "%" });
    add("todo.shopping_list", String(DEMO_TODO.length), {});
    add("script.all_lights_off", "off", {});
    add("script.movie_mode", "off", {});
    add("script.good_night", "off", {});
    add("scene.dinner", "off", {});
    return s;
  }

  function demoCall(s, domain, service, data) {
    var ids = [].concat(data.entity_id || []);
    function set(id, st) { if (s[id]) s[id] = { entity_id: id, state: st, attributes: s[id].attributes }; }
    ids.forEach(function (id) {
      var cur = s[id] && s[id].state;
      if (service === "toggle") {
        if (domain === "cover") set(id, cur === "open" ? "closed" : "open");
        else if (domain === "media_player") set(id, cur === "playing" ? "off" : "playing");
        else set(id, cur === "on" ? "off" : "on");
      } else if (service === "turn_on" && domain === "script") {
        if (id === "script.all_lights_off" || id === "script.good_night") Object.keys(s).forEach(function (k) { if (k.indexOf("light.") === 0) set(k, "off"); });
        if (id === "script.good_night") set("alarm_control_panel.home", "armed_night");
        if (id === "script.movie_mode") { set("light.living_ceiling", "off"); set("light.living_spots", "on"); set("cover.living_blinds", "closed"); }
      } else if (service === "turn_on" && domain === "scene") {
        set("light.dining", "on"); set("light.kitchen", "on");
      } else if (domain === "lock") {
        set(id, service === "unlock" ? "unlocked" : "locked");
      } else if (service === "media_stop") {
        set(id, "idle");
      }
    });
  }

  function demoConfig() {
    var light = function (entity, label, short) { return { entity: entity, label: label, short: short || label, icon: "mdi:lightbulb" }; };
    return {
      entities: { weather: "weather.home", indoor_temp: "climate.living_room", outdoor_temp: "sensor.outdoor_temperature", heating: "input_select.heating_mode", heating_boost: "timer.heating_boost", heating_screen: "climate", heating_on_states: ["Comfort"] },
      home: {
        title: "Welcome home",
        attention: [
          { entity: "binary_sensor.front_door", label: "Front door" },
          { entity: "binary_sensor.back_door", label: "Back door" },
          { entity: "binary_sensor.bedroom_window", label: "Bedroom window" },
          { entity: "alarm_control_panel.home", label: "Alarm", warn_states: ["triggered", "pending"], warn_text: "Alarm is going off" }
        ],
        status: [
          { entity: "alarm_control_panel.home", label: "Alarm", icon: "mdi:shield-home" },
          { entity: "lock.front_door", label: "Front door", icon: "mdi:lock" },
          { entity: "cover.garage_door", label: "Garage", icon: "mdi:garage", format: "text", map: { closed: ["Closed", "ok"], open: ["Open", "warn"] } },
          { entity: "sensor.house_power", label: "House", icon: "mdi:home-lightning-bolt", kw: true, on_above: 2000 },
          { entity: "sensor.solar_power", label: "Solar", icon: "mdi:solar-power", kw: true, on_above: 100 },
          { entity: "sensor.washing_machine", label: "Washing machine", icon: "mdi:washing-machine", format: "text", state: "on" }
        ],
        phone_status: [
          { entity: "alarm_control_panel.home", label: "Alarm", icon: "mdi:shield-home" },
          { entity: "lock.front_door", label: "Front door", icon: "mdi:lock" },
          { entity: "sensor.house_power", label: "House", icon: "mdi:home-lightning-bolt", kw: true },
          { entity: "sensor.solar_power", label: "Solar", icon: "mdi:solar-power", kw: true, on_above: 100 }
        ],
        today: [
          { entity: "sensor.energy_today", label: "Energy today", icon: "mdi:lightning-bolt" },
          { entity: "todo.shopping_list", label: "Shopping list", icon: "mdi:cart", goto: "kitchen" },
          { entity: "climate.bedroom", label: "Bedroom", icon: "mdi:bed" }
        ],
        quick: [
          { entity: "script.all_lights_off", label: "All lights off", icon: "mdi:lightbulb-group-off", confirm: true },
          { entity: "script.movie_mode", label: "Movie", icon: "mdi:movie-open" },
          { entity: "scene.dinner", label: "Dinner", icon: "mdi:silverware-fork-knife" },
          { entity: "script.good_night", label: "Good night", icon: "mdi:weather-night", confirm: true },
          { entity: "media_player.living_room", label: "Music", icon: "mdi:speaker", state_entity: "media_player.living_room" }
        ]
      },
      rooms: [
        { key: "living", label: "Living room", icon: "mdi:sofa", group: "Ground floor",
          chips: [{ type: "lights" }, { type: "climate", entity: "climate.living_room" }, { type: "devices" }],
          sections: [
            { kind: "tiles", title: "Lights", role: "lights", items: [light("light.living_ceiling", "Ceiling"), light("light.living_floor_lamp", "Floor lamp"), light("light.living_spots", "Spots")] },
            { kind: "tiles", title: "Devices", role: "devices", items: [
              { entity: "media_player.living_room", label: "Speaker", icon: "mdi:speaker" },
              { entity: "cover.living_blinds", label: "Blinds", icon: "mdi:blinds", on_text: "Open", off_text: "Closed" },
              { entity: "script.movie_mode", label: "Movie", icon: "mdi:movie-open" }] },
            { kind: "stats", title: "Climate", col: "right", items: [
              { entity: "climate.living_room", label: "Thermostat", icon: "mdi:thermostat" },
              { entity: "sensor.living_humidity", label: "Humidity", icon: "mdi:water-percent" }] }
          ] },
        { key: "kitchen", label: "Kitchen", icon: "mdi:silverware-fork-knife", group: "Ground floor",
          chips: [{ type: "lights" }, { type: "devices" }],
          sections: [
            { kind: "tiles", title: "Lights", role: "lights", items: [light("light.kitchen", "Kitchen"), light("light.kitchen_counter", "Counter"), light("light.dining", "Dining table", "Dining")] },
            { kind: "tiles", title: "Appliances", role: "devices", items: [
              { entity: "switch.coffee_machine", label: "Coffee", icon: "mdi:coffee-maker" },
              { entity: "switch.dishwasher", label: "Dishwasher", icon: "mdi:dishwasher", confirm: true },
              { entity: "media_player.kitchen_radio", label: "Radio", icon: "mdi:radio" }] },
            { kind: "todo", title: "Shopping list", entity: "todo.shopping_list", col: "right" }
          ] },
        { key: "bedroom", label: "Bedroom", icon: "mdi:bed", group: "First floor",
          chips: [{ type: "lights" }, { type: "climate", entity: "climate.bedroom" }, { type: "doors", entities: ["binary_sensor.bedroom_window"], closed_text: "Window closed" }],
          sections: [
            { kind: "tiles", title: "Lights", role: "lights", items: [light("light.bedroom", "Ceiling"), light("light.bedside", "Bedside")] },
            { kind: "stats", title: "Climate", items: [
              { entity: "climate.bedroom", label: "Thermostat", icon: "mdi:thermostat" },
              { entity: "binary_sensor.bedroom_window", label: "Window", icon: "mdi:window-open-variant" }] }
          ] },
        { key: "climate", label: "Climate", icon: "mdi:radiator", group: "Whole house",
          chips: [{ type: "state", entity: "input_select.heating_mode", prefix: "Mode: ", on_states: ["Comfort"] }],
          sections: [
            { kind: "hero", entity: "input_select.heating_mode", label: "Heating mode", icon: "mdi:radiator", boost_entity: "timer.heating_boost", on_states: ["Comfort"], right_entity: "sensor.outdoor_temperature", right_label: "Outdoor" },
            { kind: "stats", title: "Rooms", cols: 2, items: [
              { entity: "climate.living_room", label: "Living room", icon: "mdi:sofa" },
              { entity: "climate.bedroom", label: "Bedroom", icon: "mdi:bed" }] },
            { kind: "tiles", title: "Ventilation", role: "devices", items: [{ entity: "fan.bathroom", label: "Bathroom fan", icon: "mdi:fan" }] }
          ] },
        { key: "security", label: "Security", icon: "mdi:shield-home", group: "Whole house",
          chips: [{ type: "alarm", entity: "alarm_control_panel.home" }, { type: "doors", entities: ["binary_sensor.front_door", "binary_sensor.back_door"] }],
          sections: [
            { kind: "stats", title: "Status", cols: 2, items: [
              { entity: "alarm_control_panel.home", label: "Alarm", icon: "mdi:shield-home" },
              { entity: "lock.front_door", label: "Front door lock", icon: "mdi:lock" },
              { entity: "binary_sensor.front_door", label: "Front door", icon: "mdi:door" },
              { entity: "binary_sensor.back_door", label: "Back door", icon: "mdi:door" },
              { entity: "binary_sensor.hall_motion", label: "Hall", icon: "mdi:motion-sensor" },
              { entity: "cover.garage_door", label: "Garage door", icon: "mdi:garage", format: "text", map: { closed: ["Closed", "ok"], open: ["Open", "warn"] } }] },
            { kind: "tiles", title: "Actions", items: [
              { entity: "script.good_night", label: "Good night", icon: "mdi:weather-night", confirm: true },
              { entity: "light.hall", label: "Hall light", icon: "mdi:lightbulb" },
              { entity: "light.garden", label: "Garden", icon: "mdi:outdoor-lamp" }] }
          ] },
        { key: "garden", label: "Garden", icon: "mdi:flower", group: "Outside",
          chips: [{ type: "lights" }, { type: "devices" }],
          sections: [
            { kind: "tiles", title: "Garden", role: "devices", items: [
              { entity: "light.garden", label: "Garden lights", icon: "mdi:outdoor-lamp" },
              { entity: "switch.garden_pump", label: "Pond pump", icon: "mdi:pump" },
              { entity: "cover.garage_door", label: "Garage door", icon: "mdi:garage", confirm: true, on_text: "Open", off_text: "Closed" }] }
          ] }
      ],
      phone_nav: ["home", "rooms", "climate", "security"],
      doorbell: { visitor: "binary_sensor.doorbell_visitor", camera: "camera.doorbell", lock: "lock.front_door", lock_control: false }
    };
  }

  customElements.define("home-walltablet-card", HomeWallTabletCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: "home-walltablet-card", name: "Home Wall Tablet", description: "A full-screen wall tablet dashboard for your home. Created by KC•NOVA.", preview: true });
  console.info("%c HOME-WALLTABLET-CARD %c v" + VERSION + " %c created by KC•NOVA", "background:#6d9e00;color:#181818;font-weight:700", "background:#202020;color:#ededed", "color:inherit");
})();
