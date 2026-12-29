# Designing Ambervale

## Start with a single decision

A lit oak stands between a dark canopy and a bare patch of grass. The axe and four brackets sit directly on the trunk. The first hit kicks a piece of wood toward the ground. A player can chase it, or let it fly into the bag. Mira asks for eight logs so the first decision is simply whether to click again or hold.

We compared three ways to spend the wood. See the [experiment](balance.md) for the assumptions and results. The story follows thirty orders from the valley’s residents. Each chapter pays off in the same scene the player has been working in. The player gets to learn each production chain before it feeds a more complex one. Once the beacon is lit, the player picks the next project.

## Give the player control of the pace

A harvest can be one click, a sustained press, a toggle or a trip started from Orders. That last option stops when all materials required from the current region are either in the bag or already in flight. Opening the ledger banks the drops. The player chooses when to spend anything.

A gold spark rewards an aimed hit. A missed spark costs nothing. Rare resources have a ceiling on bad luck. Each region tracks its own harvest, so changing locations keeps all work in progress. There is no missed-day penalty. A friend’s game waits until the player accepts, then grants a reward on a scored round. Leaving a round early keeps the invitation.

The [Project Horseshoe report on cozy games](https://www.projecthorseshoe.com/reports/featured/ph17r3.htm) informed the emphasis on safety and pace. [Xbox Accessibility Guideline 107](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/107/) prompted a review of repeated input. Keyboard alternatives, reduced motion and a separate auto-harvest button came out of that review.

## Give the next hour a different shape

At the lighthouse, the world opens up into five independent projects. The first is a short introduction to building. Later work pairs a regional task with a bill of goods from multiple places. Materials are shared across the whole valley. Work already performed in one district also counts while the player is tracking another. The route through that work is up to the player.

Buildings change the island and raise local yields. Curio stars improve secondary materials. Friendship adds bonuses to both. Gilding uses the coins and rarities saved through trading. After each district reaches its tenth stage, its recurring voyages improve yields more slowly. The next roof colors unlock at specific shipment counts. The player can always inspect the next destination.

After the beacon, the next request in each slot is for the fleet. Bigger orders give stockpiles a purpose. The three roles stay familiar, with one request each for raw goods, workshop output and special finds. Neither opening the board nor upgrading from an earlier save rerolls a promised reward.

For the balance model we drew on [The Math of Idle Games, part I](https://www.kongregate.com/en/pages/the-math-of-idle-games-part-i) and [part III](https://www.kongregate.com/tl/pages/the-math-of-idle-games-part-iii). The local simulation and browser runs test these choices using Ambervale’s own progression.

## Interface and feedback

The [interface walkthrough](interface.md) follows the first hit, every dock panel, the first delivery, a trip to the map and the same game at phone size. One small card tracks the next useful count, choosing a material in the current region first. The same place shows when crafting or delivery becomes possible. The dock stays under the player's hand as the ledger slides in. Full catalogues, detailed odds, settings and the keyboard reference remain available on demand.

We looked at the hierarchy in the [Farmstead UI Kit](https://saczland.itch.io/farmstead-ui/devlog/1872118/inside-farmstead-ui-kit-inventories-shops-and-everyday-farm-menus), the [Cozy Farming UI Kit](https://nexavisuals.artstation.com/projects/31lm6v) and the [Crashlands crafting retrospective](https://www.gamedeveloper.com/design/how-we-unbroke-our-crafting-system). The screens and illustrations were built for Ambervale. The [game feel article](https://www.gamedeveloper.com/design/squeezing-more-juice-out-of-your-game-design-) and [Kao and colleagues’ CHI study](https://hcirxiv.org/2024.chi.757/) informed the questions we asked about impact timing and readability.

## The world behind the buttons

The reference images suggested a high, almost parallel view, warm side light, bright pockets on the ground, one dominant silhouette and a dense edge to the frame. The camera is [orthographic](https://threejs.org/docs/pages/OrthographicCamera.html). The tree, ore, stalks, river and ice are meshes in a shared 3D space. Resource models use a separate wear shader. A worker prepares the next shape while the current one is on screen. Visitors, falling leaves, water, drifting snow and lights move at different rates. Ambient effects stay separate from the strike.

The foliage uses broad groups of tones and brighter exposed leaves. We studied [tree lighting](https://doi.org/10.1145/1179849.1179908) and [local ambient occlusion in voxel worlds](https://0fps.net/2013/07/03/ambient-occlusion-for-minecraft-like-worlds/) when choosing how to keep small blocks legible. The harbor uses the same rendering pipeline with a separate orbit camera and its own ocean surface. Its buildings are assembled from the current district states. The roof palette is a saved choice.

Long voyages left the fleet with a surplus of timber, ice and coins. We wanted something worth saving them for that players could enjoy during the next harvest. The lighthouse can now change the light in all five regions. Each lens moves the light source, changes the sky and reflections, and brings its own movement, from falling petals to floating lanterns. The mine keeps its local pools of warm light. See [the lighthouse](images/lenses.webp) and [one result at the river](images/northern-lights.webp).

Tapping a lens previews it on the island, even when it is locked. The player's workshop, odds and supplies stay untouched. Crafting it takes a separate press. Players can keep everything they earn, switch back to daylight for free, or ignore this collection entirely. The [spending experiment](balance.md#lighthouse-lenses) checks what happens to other projects if a player chooses to make every lens immediately.

[Sound](audio.md) begins on the first input. The playback graph follows [MDN's Web Audio guidance](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices). Closing a scene or hiding the game releases or pauses its active voices.

