# Interface review

I started a new save on the [public build](https://swisnotjan.github.io/ambervale/) at version [1.0.0](https://github.com/swisnotjan/ambervale/releases/tag/v1.0.0). I followed the first two requests, checked each panel, tried the same flow in portrait, and inspected the map, settings and help. The captures below follow the order of the walkthrough. The pairs show the public Russian launch followed by the English update. This is a design inspection and browser playtest. No external players took part.

## What to keep

The lit trunk, the moving axe, the little pieces landing in grass and the squirrel already teach the first action. Keep those signals. Put the next decision where the player is already looking. An action the player has learned should remain easy to find without interrupting the next hundred swings.

## Walkthrough

**Friction** means the screen can lead to the wrong action or a pause to work out the next step. **Watch** means the action works and the signal could be clearer. No path was blocked in the initial walk. I repeated it on the new build and verified the next order and reload. The screenshots are full-frame WebP captures. The first ten use a desktop viewport and the last four use a 375 × 667 portrait viewport. Position, rolled drops and visiting wildlife naturally vary between sessions.

The first version of the repeat test also caught a lost click during camera easing just after closing the ledger. A press at the returning tree’s destination now lands. A visible gift, visitor, plant or drop still takes priority.

Run `npm run qa:interface` to repeat the English route in a clean browser context. Add `-- --docs` to replace the captures in this document.

### 1. First oak

**Watch** · The axe and distinct trunk read immediately. Both top-left place and lower map open the map. A row of equally weighted framed labels and three zero counters compete with the oak and Mira. Keep focus on oak, supplies and the next request.

**Checked in 2.0** · The map is the location button. Only coins stay in the top bar. The axe, brackets, durability and a short first-use prompt sit on the oak. The five illustrated buttons stay in one place.

<details>
<summary>View 1 · First oak in 1.0 and 2.0</summary>

![First oak in Ambervale 1.0](audit/01-arrival.webp)

![First oak in Ambervale 2.0](audit/v2-01-arrival.webp)

</details>

### 2. First hit

**Friction** · Wood springs from the exact impact. The tutorial now pulls the eye to the very top while the resource is moving near the ground, and the previous instruction remains. A single changing cue next to the action is easier to follow.

**Checked in 2.0** · A brief pickup cue replaces the first hint. Motion and stack counts show where the wood goes. The basic hint disappears on the first hit and stays gone on a return visit.

<details>
<summary>View 2 · First hit in 1.0 and 2.0</summary>

![First hit in Ambervale 1.0](audit/02-harvest.webp)

![First hit in Ambervale 2.0](audit/v2-02-harvest.webp)

</details>

### 3. Bag

**Friction** · Item art and a highlighted slot help recognition. Four appearances of the location, a redundant how-to paragraph, and duplicated zero counts make a one-item bag busy. Unowned items appear in the owned filter, and the navigation bar moves under a stationary pointer.

**Checked in 2.0** · Opening the bag collects airborne drops. Owned shows only items on hand. Other filters, Curios and Milestones keep discoveries accessible without filling the default grid.

<details>
<summary>View 3 · Bag in 1.0 and 2.0</summary>

![Bag in Ambervale 1.0](audit/03-bag.webp)

![Bag in Ambervale 2.0](audit/v2-03-bag.webp)

</details>

### 4. Tools

**Watch** · An upgrade preview with numeric deltas is useful. Coin balance repeats in the top bar, rule and payment rows. The key condition is buried under the bill and generic help.

**Checked in 2.0** · The tool, its rank and the next change appear together. The footer follows the first unmet condition. It opens the order, directs the player to supplies or performs the upgrade.

<details>
<summary>View 4 · Tools in 1.0 and 2.0</summary>

![Tools in Ambervale 1.0](audit/04-tools.webp)

![Tools in Ambervale 2.0](audit/v2-04-tools.webp)

</details>

### 5. Workshop

**Friction** · The first workshop shows five locked recipes and a second catalogue control. The location and material are actionable, yet the path to the first recipe is below several lines of flavour text.

**Checked in 2.0** · One recipe previews the first unlock. All recipes opens the catalogue. Once there are choices, the next locked recipe appears alongside known ones.

<details>
<summary>View 5 · Workshop in 1.0 and 2.0</summary>

![Workshop in Ambervale 1.0](audit/05-craft.webp)

![Workshop in Ambervale 2.0](audit/v2-05-craft.webp)

</details>

### 6. Skills

**Watch** · Every perk has both an explanation and a stat line. Only part of the list fits and the spend button is small. Put the result in the main line with units, describe effects in plain English and enlarge the button.

**Checked in 2.0** · All seven initial skills fit at desktop height here. Names, brief effects and numeric changes share a row. Three mastery skills appear at level 37.

<details>
<summary>View 6 · Skills in 1.0 and 2.0</summary>

![Skills in Ambervale 1.0](audit/06-skills.webp)

![Skills in Ambervale 2.0](audit/v2-06-skills.webp)

</details>

### 7. Orders

**Friction** · The resident and specific world change give the order a reason. The same wood goal appears three times, plus multiple progress scales and a disabled second tab. The action should say exactly what will happen.

**Checked in 2.0** · One illustrated chapter header and one bill replace the repeated goal. Requests appear once available. The next action is always in the footer.

<details>
<summary>View 7 · Orders in 1.0 and 2.0</summary>

![Orders in Ambervale 1.0](audit/07-orders.webp)

![Orders in Ambervale 2.0](audit/v2-07-orders.webp)

</details>

### 8. Delivery ready

**Watch** · The new yellow oak and green check tell the story without instructions. A secondary dot, tutorial card and heading repeated the same success. A glowing temporary bush already has a timer and its own pictorial language.

**Checked in 2.0** · Only the pinned card turns green. It becomes a delivery action. The button for ongoing harvest appears after learning the basics.

<details>
<summary>View 8 · Delivery ready in 1.0 and 2.0</summary>

![Delivery ready in Ambervale 1.0](audit/08-ready.webp)

![Delivery ready in Ambervale 2.0](audit/v2-08-ready.webp)

</details>

### 9. Second order

**Friction** · The next request refreshes immediately after delivery. Two separate popups, a renewed request and conflicting forms of the same shortage (2/40, 0/4, 38) compete. Use one compact reward, name the output and make the shortage actionable.

**Checked in 2.0** · One short reward announces the recipe. A single missing-material count accompanies the order. The play icon starts a local harvest that stops as soon as the needed stock is on its way.

<details>
<summary>View 9 · Second order in 1.0 and 2.0</summary>

![Second order in Ambervale 1.0](audit/09-followup.webp)

![Second order in Ambervale 2.0](audit/v2-09-followup.webp)

</details>

### 10. Map

**Watch** · Clear names and lock states on strong environmental art. The panorama briefly appears blank on the first network load. District pins and hotspots expose duplicate names in the accessibility tree. Preload quietly and keep one accessible option per stop.

**Checked in 2.0** · The map preloads. Each stop has one button in the keyboard order and one large additional pointer target. A locked pin reveals the order required.

<details>
<summary>View 10 · Map in 1.0 and 2.0</summary>

![Map in Ambervale 1.0](audit/10-map.webp)

![Map in Ambervale 2.0](audit/v2-10-map.webp)

</details>

### 11. Portrait arrival

**Watch** · Portrait preserves most of the oak but the top occupies two rows on each side. The tiny dock captions are barely legible. Keep generous illustrated targets and move the map into the location switcher.

**Checked in 2.0** · Top corners group the place, level, coins and settings. The order and auto-harvest button leave the tree, berries and squirrel reachable.

<details>
<summary>View 11 · Portrait arrival in 1.0 and 2.0</summary>

![Portrait arrival in Ambervale 1.0](audit/11-pocket.webp)

![Portrait arrival in Ambervale 2.0](audit/v2-11-pocket.webp)

</details>

### 12. Portrait workshop

**Friction** · An ingredient route exists, but six greyed controls obscure it before the player can craft. Make collecting the missing resource the main action, then show batch controls when the recipe is affordable.

**Checked in 2.0** · The workshop switches from a path to the missing ingredient to batch controls as stock arrives. Quantity shortcuts appear only when useful.

<details>
<summary>View 12 · Portrait workshop in 1.0 and 2.0</summary>

![Portrait workshop in Ambervale 1.0](audit/12-pocket-craft.webp)

![Portrait workshop in Ambervale 2.0](audit/v2-12-pocket-craft.webp)

</details>

### 13. Settings

**Friction** · Independent audio sliders and clear switches work. The floating scroll arrow overlaps file actions. Continuous gathering is buried despite being useful after a few minutes. Give that control a direct route and keep file operations separated from reset.

**Checked in 2.0** · Audio, gameplay, graphics and saves have separate rows. A dedicated scrolling affordance sits outside the scrolling content. Reset keeps its own confirmation.

<details>
<summary>View 13 · Settings in 1.0 and 2.0</summary>

![Settings in Ambervale 1.0](audit/13-settings.webp)

![Settings in Ambervale 2.0](audit/v2-13-settings.webp)

</details>

### 14. Help

**Watch** · Distinct small illustrations make sections scannable. Long paragraphs mix familiar controls with hidden mechanics. Use short specific lines, surface keyboard hints on demand and leave the full reference inside Help.

**Checked in 2.0** · Short illustrated instructions live here. Keyboard shortcuts follow. Harvest hints can be turned off in Settings, and a returning player skips the opening prompt.

<details>
<summary>View 14 · Help in 1.0 and 2.0</summary>

![Help in Ambervale 1.0](audit/14-help.webp)

![Help in Ambervale 2.0](audit/v2-14-help.webp)

</details>

## Follow-up at the foundry

The 2.1 review continued into the port. During construction, the stone for the foundry included materials for several recipes. The player had 10,731 of the required 10,752. Both numbers displayed as 10.7k even though the mine still had work to do.

I compared five versions of this card at five viewport sizes. Showing both exact numbers pushed the count past the arrow in a 667 × 375 window. The short count reads **Stone 21 more**. For a target of 10,000 or more, every pickup now changes the missing quantity. Smaller orders keep the familiar pair of numbers. The material list in Orders shows exactly what is still missing.

| Before | After |
| --- | --- |
| ![Foundry walls with two rounded stone counts](audit/foundry-before.png) | ![The same 320 by 568 screen with 21 stones missing](audit/foundry-after.png) |

`npm run qa:port` repeats the foundry case and checks that gathering stops with enough stone. At maximum level, the order ledger and delivery message also stop displaying experience rewards.
