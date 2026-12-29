# Audio

Ambervale ships 41 local MP3 recordings, about 14.2 MB. Instrumental music, ambience, strikes and interface sounds were made specifically for the game with OpenAI Sound. The audio graph plays, positions and mixes these recordings.

## Music and environments

| File | Length | Material |
| --- | --- | --- |
| `music-1.mp3` | 96 s | Sun through leaves. Guitar, soft piano and cello |
| `music-2.mp3` | 108 s | A light in the window. Harp, piano, celesta and strings |
| `music-3.mp3` | 106 s | Field paths. A wooden flute answers the mandolin and guitar |
| `music-4.mp3` | 115 s | Under the bridge. Harp and sustained clarinet |
| `music-5.mp3` | 116 s | The amber vein. Marimba and cello in a cavern |
| `amb-forest.mp3` | 41.4 s | Leaves overhead and a pair of calling birds |
| `amb-mine.mp3` | 40.8 s | Air in the shaft and distant drops |
| `amb-meadow.mp3` | 41.5 s | Dry stalks, wind and insects |
| `amb-river.mp3` | 41.8 s | Shallow water, ripples and splashes |
| `amb-snow.mp3` | 40.7 s | Wind and branches among snowy pines |

The five themes run for just over nine minutes. A track can finish naturally when the player travels. The five ambience loops have a 2.4 second crossfade at the seam. The music was mastered between −21.6 and −21.4 LUFS integrated, and environments between −23 and −22 LUFS. At Amberport the soundscape changes to water, then returns to the previous region on departure.

## Harvest and interface

Each material has four impact recordings and a separate final strike. In the grove these are `wood-1.mp3` through `wood-4.mp3` and `break-wood.mp3`. The cave sends strikes through a filtered stereo echo. The friendship games use the existing effects, including the echo of each crystal lighting up.

| Group | Sounds |
| --- | --- |
| `wood` | Bark, splinters and a trunk cracking |
| `stone` | Rock chips, scree and a short metallic ring |
| `grass` | Sickle swing, cut stems and rustling sheaves |
| `water` | Splashes, bubbles and spray |
| `crystal` | Cracking ice and a fading glass tone |
| `tap` and `open` | A wooden button, a clasp and pages |
| `pickup` and `rare` | Small clicks and a chime for discoveries |
| `craft` and `quest` | A hammer on the anvil and a separate success cue |

FFmpeg was used for editing the recorded material, EQ, loudness adjustment, peak control and 44.1 kHz MP3 encoding. The game and the portable HTML share the same recordings. The project includes the final sounds in [public/audio](../public/audio). The [browser checks](testing.md) cover decoded buffers, music playback, mute, travel, the fallback player and offline audio byte ranges.
