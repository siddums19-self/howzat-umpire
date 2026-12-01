export const PITCH_LENGTH = 20.12; // metres between stumps
export const POPPING_CREASE_DIST = 1.22; // metres in front of bowling crease
export const CREASE_HALF_WIDTH = 1.32; // return crease half-width (2.64 m total)
export const WIDE_OFF_OFFSET = 0.89; // metres from middle stump to off-side wide guideline
export const WIDE_LEG_OFFSET = 0.22; // metres from middle stump to leg-side wide boundary (just outside leg stump)
export const WIDE_CHECK_Z = 1.0; // metres in front of stumps (slightly behind 1.22m popping crease)

export const STUMP_HEIGHT = 0.711; // metres (28 inches)
export const STUMP_WIDTH = 0.2286; // metres (9 inches across outer edges)
export const HALF_STUMP_WIDTH = STUMP_WIDTH / 2; // 0.1143 m
export const STUMP_RADIUS = 0.019; // ~38mm diameter

export const BALL_DIAMETER = 0.072; // metres
export const BALL_RADIUS = BALL_DIAMETER / 2; // 0.036 m
export const BALL_MASS = 0.16; // kg

export const GRAVITY = 9.81; // m/s^2
export const AIR_DENSITY = 1.225; // kg/m^3
export const DRAG_COEFF = 0.47; // sphere drag coefficient
export const BALL_CROSS_AREA = Math.PI * BALL_RADIUS * BALL_RADIUS;

export const PHYSICS_HZ = 240;
export const PHYSICS_DT = 1 / PHYSICS_HZ;

export const DECISION_TIME_LIMIT = 4.0; // seconds
export const FAST_DECISION_THRESHOLD = 2.0; // seconds for 5 pts

export const BALL_DEAD_SPEED_THRESHOLD = 1.6; // m/s after pad impact
export const BALL_DEAD_MIN_DELAY = 0.6; // minimum seconds after impact before ball-dead
export const BALL_DEAD_MAX_DELAY = 1.0; // maximum seconds after impact before ball-dead

export const UMPIRE_EYE_HEIGHT = 1.65; // metres
export const UMPIRE_Z = PITCH_LENGTH + 1.1; // standing behind non-striker's stumps
