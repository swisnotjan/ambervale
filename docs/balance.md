# From the first oak to the trading fleet

These are deterministic economy tests and automated playthroughs. They estimate pacing under stated control policies. Players will spend different amounts of time looking around, learning the controls, playing with the animals and deciding which orders to fill.

## Where the resources go

The [production comparison](../tools/balance-compare.ts) holds tool strength and chapter progression constant and tries three ways of spending a similar amount of work. Each trial runs the harvest and crafting math in memory. We compared 64 seeds for each design.

| Prototype | Median hits | Region changes | Share of work in older areas | Peak new recipes at once |
| --- | ---: | ---: | ---: | ---: |
| Tools only | 20,162 | 4 | 0% | 0 |
| Choose building plots | 19,083 | 50 | 63% | 8 |
| Story orders | 19,075 | 50 | 63% | 1 |

A linear tool ladder left most regions behind. Both orders and plots gave older resources a second life. Orders introduced one recipe at a time, so that is how the valley teaches the workshop. The full building system opens when the player already knows the ingredients.

## Early landmarks

The [price experiment](../tools/pacing.ts) keeps the current gathering mechanics fixed and changes only the bills. It replays the original bills, doubles prices after the first five orders and then tries the individually authored prices. Each row is a median across 64 seeds using the active profile. Times are cumulative minutes, except the last column.

| Prices | Grotto | Fields | River | Snow | Beacon | Changes | Longest uninterrupted stop |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1.0 bills under the 2.0 engine | 2 | 9 | 18 | 34 | 61 | 44 | 105 s |
| Double | 2 | 12 | 27 | 52 | 95 | 44 | 210 s |
| Individually tuned | 2 | 11 | 26 | 54 | 106 | 52 | 182 s |

The tuned recipes keep the first destination close. A later delivery might call for anchors, meals and canvas, putting the player back in older locations with much stronger equipment. In the hold profile, the early unlocks arrive at roughly 2, 15, 35 and 72 minutes. The beacon takes about 132 minutes.

## After the beacon

The [harbor test](../tools/harbor-balance.ts) starts from an earned campaign save, spends skill points, improves tools, buys gilding when possible and rotates through the five districts. It accepts actual cargo prices, fieldwork and coin requirements. It includes a time allowance for travel, menus, pickups and upgrades. A player can also choose to finish one district first.

| Policy | Story | Additional time to 50 builds | First shipment¹ | Median shipment | Longest continuous harvest² |
| --- | ---: | ---: | ---: | ---: | ---: |
| Active | 106 min | 788 min | 79 s | 6 min | 11 min |
| Play every invitation | 106 min | 773 min | 75 s | 6 min | 2 min |
| Auto harvest | 132 min | 905 min | 69 s | 7 min | 9 min |
| Fast tapping after the beacon | 106 min | 633 min | 71 s | 5 min | 10 min |
| Collector | 169 min | 877 min | 107 s | 6 min | 11 min |

Each policy has 32 seeds. ¹ Measured from the first focused order after initial tool purchases. ² Includes the first voyage from each district. The voyage time is excluded from the build column. Each number is a separate median.

- **Active** taps every 235 ms. The campaign models an aimed hit on 15% of strikes and collects 85% of special plants. The harbor model schedules spark opportunities and respects source changes. Breaking a source takes at least 440 ms before the next simulated strike.
- **Play every invitation** uses the active campaign, then accepts each invitation. The score model uses one, two or three stars with 12%, 56% and 32% probability. Time includes the diversions. They are entirely optional.
- **Auto harvest** uses the hold campaign and then keeps harvesting without sparks or plants. It can skip upgrades requiring a wild plant and still complete every district. Manual actions still select regions, craft and deliver.
- **Fast tapping** uses the active campaign and a 100 ms tap interval after it. **Collector** prioritises pickup and discovery. An extra stress case fixes random rolls at 0.999999. Even this one finishes all five districts, using the guaranteed drops.
- The separate campaign script also has a synthetic upper bound called `perfect`. It counts every strike as a spark. That is impossible in the browser, so it is excluded from the estimates above.

