/** A transformable part of Dina's vector rig. */
export type PartName =
  | "root"
  | "head"
  | "torso"
  | "browL"
  | "browR"
  | "eyeL"
  | "eyeR"
  | "mouth"
  | "armFront"
  | "hand";

/** Pixel offsets, degrees of rotation, and a scale multiplier for one part. */
export type PartTransform = {
  x: number;
  y: number;
  rotate: number;
  scale: number;
};

export type Pose = Record<PartName, PartTransform>;

/** `angry` is intentionally absent: Bima is a silhouette, not a rig. */
export type PoseName = "neutral" | "hurt" | "shocked" | "brave";

const part = (
  x = 0,
  y = 0,
  rotate = 0,
  scale = 1,
): PartTransform => ({ x, y, rotate, scale });

/** Hand-authored offsets per part, relative to the neutral drawing. */
export const POSES: Record<PoseName, Pose> = {
  neutral: {
    root: part(),
    head: part(),
    torso: part(),
    browL: part(),
    browR: part(),
    eyeL: part(),
    eyeR: part(),
    mouth: part(),
    armFront: part(),
    hand: part(),
  },
  hurt: {
    root: part(0, 6, -2, 0.97),
    head: part(0, 10, 8, 0.98),
    torso: part(0, 4, -3, 1),
    browL: part(-2, -4, -12, 1),
    browR: part(2, -4, 12, 1),
    eyeL: part(0, 3, 0, 0.85),
    eyeR: part(0, 3, 0, 0.85),
    mouth: part(0, 5, 0, 0.9),
    armFront: part(-6, 10, 38, 1),
    hand: part(-10, 18, 20, 1),
  },
  shocked: {
    root: part(0, -2, 0, 1.02),
    head: part(0, -6, -3, 1.04),
    torso: part(0, 0, 0, 1.01),
    browL: part(0, -8, -6, 1),
    browR: part(0, -8, 6, 1),
    eyeL: part(0, -1, 0, 1.25),
    eyeR: part(0, -1, 0, 1.25),
    mouth: part(0, 2, 0, 0.8),
    armFront: part(-12, -4, -28, 1),
    hand: part(-18, -10, -15, 1),
  },
  brave: {
    root: part(0, -3, 0, 1.03),
    head: part(0, -4, -2, 1.02),
    torso: part(0, -2, 0, 1.02),
    browL: part(0, 1, -5, 1),
    browR: part(0, 1, 5, 1),
    eyeL: part(),
    eyeR: part(),
    mouth: part(0, 0, 0, 1.1),
    armFront: part(-4, -12, -50, 1),
    hand: part(-6, -22, -25, 1),
  },
};

const lerp = (a: number, b: number, t: number): number =>
  t <= 0 ? a : t >= 1 ? b : a + (b - a) * t;

/** Clamp progress to [0,1] and lerp every numeric field independently. */
export const resolvePose = (
  from: Pose,
  to: Pose,
  progress: number,
): Pose => {
  const p = Math.min(1, Math.max(0, progress));
  const result = {} as Pose;
  for (const name of Object.keys(from) as PartName[]) {
    const a = from[name];
    const b = to[name];
    result[name] = {
      x: lerp(a.x, b.x, p),
      y: lerp(a.y, b.y, p),
      rotate: lerp(a.rotate, b.rotate, p),
      scale: lerp(a.scale, b.scale, p),
    };
  }
  return result;
};
