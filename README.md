# Ambervale

[**Play in your browser**](https://swisnotjan.github.io/ambervale/) · [Download the single-file game](https://github.com/swisnotjan/ambervale/releases/latest/download/Ambervale.html) · [All releases](https://github.com/swisnotjan/ambervale/releases)

A storm took out the lighthouse. Help Mira fix her timber cart, open the mountain trail and carry light back to the coast. After the beacon shines again, build a home for the fleet at Amberport.

[![An oak in Amber Grove, with a red squirrel on the path](docs/images/forest.webp)](https://swisnotjan.github.io/ambervale/)

## Your first minute

1. Click, tap or hold the oak. Sweep over logs or let them fly into the bag.
2. Watch Mira’s portrait. When the card turns green, open it and deliver the wood.
3. Choose **Gather** on the next order to work until this region’s share is ready. The separate tool button keeps harvesting until you pause. You can still hit gold sparks and pick wild plants.
4. Craft the whole order in one go, or open the anvil to make your own batches. Select your current location to see the valley map.

There are no deadlines, streaks, accounts or in-game purchases. The game pauses when its tab is hidden. It runs locally on your device.

| Copper Grotto | Golden Fields |
| --- | --- |
| ![Mining by lantern light](docs/images/mine.webp) | ![Harvesting wheat](docs/images/meadow.webp) |
| **Stillwater** | **Moonridge** |
| ![Fishing below the waterfall](docs/images/river.webp) | ![An ice deposit at dusk](docs/images/snow.webp) |

## Beyond the first harvest

- Follow 30 story orders through five regions. Learn 25 recipes and improve five tools from rank 1 to 8. There are 66 points to spend across ten skills.
- Meet a squirrel, a mouse, a hen, a duck and a hare. A gift signals an invitation to play. You can leave a round early and try again later.
- Find 25 curios in gilded sources. Extra copies earn stars and increase local yields.
- Fulfill requests for the residents. Every five deliveries light up another region. The fleet brings 30 new requests after the story.
- Choose your next district at Amberport. Deliver 125 shipments to build and expand the lodge, foundry, bakery, docks and observatory. Choose roof colors, gild your tools and send ships beyond the bay. Voyages keep coming.
- Visit the lighthouse to try a new sky over the valley. Build five times to craft your first lens. The last one, Lantern tide, is a reward for completing the port and sailing 50 voyages. Try every lens for free before spending supplies.

[Bag](docs/images/bag.webp) · [Orders](docs/images/orders.webp) · [Craft](docs/images/craft.webp) · [Valley map](docs/images/map.webp) · [Curios](docs/images/curios.webp)

<details>
<summary>See a completed Amberport and the lighthouse collection</summary>

![All five districts around the beacon](docs/images/amberport.webp)

| Moonrise in the grove | Northern lights over Stillwater |
| --- | --- |
| ![Moonrise through a golden oak](docs/images/moonrise.webp) | ![Turquoise and violet reflections on the fishing pond](docs/images/northern-lights.webp) |
| **At the lighthouse** | **Lantern tide** |
| ![Choosing a lens to craft](docs/images/lenses.webp) | ![Paper lanterns drift over the island](docs/images/lantern-tide.webp) |

</details>

## Controls

| Key | Action |
| --- | --- |
| Space | Harvest once or hold |
| A | Start or pause ongoing harvest |
| E | Collect nearby drops |
| Q / F | Hit a spark / pick a wild plant |
| V | Greet a visitor or accept an invitation |
| 1–5 | Travel to an unlocked region |
| B / T / C / K / J | Bag / tools / craft / skills / orders |
| M / P | Valley map / Amberport after the story |
| L | Open the lighthouse in Amberport, then preview lenses with 1–6 |
| H | Photo mode, or save a harbor photo |
| Esc / F1 | Back or settings / help |

In photo mode and at the harbor, drag to move the camera, pinch or scroll to zoom, and press **0** to reset. Arrow keys and **+** and **−** work too. Press **Enter** to save a photo in the valley. In a friend's game, use the number keys shown on the targets or **Space** to fish.

## Saves and offline play

Use a browser with WebGL 2. Sound starts on your first interaction. A downloaded **Ambervale.html** includes the art, fonts and recordings. Open it directly without a server or Node.js. The full archive includes **Play.cmd** for Windows. On older WebKit versions without Web Audio keep the accompanying `public/audio` folder beside the standalone file.

On the web, choose **Settings → Save for offline play** in supported browsers. Wait for **Ready offline**. To finish installing a new version, open the site online, give the update time to download, then close all Ambervale tabs and reopen it.

Your save belongs to the browser and site, or to the local file. Before changing device, browser, URL or file location, choose **Settings → Save a copy**. Use **Load save** at your destination. Both the new game and the website accept 1.0 and 2.0 saves. A Beacon order already under way keeps its original price. Existing requests stay on the board until you deliver them. The lighthouse recognizes any construction and voyages you have already completed.

## Development

The project uses TypeScript, Three.js and Vite. The scene and simulation run locally. No backend or API keys are needed. The test environment uses Node.js 24.

```sh
npm ci
npm run dev
```

`npm run build` type-checks the game, builds the static site in `dist/` and packs `Ambervale.html`. Use `npm run preview` to serve the build locally. For a static host, publish the contents of `dist/` with their relative paths intact. `npm run archive` creates `Ambervale-web.zip` and a complete project bundle, `Ambervale.zip`.

To include the link preview on a public host, set `AMBERVALE_SITE` to the HTTPS directory of your deployment before building. The [cover](docs/images/share.png) is separate from the offline cache.

The prepared sprites are checked in. Run `npm run art` only to cut the [source atlases](art-source/prompts.md) again. Third-party notices are included in [the distribution](public/THIRD_PARTY.txt).

[Design notes](docs/design.md) · [Interface review with before and after captures](docs/interface.md) · [Balance experiments](docs/balance.md) · [Testing](docs/testing.md) · [Audio](docs/audio.md)

