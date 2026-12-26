// Every number that decides how the game FEELS lives here. `?tune` shows sliders for the ones listed in TUNABLE.
// Units: metres and seconds. The ground is y = 0 and the character is 1.8 tall.

export const T = {
  // on land
  walkSpeed: 3.7,
  jumpSpeed: 6.9,
  gravity: 20,

  // quicksand
  sinkShallow: 0.17,   // how fast she sinks when only her feet are in (m/s)
  sinkDeep: 0.10,      // ... and when she is in up to her head
  sandDrag: 7.5,       // how hard the sand catches her: a higher number stops a fall sooner
  tapLift: 0.12,       // how far one tap of jump pulls her up when shallow (m)
  tapLiftDeep: 0.105,  // ... and when deep
  tapHold: 0.9,        // after a tap the sand lets her be, and drags at full strength again only after this long (s)
  tapGap: 0.22,        // taps closer together than this don't count twice (s)
  rimHelp: 1.5,        // a tap lifts this much more when she is pushing against the edge
  popDepth: 0.32,      // shallower than this, a tap pulls her right out with a pop (m)
  popJump: 0.82,       // how strong that jump is, compared with one from the ground
  sandSpeed: 0.3,      // walking speed at hip depth, as a share of walkSpeed
  burpAfter: 3.5,      // completely under and not jumping for this long: the sand spits her out (s)

  // sand on the body
  stickRate: 7,        // how fast sand sticks where she touches it (1/s)
  washRate: 0.42,      // how fast water takes it off (1/s)
  washMove: 0.9,       // moving about in the water washes faster, up to this much more
  dryTime: 16,         // wet skin and wet sand dry in about this long (s)

  // water
  swimSpeed: 2.7,
  floatDepth: 1.3,     // she floats with this much of her under water (m)
  duckDepth: 2.05,     // after a jump in the water she drops right under, this deep, so her hair gets washed too (m)
};

// key, smallest, largest, step, what the slider says
export const TUNABLE = [
  ['sinkShallow', 0.02, 0.6, 0.01, '下陷速度（刚进去）'],
  ['sinkDeep', 0.02, 0.6, 0.01, '下陷速度（很深时）'],
  ['sandDrag', 3, 16, 0.5, '沙子的阻力（越大陷得越浅）'],
  ['tapLift', 0.03, 0.5, 0.01, '跳一下拱多高（浅）'],
  ['tapLiftDeep', 0.03, 0.5, 0.01, '跳一下拱多高（深）'],
  ['tapHold', 0, 2.5, 0.1, '跳完一下，沙子歇多久再拽'],
  ['popDepth', 0.1, 0.8, 0.02, '多浅就能"啵"地跳出来'],
  ['sandSpeed', 0.05, 0.9, 0.05, '沙里走路速度'],
  ['burpAfter', 1, 12, 0.5, '沉到底几秒后吐出来'],
  ['washRate', 0.1, 3, 0.05, '洗掉的速度'],
  ['jumpSpeed', 4, 11, 0.1, '跳多高'],
  ['walkSpeed', 2, 7, 0.1, '走路速度'],
];

export const SAND_Y = -0.12;   // the resting surface of the quicksand
export const WATER_Y = -0.14;  // the resting surface of the pool
export const BODY_H = 1.8;
export const BODY_R = 0.26;
