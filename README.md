# Home Wall Tablet

**A full-screen wall tablet dashboard for Home Assistant: every room one tap away, clear at a glance.**

Home Wall Tablet is a custom card that turns a tablet on the wall, or your phone, into one calm
control panel for the whole home. Green means on or fine, orange means something needs attention,
grey means off: you see how the house is doing from across the room.

*Created by KC•NOVA*

![Tablet: overview](docs/images/tablet-home.png)

## Features

- **Tablet and phone layouts** from the same configuration: a navigation rail and full screen on
  the tablet, a bottom bar and room list on the phone.
- **Overview** with weather, indoor and outdoor temperature, heating, lights on, an attention bar
  for open doors, unavailable devices or an alarm, and your own stats and quick actions.
- **A screen per room** with tiles for lights and devices, stat rows, summary chips and an
  optional right column; rooms can have several pages.
- **Doorbell pop-up** with the live camera, a garage door, quick replies and an optional door lock.
- **Embed any Home Assistant card** in a room, for example an energy card.
- To-do lists you can check off, a large status block for heating or alarm, and Assist.
- **Safe by default**: actions that are hard to undo ask for a second tap, the door lock is
  read-only unless you turn on control, and the card makes no requests outside Home Assistant.
- English, Dutch, French and German; follows the language of Home Assistant.
- Your own colors, or the default dark theme.

| Room | Doorbell |
|---|---|
| ![Room](docs/images/tablet-room.png) | ![Doorbell](docs/images/tablet-doorbell.png) |

![Phone layout](docs/images/phone.png)

## Installation

**Marketplace (Home Assistant 2026.11 and later) or HACS**

1. Open **Settings → Marketplace** (or HACS on older versions).
2. Add this repository as a custom repository:
   `https://github.com/sirkserac/home-walltablet-card`, type **Dashboard**.
3. Install **Home Wall Tablet** and reload your browser.

**By hand**

1. Copy `dist/home-walltablet-card.js` to the `www` folder of your Home Assistant configuration.
2. Add it as a resource: **Settings → Dashboards → ⋮ → Resources → Add resource**,
   URL `/local/home-walltablet-card.js`, type **JavaScript module**.
3. Reload your browser.

## Quick start

Add a card of type `custom:home-walltablet-card` without options: it shows a **demo home** with
simulated devices, so you can try everything without touching your own. Then add your rooms.
For a wall tablet, put the card in a **panel** view so it fills the screen.

```yaml
type: custom:home-walltablet-card
layout: tablet
entities:
  weather: weather.home
  outdoor_temp: sensor.outdoor_temperature
rooms:
  - key: living
    label: Living room
    icon: mdi:sofa
    chips:
      - type: lights
    sections:
      - kind: tiles
        title: Lights
        role: lights
        items:
          - entity: light.living_ceiling
            label: Ceiling
            icon: mdi:ceiling-light
```

- [Full example dashboard](examples/dashboard.yaml)
- [All options](docs/configuration.md)

## Security

- Every text from your configuration and from Home Assistant is escaped before it is shown.
- Colors, heights and dashboard paths are checked; anything else is ignored.
- Unlocking a door only works from the doorbell pop-up, only with `lock_control: true`, and
  always needs a second tap within three seconds.
- The card only talks to Home Assistant: no fonts, images or scripts from elsewhere.
- Use a separate Home Assistant user without administrator rights for a wall tablet.

## Tests

```bash
pip install pytest playwright && playwright install chromium
pytest
```

The tests cover every language and layout, tiles and confirmations, the lock, escaping of
hostile configuration, embedded cards and the absence of external requests.

## License

MIT © 2026 KC•NOVA. See [LICENSE](LICENSE).

---

*Created by KC•NOVA*