## Why keep playing

The first five shipments can put one building in every district. The next stages take two, three and eventually four loads. A finished district can be visited, recolored and used for voyages while the others are still growing. Ten routes draw on local specialities and alternate imported goods. A district earns two percentage points of yield per shipment through load 25. After that, its additional bonus is `floor(12 × log₂(1 + voyages / 5))`. The next voyage remains available after all the named milestones.

A gilded source first appears after 11 clears, then every 37 clears. The first and every fifth interval guarantee a curio from among the least developed pieces in that region. A completed piece drops out of the pool. Ordinary rares are guaranteed at least once per eight clears. These bounds prevent bad luck from stopping progress.

### Adjustments from playtesting

A launch-style request board allowed a completed campaign stockpile to fill 25 requests in succession with zero new hits. We kept each pending request and changed its replacement after the beacon. The next run from the exact same campaign save used 2,209 more hits for 25 requests. The player held 35,324 coins before buying the last tool upgrades.

The first version of the companion rewards added 41 minutes to a run accepting every invitation. Local bonuses and curio stars now affect the bundles. Stars contribute to appropriate harbor work. Once the bond is full, the invitation is less frequent and the bundle larger. The repeated 32-seed comparison used 115,284 median post-story hits including the five test voyages, versus 135,074 for the direct route. A missed invitation never expires.

## Lighthouse lenses

The [surplus test](../tools/surplus.ts) simulates 108 journeys from a new game to a complete port plus 75 voyages. It uses three control profiles, three spending rules and twelve seeds for each combination. The player rotates districts, upgrades tools and buys gilding when possible. Each column gives a separate median. Times are cumulative hours from the first tree. Stock counts the two most common materials from each of the five regions after the last voyage.

| Player | Lens purchases | 50 builds | Last lens | 75 voyages | Stock |
| --- | --- | ---: | ---: | ---: | ---: |
| Active | None | 14.9 | — | 26.2 | 1,054,878 |
| Active | First chance | 14.9 | 22.3 | 26.2 | 571,286 |
| Active | Keep a reserve | 14.9 | 22.3 | 26.2 | 570,085 |
| Auto harvest | None | 17.3 | — | 30.1 | 818,050 |
| Auto harvest | First chance | 17.4 | 26.2 | 30.1 | 361,458 |
| Auto harvest | Keep a reserve | 17.4 | 26.5 | 30.1 | 362,932 |
| Play every invitation | None | 14.7 | — | 26.1 | 1,406,392 |
| Play every invitation | First chance | 14.8 | 22.2 | 26.2 | 972,078 |
| Play every invitation | Keep a reserve | 14.8 | 22.1 | 26.1 | 974,272 |

The first rule leaves everything in the bag. The second tries to craft each available lens after every shipment. The third keeps 2,500 coins, 500 units of resin or reeds, and 2,000 units of each other ingredient on hand when buying. None of the policies changes drops, power or the work needed for the next boat.

With active harvesting and immediate purchases, First bloom arrived at 1.9 hours, Golden hour at 3.5, Moonrise at 6.8, Northern lights at 15.5 and Lantern tide at 22.3. We changed the earliest lens to use resin and ore because the lodge was already consuming the wood a new builder could spare. More than 450,000 common materials left the active player's stockpile by voyage 75, with no change in median time to the last building at this precision.

## Repeat the experiment

```sh
npm run compare -- 64
npm run pacing -- 64
npm run balance -- 64
npm run harbor -- 32
npm run surplus -- 12
```

For the shipping game and the long browser runs, see [Testing](testing.md). The [launch balance notes](https://github.com/swisnotjan/ambervale/blob/v1.0.0/docs/balance.md) cover the first release.

