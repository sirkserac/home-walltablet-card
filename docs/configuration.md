# Configuration

A complete, working example is in [examples/dashboard.yaml](../examples/dashboard.yaml).
Without `rooms` the card shows a demo home with simulated devices, so you can try it first.

## Top level

| Option | Default | Description |
|---|---|---|
| `layout` | `tablet` | `tablet` (navigation rail on the left, fills the screen) or `phone` (bottom navigation, scrolls) |
| `language` | Home Assistant's language | `en`, `nl`, `fr` or `de`; any other language falls back to English |
| `height` | full screen | Card height on the tablet layout, a CSS length such as `800px` or `calc(100vh - 56px)` |
| `colors` | | Your own colors: `background`, `panel`, `tile`, `accent`, `text`, `text_dim`, `warning` (hex or rgb/rgba) |
| `entities` | | Entities for the bar on the overview, see below |
| `home` | | The overview screen, see below |
| `rooms` | | List of screens, see below |
| `rooms_label` | "Rooms" | Name of the room list on the phone |
| `phone_nav` | `[home, rooms]` | Keys of the screens in the phone's bottom bar. `home` is the overview, `rooms` the room list, any other key a room |
| `phone_nav_autohide` | off | Hide the phone's bottom bar after this many seconds without touch; a tap brings it back |
| `phone_swipe` | `false` | Swipe left or right to move between the screens of the bottom bar |
| `doorbell` | | Pop-up when someone rings, see below |

## `entities`: the bar on the overview

Each part only shows when its entity is set.

