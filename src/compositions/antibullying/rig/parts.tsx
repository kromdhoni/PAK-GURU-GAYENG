import React from "react";

/**
 * Dina's drawing is split into small SVG layers that share one coordinate
 * system (400x520). CharacterRig positions each layer in its own <div> so the
 * pose transforms stay independent. Everything is drawn inline: no image
 * assets and no keyframe styling.
 */

const WIDTH = 400;
const HEIGHT = 520;
const OUTLINE = "#262238";
const SKIN_DARK = "#C98557";
const SKIN_LIGHT = "#E7B489";
const HAIR_DARK = "#2F2434";
const HAIR_LIGHT = "#6B4A3E";
const HOODIE_DARK = "#205663";
const HOODIE_LIGHT = "#3E8C93";
const DEFAULT_ACCENT = "#FF7A45";

const outlined = {
  stroke: OUTLINE,
  strokeWidth: 6,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

const SvgLayer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg
    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    width={WIDTH}
    height={HEIGHT}
    style={{ position: "absolute", inset: 0, overflow: "visible" }}
  >
    {children}
  </svg>
);

const skinGradient = (id: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="0.9" y2="1">
    <stop offset="0%" stopColor={SKIN_LIGHT} />
    <stop offset="100%" stopColor={SKIN_DARK} />
  </linearGradient>
);

const hairGradient = (id: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stopColor={HAIR_LIGHT} />
    <stop offset="100%" stopColor={HAIR_DARK} />
  </linearGradient>
);

const hoodieGradient = (id: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="0.8" y2="1">
    <stop offset="0%" stopColor={HOODIE_LIGHT} />
    <stop offset="100%" stopColor={HOODIE_DARK} />
  </linearGradient>
);

/** Ground contact: a soft ellipse plus a tighter core shadow. */
export const ShadowPart: React.FC = () => (
  <SvgLayer>
    <defs>
      <radialGradient id="dina-shadow-soft">
        <stop offset="0%" stopColor="#101425" stopOpacity={0.45} />
        <stop offset="100%" stopColor="#101425" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={200} cy={486} rx={140} ry={26} fill="url(#dina-shadow-soft)" />
    <ellipse cx={200} cy={482} rx={92} ry={12} fill="#101425" opacity={0.18} />
  </SvgLayer>
);

/** Neck and ears, tucked behind the face and the hoodie. */
export const RootPart: React.FC = () => (
  <SvgLayer>
    <defs>{skinGradient("dina-skin-root")}</defs>
    <path
      d="M173 180 L173 224 Q200 246 227 224 L227 180 Z"
      fill="url(#dina-skin-root)"
      {...outlined}
    />
    <path
      d="M132 130 C118 124 116 150 130 158 Q137 160 138 151 Z"
      fill="url(#dina-skin-root)"
      {...outlined}
    />
    <path
      d="M268 130 C282 124 284 150 270 158 Q263 160 262 151 Z"
      fill="url(#dina-skin-root)"
      {...outlined}
    />
  </SvgLayer>
);

/** Short hair: a back mass under the head and a swept fringe over it. */
export const HairPart: React.FC<{
  layer?: "back" | "front";
  accentColor?: string;
}> = ({ layer = "front", accentColor = DEFAULT_ACCENT }) => (
  <SvgLayer>
    <defs>{hairGradient(`dina-hair-${layer}`)}</defs>
    {layer === "back" ? (
      <>
        <path
          d="M122 138 C114 74 154 40 200 40 C246 40 286 74 278 138 C274 172 266 196 256 210 L144 210 C134 196 126 172 122 138 Z"
          fill={`url(#dina-hair-${layer})`}
          {...outlined}
        />
        <path
          d="M140 132 C140 92 158 66 184 56"
          fill="none"
          stroke={HAIR_LIGHT}
          strokeWidth={9}
          strokeLinecap="round"
          opacity={0.45}
        />
      </>
    ) : (
      <>
        <path
          d="M126 136 C124 86 156 50 200 50 C244 50 276 86 274 136 C263 118 250 108 236 106 C222 104 212 114 196 114 C178 114 166 102 150 110 C138 116 132 124 126 136 Z"
          fill={`url(#dina-hair-${layer})`}
          {...outlined}
        />
        <path
          d="M238 106 C222 82 194 78 172 88 C158 94 148 106 144 118"
          fill="none"
          stroke={HAIR_LIGHT}
          strokeWidth={9}
          strokeLinecap="round"
          opacity={0.38}
        />
        <path
          d="M242 82 L258 88 L251 102 L237 96 Z"
          fill={accentColor}
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      </>
    )}
  </SvgLayer>
);

