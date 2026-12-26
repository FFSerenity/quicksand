# Quicksand

A little 3D game for iPad and touch screens: jump into the quicksand, sink, wriggle out, and wash off in the pool.

**Play:** https://ffserenity.github.io/quicksand/

## How to play
- **Left thumb** anywhere on the left side walks. **⬆ button** jumps. **Drag** anywhere else to look around, **pinch** to zoom.
- Keyboard: WASD or the arrow keys, space to jump, drag with the mouse to look, wheel to zoom.
- **In the quicksand** you sink slowly. Every jump heaves you up a little; when only your feet are in, the next one pulls you out with a pop. Pushing towards the bank while you jump gets you out faster. Holding the button works too, just slower.
- **Sand sticks** to exactly the parts that went under, and stays on until it is washed off.
- **In the pool** the sand comes off where the water reaches. Jump in the water to duck right under and get your hair clean. The water goes cloudy, then clears again.
- **Nothing can go wrong:** if you sink all the way and don't jump, the sand spits you out on the bank.
- On an iPad: Share → Add to Home Screen gives full screen, and it then works without a connection.

This is the first prototype: the feel of the sand comes first, more things to do come later.

## Changing how it feels
Open the game with `?tune` at the end of the address for sliders (how fast you sink, how much a jump helps, ...). They are remembered on that device, and only used while `?tune` is there. The numbers themselves are in `src/config.js`.

## Working on it
- `npm install`, then `npm run dev` and open http://localhost:5195
- `npm test` plays the game by script and checks the rules (sinking, the sand line, getting out, washing, mashing every button for 40 minutes)
- `npm run build` writes `game.js`, which is what the page loads; commit it. GitHub Pages serves the `main` branch as it is.

| File | What it does |
|---|---|
| `src/config.js` | every number that decides the feel |
| `src/world.js` | the shape of the pit, the pool and the ground |
| `src/sim.js` | the rules: walking, sinking, heaving, floating |
| `src/body.js` | the character's parts and poses, and the coat of sand on her |
| `src/field.js` | the moving surface of the sand and the water |
| `src/look.js` | everything you see |
| `src/audio.js` | every sound, made from noise and tones |
| `src/main.js` | touch, keys, camera |

Made with [three.js](https://threejs.org) (MIT licence).
