# Quicksand

A little 3D game for iPad and touch screens: jump into the honey or the quicksand, sink, wriggle out, and wash off in the pool.

**Play:** https://ffserenity.github.io/quicksand/

## How to play
- **Left thumb** anywhere on the left side walks. **⬆ button** jumps. **Drag** anywhere else to look around, **pinch** to zoom.
- Keyboard: WASD or the arrow keys, space to jump, drag with the mouse to look, wheel to zoom.
- **In the honey and in the quicksand** you sink slowly. Every jump heaves you up a little; when only your feet are in, the next one pulls you out with a pop. Pushing towards the bank while you jump gets you out faster. Holding the button works too, just slower.
- **Honey** is thick and clingy: it pulls threads when you climb out, runs down and drips off, and a film stays on.
- **Quicksand** gives way a little more, both down and up. It slides, piles up and loses its ripples where you dig about in it. One half of it is purple: you take on the colour of the side you are in, or both if you stand on the line.
- **The rainbow pool** is coloured in layers, like sand in a bottle: pink, orange, yellow, blue, purple. Every part of you keeps the colour of the deepest layer it has been in, so the deeper you go, the more stripes you come out with. The next dip paints over the old one. Coloured feet leave coloured footprints for a while.
- **Whatever you went into sticks** to exactly the parts that went under, and stays on until it is washed off. Go into both: sand sticks thickest to honey.
- **In the pool** it comes off where the water reaches. Jump in the water to duck right under and get your hair clean. The water goes cloudy, in the colours that come off you, then clears again.
- **Sand makes flowers grow.** Come out of a pool, go onto the grass and stand still: she shakes herself, and wherever the grains land flowers come up in their colour. Sandy feet leave a trail of them, and landing from a jump scatters a few more. Honey makes sunflowers. Shaking off clean water makes the flowers round her grow bigger. There is a big open field for them past the quicksand, at the end of the path; they are still there next time, up to 1500 of them.
- **The steam house has a cannon in its chimney.** Step onto the hatch in front of it, under the bouncing arrow: up the pipe you go, and look out at the top. Tap a pool, swipe, or push the left thumb sideways to choose where to go, then jump to fire. Left alone, it goes off by itself.
- **There is a glowing cave under the pools.** Sink all the way without jumping and you slip through into it. Its walls are painted all the way round with glowing pictures, which brighten as you come near. Five stars are waiting there: on the ground, in the lake, and up on the mushrooms, which are springy. Each one sends a ring of light over the pictures. With all five the lotus in the lake opens and its light carries you back up, with your colours still on. Little lights show the way, and stars you can't find come to you after a while.
- **Nothing can go wrong:** there is no way to lose, and always a way back up.
- On an iPad: Share → Add to Home Screen gives full screen, and it then works without a connection.

Still a prototype: the feel comes first, more things to do come later.

## Two looks
The game is drawn as a storybook: thick grass, lavender, fluffy trees, misty mountains, a round character. The first look, made of blocks, is still there with `?old` at the end of the address. The rules are the same code; only `src/painted.js` and the character's shape in `src/body.js` differ. On a slow device it thins the grass before it lowers the sharpness.

## Changing how it feels
Open the game with `?tune` at the end of the address for sliders, separate ones for the honey and the sand (how fast you sink, how much a jump helps, ...). They are remembered on that device, and only used while `?tune` is there. The numbers themselves are in `src/config.js`.

## Working on it
- `npm install`, then `npm run dev` and open http://localhost:5195
- `npm test` plays the game by script and checks the rules in both pools (sinking, the line on the body, getting out, dripping, colours, washing, mashing every button for 40 minutes)
- `node --import ./test/painted.mjs test/play.mjs` does the same for the storybook look
- `node test/alpine.mjs` checks the horizon around the meadow, the four waterfalls and the offline texture list
- `npm run build` writes `game.js` and `painted.js`, which are what the page loads; commit them. GitHub Pages serves the `main` branch as it is.

| File | What it does |
|---|---|
| `src/config.js` | every number that decides the feel |
| `src/world.js` | the shape of the pools and the ground |
| `src/sim.js` | the rules: walking, sinking, heaving, floating |
| `src/pose.js` | how the painted girl moves: steps, jumps, idling, shaking off sand, where she looks |
| `src/outfit.js` | what is sewn onto her clothes |
| `src/body.js` | the character's parts and poses, and the coat of sand, honey and water on her, with its colours |
| `src/field.js` | the moving surface of the honey, the sand and the water |
| `src/look.js` | everything you see |
| `src/cave.js` | the glowing cave: its light, lake, lotus and everything that shines |
| `src/murals.js` | the nine drawings on the cave wall |
| `src/painted.js` | the storybook look, on top of `look.js` |
| `src/alpine.js` | layered mountain, hill and village panorama, textured cliffs and waterfall geometry |
| `src/garden.js` | the flowers she plants: where they grow, what makes them grow, how they are remembered |
| `src/flowers.js` | what those flowers look like and how they come up |
| `src/steamhouse.js` | the steam house: its moving parts, smoke, lights, hatch and aiming |
| `tools/build-steamhouse.mjs` | makes `assets/steamhouse.glb` from the downloaded model |
| `src/audio.js` | every sound, made from noise and tones |
| `src/main.js` | touch, keys, camera |

Made with [three.js](https://threejs.org) (MIT licence). The steam house was generated with [Meshy](https://www.meshy.ai) (private licence), then cut up and slimmed for the game; its gear, hand wheel and armillary sphere are built in code.
