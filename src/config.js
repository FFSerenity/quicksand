// Every number that decides how the game FEELS lives here. `?tune` shows sliders for the ones listed in TUNABLE.
// Units: metres and seconds. The ground is y = 0 and the character is 1.8 tall.

export const PAINTED = globalThis.__PAINTED__ === true;      // the storybook look; without it, the one made of blocks

export const T = {
  // on land
  walkSpeed: 3.7,
  jumpSpeed: 6.9,
  gravity: 20,

  // the two pools she can get stuck in. Honey is the slow, clingy one; sand gives way a little more, both down and up.
  honey: {
    sinkShallow: 0.17,   // how fast she sinks when only her feet are in (m/s)
    sinkDeep: 0.10,      // ... and when she is in up to her head
    drag: 7.5,           // how hard it catches her: a higher number stops a fall sooner
    tapLift: 0.12,       // how far one tap of jump pulls her up when shallow (m)
    tapLiftDeep: 0.105,  // ... and when deep
    tapHold: 0.9,        // after a tap it lets her be, and drags at full strength again only after this long (s)
    popDepth: 0.32,      // shallower than this, a tap pulls her right out with a pop (m)
    popJump: 0.82,       // how strong that jump is, compared with one from the ground
    speed: 0.3,          // walking speed at hip depth, as a share of walkSpeed
  },
  sand: { sinkShallow: 0.21, sinkDeep: 0.12, drag: 6.6, tapLift: 0.13, tapLiftDeep: 0.115, tapHold: 0.8, popDepth: 0.32, popJump: 0.86, speed: 0.36 },
  get rainbow() { return this.sand; },      // the rainbow pool is the same sand
  tapGap: 0.22,        // taps closer together than this don't count twice (s)
  rimHelp: 1.5,        // a tap lifts this much more when she is pushing against the edge
  burpAfter: 3.5,      // completely under and not jumping for this long: it spits her out (s)

  // what sticks to her
  stickRate: 7,        // how fast it sticks where she touches it (1/s)
  washRate: 0.42,      // how fast water takes sand off (1/s)
  washHoney: 0.34,     // ... and honey
  washMove: 0.9,       // moving about in the water washes faster, up to this much more
  dryTime: 16,         // wet skin and wet sand dry in about this long (s)
  honeyRun: 1.5,       // how fast honey runs down her and drips off
  honeyFilm: 0.42,     // what is left clinging to her when it has run off (1 = as thick as when she climbs out)

  // the cannon in the chimney
  shotGravity: 12,     // she hangs in the air a little longer than on a jump
  shotUp: 9.5,         // how steeply she goes up (m/s)
  shotLand: 7.6,       // she never hits a pool faster than this, or she would go straight under (m/s)
  aimFor: 10,          // it goes off by itself after this long (s)

  // the cave
  caveHelp: 100,       // after this long the stars she hasn't found come to her, one by one (s)
  orbit: 90,           // how long the stars go with her when she is back (s)

  // the flowers
  flowers: 1500,       // there is room for this many; after that the oldest makes way for the newest

  // water
  swimSpeed: 2.7,
  floatDepth: PAINTED ? 1.08 : 1.3,     // she floats with this much of her under water (m)
  duckDepth: 2.05,     // after a jump in the water she drops right under, this deep, so her hair gets washed too (m)
};

// key, smallest, largest, step, what the slider says
const POOL_SLIDERS = [
  ['sinkShallow', 0.02, 0.6, 0.01, '下陷速度（刚进去）'], ['sinkDeep', 0.02, 0.6, 0.01, '下陷速度（很深时）'], ['drag', 3, 16, 0.5, '阻力（越大陷得越浅）'],
  ['tapLift', 0.03, 0.5, 0.005, '跳一下拱多高（浅）'], ['tapLiftDeep', 0.03, 0.5, 0.005, '跳一下拱多高（深）'], ['tapHold', 0, 2.5, 0.1, '跳完一下，歇多久再拽'],
  ['popDepth', 0.1, 0.8, 0.02, '多浅就能"啵"地跳出来'], ['speed', 0.05, 0.9, 0.05, '里面走路速度'],
];
export const TUNABLE = [
  ['蜂蜜', POOL_SLIDERS.map(([k, ...r]) => ['honey.' + k, ...r])],
  ['流沙', POOL_SLIDERS.map(([k, ...r]) => ['sand.' + k, ...r])],
  ['其他', [['burpAfter', 1, 12, 0.5, '沉到底几秒后吐出来'], ['honeyRun', 0, 5, 0.1, '蜂蜜往下流的速度'], ['washRate', 0.1, 3, 0.02, '洗掉沙子的速度'], ['washHoney', 0.1, 3, 0.02, '洗掉蜂蜜的速度'], ['jumpSpeed', 4, 11, 0.1, '跳多高'], ['walkSpeed', 2, 7, 0.1, '走路速度']]],
];

export const BODY_H = 1.8;
export const BODY_R = 0.26;
