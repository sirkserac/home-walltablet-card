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
