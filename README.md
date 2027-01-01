# Air Fryer Card

[![Release](https://img.shields.io/github/v/release/airox2001/air-fryer-card)](https://github.com/airox2001/air-fryer-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/air-fryer-card)](LICENSE)

An animated Home Assistant card for an **air fryer**, in **four styles**:
futuristic, industrial, sport and retro.

**All you need is a smart plug that measures power (W).** The fryer itself does not have to be smart:
the card reads the watts from the plug and works out when it is cooking, how long it has been cooking,
and how much energy and money each session used.

![Air Fryer Card in its four styles](images/styles.png)

*Italiano più sotto ⬇️*

## What it shows

- An **animated air fryer**: the fan spins while it cooks, the heating element glows and hot air swirls around the fries when the heater is on
- A **cooking timer** that starts by itself when the fryer starts heating
- Whether the **heater is on** or only the **fan** is running (the fryer's thermostat switches the heater on and off)
- **Ready!** when the cooking is over: steam, sparkles and confetti for two minutes, with the total cooking time
- **Power** now in W (the retro style adds a small dial)
- **Session** energy in kWh while it cooks, then the **last** session with its length
- **Today**'s energy in kWh (with the optional `energy` sensor)
- The **cost** of the session and of the day, if you give a price per kWh
- Three steps, **Standby · Cooking · Ready**, with the current one lit
- An optional **Turn on / Turn off** button for the plug (tap twice to confirm)
- Tap the fryer or the name to open the usual Home Assistant details of the power sensor

## How it works

![The four phases in the futuristic style](images/phases.png)

| Phase | When |
|---|---|
| **Off** | The plug's `switch` is off or unavailable, or the power sensor has no reading |
| **Standby** | The plug is on, but the fryer is not cooking |
| **Cooking** | The power went above `cooking_above` (300 W). The timer runs until the power stays below `idle_below` (15 W) for one minute |
| **Ready** | For two minutes after a session ends |

While it cooks, the card shows **Heater on** when the power is above `cooking_above`,
and **Fan only** when the thermostat has switched the heater off for a while.

## The four styles

| `style` | Look |
|---|---|
| `futuristic` | Cyan and violet neon on a dark grid, a scanning light while it cooks |
| `industrial` | Riveted steel, brass handle and bolts, yellow and black hazard stripes while it cooks |
| `sport` | Carbon fibre, red racing stripes, slanted buttons and a chequered flag when it is ready |
| `retro` | A cream and turquoise fryer in 1950s style, with chrome, round knobs and a power dial |

## Installation

Search for **Air Fryer Card** in HACS / Marketplace and install it:

- **Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace, search for *Air Fryer Card* and install it.
- **HACS (2026.10 and older):** open HACS, search for *Air Fryer Card* and download it.

**Manual:** copy `air-fryer-card.js` to `/config/www/` and add the resource `/local/air-fryer-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Configuration

The card is set up in YAML. In a dashboard: Add card → Manual, then paste
(it is also listed in the card picker as *Air Fryer Card*):

```yaml
type: custom:air-fryer-card
entity: sensor.air_fryer_plug_power
name: Air fryer
lang: en
```

That is enough to get the animation, the timer and the session energy.
Add the plug's switch, its energy total and a price to get the button, today's total and the costs.

| Option | Default | Meaning |
|---|---|---|
| `entity` | required | The smart plug's **power** sensor, in W (kW works too) |
| `switch` | none | The plug's on/off entity (`switch`, `light`, `input_boolean`, `fan` or any entity that `homeassistant.turn_on` can switch). Adds the **Turn on / Turn off** button and the **Off** phase |
| `energy` | none | The plug's **energy total** sensor (kWh, Wh, MWh or GWh). Gives exact kWh for each session and adds the **Today** tile |
| `price` | none | Price of one kWh, in euro: a number (`0.30`) or an entity whose state is the price (`input_number.energy_price`, `sensor.electricity_price`). Shows the cost under the kWh |
| `name` | the power sensor's name | Name shown on the card |
| `style` | `futuristic` | `futuristic`, `industrial`, `sport` or `retro` |
| `lang` | `it` | Language of the labels: `it` or `en` |
| `cooking_above` | `300` | Watts above which a cooking session starts, and above which the heater counts as on. With a kW sensor, a value below 10 is read as kW (see Good to know) |
| `idle_below` | `15` | Watts below which the fryer counts as idle. A session ends after one minute below this value. If `cooking_above` is below 10 (thresholds in kW), write `idle_below` in kW too (for example `0.015`) |

### Full example

```yaml
type: custom:air-fryer-card
entity: sensor.air_fryer_plug_power     # power in W (required)
switch: switch.air_fryer_plug           # optional: on/off button
energy: sensor.air_fryer_plug_energy    # optional: exact kWh and the Today tile
price: input_number.energy_price        # optional: € per kWh, a number or an entity
name: Air fryer                         # optional
style: retro                            # futuristic, industrial, sport, retro
lang: en                                # it (default) or en
cooking_above: 300                      # optional, W
idle_below: 15                          # optional, W
```

### Two fryers side by side

```yaml
type: grid
columns: 2
square: false
cards:
  - type: custom:air-fryer-card
    entity: sensor.kitchen_fryer_power
    switch: switch.kitchen_fryer
    name: Kitchen
    style: sport
    lang: en
  - type: custom:air-fryer-card
    entity: sensor.patio_fryer_power
    name: Patio
    price: 0.30
    style: industrial
    lang: en
```

## Good to know

- **Any smart plug that measures watts works**: Shelly, Tapo, Sonoff, Tuya, Zigbee or Z-Wave plugs, and so on.
  Check that the plug is rated for your fryer: most air fryers draw 1,400 to 2,000 W.
- If your fryer's display uses more than 15 W while idle, raise `idle_below`.
  If a small fryer heats with less than 300 W, lower `cooking_above`.
- The timer and the session are worked out **in the browser** and kept in its local storage, so they survive a page reload.
  The card starts the timer when it sees the power go up: if no dashboard with the card was open when the cooking started,
  the timer starts when you open it. Each phone or tablet keeps its own timer.
- Without `energy`, the session kWh are worked out from the power readings, so they are close but not exact.
- The **Today** tile reads the long-term statistics of the `energy` sensor (it needs a `state_class`, which plug energy sensors normally have) and refreshes every 5 minutes, plus the live increase.
- Costs are shown in euro (€).
- The button needs two taps within 3 seconds, so the plug is not switched off by mistake while the fryer is cooking.
  The second tap sends exactly what the first tap showed; if the plug changes state in between, nothing is sent.
- If the power sensor does not exist (a typo or a renamed entity), the card says **Entity not found** with the id.
- `entity` must be the **power** sensor in W or kW (written in any case: `w`, `Watt`, `kw`, `KW`…). If you pick the energy sensor (Wh, kWh, MWh or GWh) the card says so instead of showing a wrong phase. A sensor with another unit (V, VA, A…) gets an **Unsuitable unit** message, but only when it does not have `device_class: power`: with `device_class: power` the card uses its value as it is, as in v1.0.4.
  The suggestions of power sensors with the same id prefix (or the hint to look in Developer tools → States) appear with **Entity not found** and also in the energy and unit messages.
- **kW sensors (upgrade note for v1.0.5):** a power sensor in kW is now converted to W, and the thresholds are in W (defaults 300 / 15). If you had set `cooking_above` in kW (a value below 10, for example `0.3`), the card notices and keeps working as before, and then `idle_below` is in kW too (for example `0.015`); better set the thresholds back in W. If the sensor says kW but sends W, fix its unit in Home Assistant.
- In a sections dashboard the card takes the full width. On narrow screens the tiles move under the fryer.
- The card works with [card-mod](https://github.com/thomasloven/lovelace-card-mod), and it stops the animations when the device asks for reduced motion.
- The fonts (Orbitron, Rajdhani and Righteous) are built into the card: it works offline, see [Fonts](#fonts).

---

## Italiano

Scheda animata per Home Assistant per la **friggitrice ad aria**, in **quattro stili**:
futuristico, industriale, sport e retrò.

**Basta una presa smart che misura i watt.** La friggitrice non deve essere smart:
la scheda legge la potenza dalla presa e capisce da sola quando cuoce, da quanto tempo, e quanta energia e quanti soldi ha usato.

**Cosa mostra**

- La **friggitrice animata**: la ventola gira, la resistenza si accende e l'aria calda circola intorno alle patatine
- Il **timer di cottura**, che parte da solo quando la friggitrice comincia a scaldare
- **Resistenza accesa** oppure **solo ventola** (quando il termostato spegne la resistenza)
- **Pronto!** a fine cottura, con vapore e coriandoli per due minuti e il tempo totale
- **Potenza** in W, **kWh** della cottura e di **oggi**, e il **costo** se indichi il prezzo
- Un tasto **Accendi / Spegni** per la presa (si tocca due volte per confermare)

**Installazione:** cerca **Air Fryer Card** in HACS / Marketplace e installala
(Impostazioni → Marketplace da Home Assistant 2026.11; con HACS, nelle versioni precedenti, apri HACS e cercala).

**Configurazione:** nella dashboard Aggiungi scheda → Manuale, poi incolla:

```yaml
type: custom:air-fryer-card
entity: sensor.presa_friggitrice_potenza     # potenza in W (obbligatoria)
switch: switch.presa_friggitrice             # facoltativa: tasto Accendi/Spegni
energy: sensor.presa_friggitrice_energia     # facoltativa: kWh esatti e riquadro Oggi
price: 0.30                                  # facoltativo: € al kWh, numero o entità
name: Friggitrice ad aria                    # facoltativo
style: futuristic                            # futuristic, industrial, sport, retro
```

Le scritte sono in italiano; con `lang: en` diventano in inglese.
La cottura comincia sopra `cooking_above` (300 W) e finisce dopo un minuto sotto `idle_below` (15 W): puoi cambiare tutti e due i valori.

In `entity` va il sensore della **potenza** in W o kW (scritti anche `w`, `Watt`, `kw`, `KW`…): se metti quello dell'energia (Wh, kWh, MWh o GWh) la scheda te lo dice invece di mostrare una fase sbagliata. Con un'altra unità (V, VA, A…) mostra **Unità non adatta**, ma solo se il sensore non ha `device_class: power`: con `device_class: power` usa il valore così com'è, come nella v1.0.4.
I suggerimenti (sensori di potenza con lo stesso inizio dell'id, o l'invito a cercarlo in Strumenti per sviluppatori → Stati) compaiono con **Entità non trovata** e anche negli avvisi dell'energia e dell'unità.

**Sensori in kW (aggiornamento alla v1.0.5):** ora il kW viene convertito in W e le soglie sono in W (300 / 15). Se avevi messo `cooking_above` in kW (un valore sotto 10, per esempio `0.3`), la scheda se ne accorge e continua come prima, e allora anche `idle_below` va in kW (per esempio `0.015`); meglio però rimettere le soglie in W. Se il sensore dichiara kW ma manda W, correggi l'unità in Home Assistant.

## Fonts

The card works fully offline: it makes no request to Google Fonts or any other server.
The Orbitron, Rajdhani and Righteous fonts (latin subset) are embedded in `air-fryer-card.js`. They are licensed under the SIL Open Font License 1.1, see [OFL.txt](OFL.txt).

## License

MIT (code), see [LICENSE](LICENSE). The embedded fonts: SIL Open Font License 1.1, see [OFL.txt](OFL.txt).
