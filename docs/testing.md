# Testing Ambervale

The suite separates the rules, browser controls and distribution. The release page has no debug object. Browser tests use clean, temporary profiles and never load a personal browser session. Playwright's touch mode emulates input and viewport density. It cannot establish performance on physical phones.

## Reproduce the checks

Use Node.js 24 and a current browser with WebGL 2.

```sh
npm ci
npx playwright install chromium firefox webkit
npm run qa:release
npm run qa:access
npm run qa:routes
npm run qa:completion
npm run qa:graphics
npm run qa:travel
npm run format:check
```

The scripts write local diagnostics to `qa/` and `private/`. Those directories are excluded from Git, the web build and both release archives. The WebGL renderer needs a real or software implementation even when running headlessly.

| Command | What it covers |
| --- | --- |
| `npm test` | Save normalization, all recipes, thresholds, unknown inputs, v1 offer keys and prices, all 50 harbor stages, voyage progression, game rounds and prop geometry |
| `npm run build` | TypeScript, Vite, the standalone document, a self-contained static folder and a versioned offline cache |
| `npm run smoke` | Launch, on-demand media, sound, auto pickup, upgrades, crafting, import, reset, reload and touch rotation with the network disabled |
| `npm run qa:compat` | Static subdirectory, worker and storage fallbacks, graphics errors, two tabs competing for one save and keyboard navigation |
| `npm run qa:photo` | Zoom, pan, two exported PNGs, idle controls, shortcuts and return to harvest on desktop and touch |
| `npm run qa:travel` | Reopens all five landscapes, verifies the mesh bounds and index counts, checks the memory budget and times repeat visits. Runs with keyboard shortcuts and map taps. |
| `npm run qa:graphics` | Uses the QA build to cycle five regions and all lighthouse lenses. Interrupts WebGL in the grove, in a friend's game and in the harbor. Checks renderer errors, the recovered image, harvesting and saving on low and high quality |
| `npm run qa:offline` | An interrupted install, retry, a server shutdown, a cold offline launch, saved progress, music and audio byte ranges |
| `npm run qa:check` | Builds a separate test edition and checks collection physics, sparks, timed plants, all regions, audio and rendering changes, workshop controls, festival unlocks and 33 viewport sizes |
| `npm run qa:port` | Plays through the release UI using earned checkpoints. Checks pinning, the first build, a partial load, gilding, the final building, voyages, repainting, photos, camera and persistence |
| `npm run qa:lenses` | Taps the tower, previews locked and available lenses, checks exact costs, free changes, rotation, saved lighting and coin visibility when returning to the field |
| `npm run qa:outings` | Plays all five games by reading their visible cues. Checks cancellation, the best score, star awards and reloading by touch and by keyboard or mouse |
| `npm run qa:interface` | Repeats the [fourteen-step design review](interface.md) from a new game to a return visit. Uses real clicks on the first two orders |
| `npm run qa:access` | Runs axe-core on 25 states in each viewport, including the late ledger, lighthouse, harbor controls, photography and a friend’s game. Automated checks cannot judge the whole experience |
| `npm run qa:routes` | Starts an order in another region, interrupts, reloads, completes the region and checks that a multi-region order stops before traveling or spending |
| `npm run qa:completion` | Earns the complete collection using the game rules. Checks 22 milestones, additional voyages, unlocked colors and reloading in the shipping UI |