/** Hoodie, trousers, shoes, pocket and accent drawstrings. */
export const TorsoPart: React.FC<{ accentColor?: string }> = ({
  accentColor = DEFAULT_ACCENT,
}) => (
  <SvgLayer>
    <defs>{hoodieGradient("dina-hoodie-body")}</defs>
    <path
      d="M152 410 L152 462 Q152 474 166 474 L184 474 Q192 474 192 462 L192 410 Z"
      fill="#34415F"
      {...outlined}
    />
    <path
      d="M208 410 L208 462 Q208 474 222 474 L240 474 Q248 474 248 462 L248 410 Z"
      fill="#34415F"
      {...outlined}
    />
    <path
      d="M146 464 L194 464 Q204 464 204 476 Q204 484 194 484 L146 484 Q136 484 136 476 Q136 464 146 464 Z"
      fill="#1F2740"
      {...outlined}
    />
    <path
      d="M206 464 L254 464 Q264 464 264 476 Q264 484 254 484 L206 484 Q196 484 196 476 Q196 464 206 464 Z"
      fill="#1F2740"
      {...outlined}
    />
    <path
      d="M200 212 C162 212 134 234 126 276 L110 398 C108 414 120 424 136 424 L264 424 C280 424 292 414 290 398 L274 276 C266 234 238 212 200 212 Z"
      fill="url(#dina-hoodie-body)"
      {...outlined}
    />
    <path
      d="M158 220 C164 254 236 254 242 220 C226 232 174 232 158 220 Z"
      fill="#1B4D5B"
      stroke={OUTLINE}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path
      d="M148 342 Q200 330 252 342 L246 388 Q200 400 154 388 Z"
      fill="#256C76"
      stroke={OUTLINE}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path
      d="M184 246 Q182 276 184 300"
      fill="none"
      stroke={accentColor}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d="M216 246 Q218 274 216 294"
      fill="none"
      stroke={accentColor}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <circle cx={184} cy={302} r={5} fill={accentColor} />
    <circle cx={216} cy={296} r={5} fill={accentColor} />
    <path
      d="M136 268 Q128 322 122 380"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth={10}
      strokeLinecap="round"
      opacity={0.16}
    />
  </SvgLayer>
);

/** One sleeve. `back` sits behind the head; `front` follows the hand pose. */
export const ArmPart: React.FC<{
  side?: "back" | "front";
  accentColor?: string;
}> = ({ side = "front", accentColor = DEFAULT_ACCENT }) => (
  <SvgLayer>
    <defs>{hoodieGradient(`dina-hoodie-arm-${side}`)}</defs>
    {side === "back" ? (
      <>
        <path
          d="M134 238 C112 244 98 274 92 316 L84 352 Q82 366 96 370 L116 374 Q130 376 132 362 L142 302 C148 266 148 244 134 238 Z"
          fill={`url(#dina-hoodie-arm-${side})`}
          {...outlined}
        />
        <path
          d="M86 350 Q110 358 130 360"
          fill="none"
          stroke={OUTLINE}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d="M96 372 Q86 382 98 388 Q112 392 118 376 Z"
          fill={SKIN_DARK}
          {...outlined}
        />
      </>
    ) : (
      <>
        <path
          d="M266 238 C288 244 302 274 308 316 L316 352 Q318 366 304 370 L284 374 Q270 376 268 362 L258 302 C252 266 252 244 266 238 Z"
          fill={`url(#dina-hoodie-arm-${side})`}
          {...outlined}
        />
        <path
          d="M316 350 Q294 358 272 360"
          fill="none"
          stroke={accentColor}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <path
          d="M274 252 Q288 268 292 290"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={8}
          strokeLinecap="round"
          opacity={0.18}
        />
      </>
    )}
  </SvgLayer>
);

/** Face, nose and one small asymmetric cheek highlight. */
export const HeadPart: React.FC = () => (
  <SvgLayer>
    <defs>{skinGradient("dina-skin-head")}</defs>
    <path
      d="M200 60 C158 60 128 88 128 134 C128 178 158 210 200 210 C242 210 272 178 272 134 C272 88 242 60 200 60 Z"
      fill="url(#dina-skin-head)"
      {...outlined}
    />
    <ellipse cx={158} cy={162} rx={14} ry={8} fill="#E8756B" opacity={0.28} />
    <ellipse cx={242} cy={96} rx={13} ry={6} fill="#FFFFFF" opacity={0.2} />
    <path
      d="M196 150 Q200 156 206 150"
      fill="none"
      stroke={OUTLINE}
      strokeWidth={4}
      strokeLinecap="round"
    />
  </SvgLayer>
);

/** One eyebrow; the two sides are deliberately not mirror-identical. */
export const BrowPart: React.FC<{ side: "L" | "R" }> = ({ side }) => {
  const x = side === "L" ? 172 : 228;
  const y = side === "L" ? 112 : 110;
  return (
    <SvgLayer>
      <path
        d={`M${x - 16} ${y} Q${x} ${y - 9} ${x + 16} ${y - 2}`}
        fill="none"
        stroke={OUTLINE}
        strokeWidth={7}
        strokeLinecap="round"
      />
    </SvgLayer>
  );
};

/** One eye. CharacterRig collapses the wrapper vertically to blink. */
export const EyePart: React.FC<{ side: "L" | "R" }> = ({ side }) => {
  const x = side === "L" ? 172 : 228;
  const y = side === "L" ? 142 : 140;
  return (
    <SvgLayer>
      <ellipse
        cx={x}
        cy={y}
        rx={16}
        ry={19}
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth={5}
      />
      <ellipse cx={x + 3} cy={y + 2} rx={8} ry={11} fill="#2A2338" />
      <circle cx={x + 6} cy={y - 3} r={3} fill="#FFFFFF" />
    </SvgLayer>
  );
};

/** Small open mouth; pose scale and rotation do the expression work. */
export const MouthPart: React.FC = () => (
  <SvgLayer>
    <path
      d="M184 168 Q200 182 216 168 Q200 174 184 168 Z"
      fill="#7A3B48"
      stroke={OUTLINE}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  </SvgLayer>
);

/** The free hand at the end of the front sleeve. */
export const HandPart: React.FC = () => (
  <SvgLayer>
    <defs>{skinGradient("dina-skin-hand")}</defs>
    <path
      d="M302 362 C314 354 332 358 338 370 C344 384 334 400 320 400 C306 400 296 386 298 374 Z"
      fill="url(#dina-skin-hand)"
      {...outlined}
    />
    <path
      d="M316 374 Q326 372 330 380"
      fill="none"
      stroke={OUTLINE}
      strokeWidth={4}
      strokeLinecap="round"
    />
  </SvgLayer>
);