| Option | Description |
|---|---|
| `weather` | A `weather` entity: icon, temperature and condition |
| `indoor_temp` | A temperature sensor or a `climate` entity (uses its current temperature) |
| `outdoor_temp` | A temperature sensor |
| `heating` | Any entity that tells how the heating runs, such as an `input_select` with your heating modes or a `climate` entity (tablet only) |
| `heating_on_states` | States of `heating` shown in the accent color, default `[heat, on, comfort, Comfort]` |
| `heating_map` | Text to show per state of `heating`, for example `{eco: "Saving"}` |
| `heating_boost` | A `timer` or `input_boolean`; while it runs, the bar says "Boost" |
| `heating_screen` | Key of a room to open when the heating is tapped (otherwise the entity's dialog opens) |

The number of lights on is counted from the tiles in sections with `role: lights`.

## `home`: the overview

| Option | Description |
|---|---|
| `title` | Title, default "Welcome home" |
| `attention` | Entities that turn the bar on top orange: `entity`, `label`, optional `warn_states` and `warn_text`. Unavailable entities and open doors and windows always count |
| `attention_hide_ok` | `true` hides the bar while everything is fine |
| `status`, `status_title` | Stat rows (three columns on the tablet) |
| `phone_status` | Stat rows for the phone, if you want fewer than on the tablet |
| `today`, `today_title` | A second row of stats (tablet) |
| `quick`, `quick_title`, `quick_cols` | Tiles for quick actions |
| `blocks` | Extra groups of tiles on the phone: `title` and `items` |
| `card`, `card_width` | Any Home Assistant card to show left of the stats on the tablet, for example an energy card |
| `nav_label` | Name of the overview in the navigation, default "Overview" |

## `rooms`

| Option | Description |
|---|---|
| `key` | Unique key, used by `phone_nav`, `goto` and `heating_screen` |
| `label`, `icon` | Name and icon |
| `rail_label`, `nav_label` | Shorter names for the tablet rail or the phone bar |
| `group` | Group in the phone's room list, such as "Ground floor" |
| `chips` | Summary chips under the title, see below |
| `sections` | Content, see below |
| `right_width` | Width of the right column in pixels (default 380) |
| `pages` | Instead of `sections`: a list of pages with `label` and `sections`, switched with buttons on top |

### Sections

Every section has an optional `title`, and `col: right` puts it in the right column on the tablet.

| `kind` | Options |
|---|---|
| `tiles` (default) | `items` (tiles), `cols` (default 3), `role: lights` or `role: devices` to count what is on |
| `stats` | `items` (stat rows), `cols`, `phone_cols` |
| `hero` | One large status: `entity`, `label`, `icon`, `on_states`, `map`, `boost_entity`, `sub_entity`, `sub_prefix`, `sub_suffix`, `right_entity`, `right_label`, `right_map` |
| `todo` | Open items of a to-do list; tap an item to check it off: `entity` (default `todo.shopping_list`), `max_items` (default 8), `phone_max_items` |
| `card` | Any Home Assistant card: `card` holds its configuration; `panel: false` drops the background |
| `note` | A short text: `text` |

### Tiles

| Option | Description |
|---|---|
| `entity`, `label`, `icon` | What the tile shows and controls |
| `short` | Shorter name in the lights summary |
| `confirm` | `true`: the first tap shows "Tap again", only the second tap acts |
| `action` | `more` (open the entity's dialog), `navigate` (with `path`, a dashboard path starting with `/`) or `assist` (with optional `pipeline_id`) |
| `on_script`, `off_script` | Run a script to turn on and another to turn off, based on the tile's state |
| `state_entity` | Take the state from another entity |
| `active_entity`, `active_state` | Show the tile as on while this entity has this state (or one of a list) |
| `on_text`, `off_text`, `sub` | Your own texts |
| `more_entity` | Entity whose dialog opens on a long press |
| `admin_only` | Only show the tile to administrators |
| `show_if_any_on` | Only show the tile while one of these entities is on |

A tap toggles lights, switches, fans, input booleans, media players, covers and automations;
it runs scripts and scenes and presses buttons. A long press opens the entity's dialog.

### Stat rows

| Option | Description |
|---|---|
| `entity`, `label`, `icon` | |
| `format` | `door`, `motion`, `alarm`, `climate`, `lock`, `onoff`, `timer`, `todo`, `temp`, `number` or `text` (picked from the entity when left out) |
| `unit`, `decimals`, `kw`, `prefix` | Number formatting; `kw: true` shows watts above 1000 as kW |
| `on_above`, `off_below`, `warn_above`, `warn_below` | Color by value |
| `state` | Fixed color: `on`, `off`, `ok` or `warn` |
| `map` | Text and color per state, for example `{closed: [Closed, ok], open: [Open, warn]}` |
| `on_states`, `off_states`, `warn_states` | Color by state |
| `goto` | Key of a room to open on tap |
| `more_entity` | Entity whose dialog opens on tap |

### Chips

| `type` | Shows |
|---|---|
| `lights` | Number of lights on in this room |
| `devices` | Devices on in this room |
| `climate` | Current and target temperature of `entity` |
| `temp` | Temperature of `entity`, with optional `prefix` |
| `entity` | On or off of `entity`, with `on_text` / `off_text` |
| `state` | State of `entity` with `prefix`, `map`, `on_states`, `warn_states` |
| `alarm` | State of an alarm panel |
| `doors` | Open doors among `entities`, with `closed_text` |
| `attention` | Number of items that need attention in this room |

## `doorbell`

The pop-up opens when `visitor` turns on and closes by itself after `timeout` seconds (default 120).

| Option | Description |
|---|---|
| `visitor` | Entity that turns on when someone rings; `visitor_states` for other states than `on` |
| `camera` | Camera shown live (tap "Talk" to open it, or set `talk_navigate` to a dashboard path) |
| `title`, `subtitle` | Texts on top |
| `garage`, `garage_label`, `garage_state`, `garage_open_state` | A garage door to open with two taps |
| `lock` | A lock; shown **read-only** unless `lock_control: true` |
| `lock_control` | `true` lets the pop-up unlock `lock`, always with two taps |
| `silence` | Media players to stop with "Silence" |
| `replies`, `reply_entity`, `replies_title` | Quick replies through the doorbell: a `select` entity and a list of `label` / `option` |