`npm run qa:migrate -- /path/to/Ambervale-web.zip` accepts the [original web archive](https://github.com/swisnotjan/ambervale/releases/download/v1.0.0/Ambervale-web.zip) or the [2.0 release](https://github.com/swisnotjan/ambervale/releases/download/v2.0.0/Ambervale-web.zip). An optional second argument is a save from that version. The script starts a private loopback origin, installs the original game there, interrupts an update and tests the old version offline. It then completes the install, leaves the old scope and starts the updated game without a network connection. The test compares everything already earned, checks English order text and confirms a new hit survives reloading.

## Full playthroughs

The long runs are separate from routine release checks. To run them after the shorter suite, use the commands below.

```sh
npm run qa:mouse
npm run qa:touch
npm run qa:campaign -- --fast
npm run qa:postgame -- qa/fast/session.json
npm run qa:voyages -- qa/postgame/session.json
```

The first two play the shipping HTML using only public controls, with no free items or clock changes. The longer keyboard scripts read the separate QA edition. For acceleration, the frame clock advances 90 ms for every rendered frame. The tests still press keys, choose each upgrade, wait for materials, craft orders and make deliveries. They do not set balances or publish the QA build.

The postgame check starts at the real campaign export. It meets five animals, completes 25 requests, buys the remaining rank-eight tools, spends skill points and confirms that the original eleven milestones remain available. The harbor script rotates the districts, saves after each shipment and reopens the game at checkpoints. It aims for 125 construction shipments followed by 25 voyages. To resume, pass its own `session.json` as the next input.

## Browser run notes

- A mouse run in the English release completed 30 orders with 17,262 strikes, 2,649 aimed sparks, 227 special plants and 11,887 crafted batches. The game clock recorded 5,073 seconds with no time acceleration.
- The touch run finished all 30 orders with 17,372 strikes, 2,498 aimed sparks, 214 special plants and 11,887 crafted batches. It reached Amberport at 5,160 seconds of game time. Both runs resumed from exported checkpoints after an interruption. The clock excludes time in menus and outside the game.
- The accelerated keyboard campaign reached the beacon and restored its save after 17,650 hits, 2,160 aimed sparks, 234 plants and 11,887 crafted batches. The game clock recorded 5,251 seconds. This is accelerated game time.
- The updated trade board took that same save from 17,650 to 19,859 hits for its first 25 deliveries. All five tools reached rank eight at 20,248 hits. The player reached level 42 with the eleven launch milestones.
- A separate 2.0 keyboard run started from the earlier 18,030-hit export with all five tools at rank eight. The test reloaded at 45 shipments and reached the last building at 150,247 hits, 13,966 aimed sparks, 2,007 wild plants and 44,342 seconds of accelerated game time. It completed all 125 shipments and all 125 curio stars. This route started before the price adjustment on the request board.
- Continuing that same session, the fleet completed five voyages from each of the five districts. The final reload kept 50 buildings, 25 voyages, all 66 spent skill points, 187,515 hits, 16,981 sparks and 2,521 wild plants. The accelerated clock showed 55,442 seconds. The harbor and bag both reopened from this checkpoint.
- The save from the last building was also used to craft First bloom and Golden hour with earned supplies. Installing the faster travel update over that version retained both lenses, the selected sunset, all five districts and the remaining resources after an interrupted install and a successful retry.
- The 2.1 download ships with 181 media files. At the first oak Chromium and Firefox had created 25 media URLs, and the Windows WebKit test port had created 13. The other files stayed encoded until first use. Both the native decoder and the older browser fallback reproduced all 181 files byte for byte in Chromium.
- The live Pages check compared all 193 public game files to the build. After installing offline play from Settings, the test cleared the browser's HTTP cache, cut the network and reloaded. The 191 saved files covered progress, the valley map, music and requests for parts of the recordings.
- The 1.0 offline upgrade check covered both a new player and a finished profile with 15,176 hits. It retained every previously owned material and the tool and skill levels. Two 2.0 cases retained the five districts, their construction progress and the active project. One had 25 shipments and 30,717 hits, the other 75 shipments and 78,879 hits.
- The viewport matrix covers widths from 320 to 2,560 and heights from 320 to 1,080. It includes a late-game inventory, ports, trade offers, the collection, skill mastery and gilded tools.
- Automated accessibility scans of 25 desktop and 25 mobile views reported no remaining violations for the rules tested. Manual keyboard checks cover the field, dialogs, zoom, focus and reduced motion.
- Two simulated routes with companion games reached all 22 milestones at 200,188 hits with 25 voyages and 232,234 hits with 75 voyages. In both cases the release interface displayed all 22 awards and launched another voyage. It retained every unlock after reloading.
- Each graphics run completed 30 visits to Amberport and 180 previews. Geometry, texture and program counts stabilized after the first circuit. Before the fix, leaving the harbor after a WebGL interruption attempted to delete objects belonging to the previous context. Both quality settings now recover through all three interruptions without that error.

See [Balance](balance.md) for controlled experiments and estimated run lengths. [The 1.0 browser results](https://github.com/swisnotjan/ambervale/blob/v1.0.0/docs/testing.md) refer to the launch economy.

## Returning to a region

Late orders often send the player back and forth. The [travel test](../tools/travel.mjs) starts in the fields after the beacon and uses the same sequence of visits with each build. It measures from the start of the travel transition until the landscape is playable again. The shorter component is time inside the world loader. The numbers below are medians of repeated visits in Chromium. They include no time spent choosing a destination.

| Route | Visits / returns | Return before | Return after | World loader before | World loader after | Terrain reused |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Five regions, keyboard | 19 / 15 | 612 ms | 264 ms | 352 ms | 7 ms | 15 of 15 |
| Touch map, short trips | 11 / 7 | 548 ms | 264 ms | 297 ms | 7 ms | 5 of 7 |

The renderer releases GPU buffers on departure and keeps a bounded set of terrain arrays while the tab is visible. The observed peaks were 121.7 MiB on the desktop route and 35.9 MiB on the touch route. A different restoration state invalidates the region. The game also discards these arrays when the tab is hidden or the graphics context is lost. Devices reporting 2 GiB of RAM or less skip this cache.

On drivers supporting parallel shader compilation, the game prepares the waterfall and reflection shaders before the first river visit. The [graphics test](../tools/graphics.mjs) also checks the memory cap on each circuit and checks that every simulated context loss clears the cache. Neither test sets a minimum frame rate.

## Captures

`npm run qa:gallery` writes full-frame screenshots of the shipping build to [images](images). Later states are snapshots earned by the same rules as a new game. `npm run capture` also needs FFmpeg on the path. It records only the game's Chromium tab and its mix bus, then edits the recordings together with the existing Ambervale soundtrack. `npm run qa:timing` measures animation frame intervals for individual regions.

