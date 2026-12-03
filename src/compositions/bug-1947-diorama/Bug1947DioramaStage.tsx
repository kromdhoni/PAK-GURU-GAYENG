import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useLoader, useThree } from "@react-three/fiber";
import { interpolate, staticFile, useCurrentFrame } from "remotion";

interface Bug1947DioramaStageProps {
  setupFrame: number;
  incidentFrame: number;
  discoveryFrame: number;
  logbookFrame: number;
  ctaFrame: number;
}

/* Deterministic Elevated Diorama Maquette Camera (no hard cuts inside the lab) */
const DioramaCameraRig: React.FC<{
  frame: number;
  setupFrame: number;
  incidentFrame: number;
  discoveryFrame: number;
  logbookFrame: number;
  ctaFrame: number;
}> = ({
  frame,
  setupFrame,
  incidentFrame,
  discoveryFrame,
  logbookFrame,
  ctaFrame,
}) => {
  const { camera } = useThree();
  const keys = [0, setupFrame, incidentFrame, discoveryFrame, logbookFrame, ctaFrame];

  const camX =
    interpolate(frame, keys, [-1.6, -2.6, 0.4, 0.2, 2.7, -1.2], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.sin(frame * 0.016) * 0.22;

  const camY = interpolate(frame, keys, [4.6, 4.9, 3.6, 2.4, 3.1, 4.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const camZ = interpolate(frame, keys, [9.6, 10.6, 7.6, 4.4, 6.2, 8.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookX = interpolate(frame, keys, [-0.4, 0.0, 0.0, 0.0, 2.4, -0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookY = interpolate(frame, keys, [1.4, 1.8, 1.9, 1.95, 1.15, 1.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookZ = interpolate(frame, keys, [-0.4, -1.8, -2.2, -2.3, 0.8, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookX, lookY, lookZ);
  return null;
};

/* Signature cartoon-3d-short Diorama Paper-Cutout 2D Character standing inside the 3D world */
const PaperCutoutPakGuru3D: React.FC<{
  frame: number;
  pose: "curious" | "explain" | "cta";
  position: [number, number, number];
  rotationY?: number;
}> = ({ frame, pose, position, rotationY = 0.22 }) => {
  const textures = useLoader(THREE.TextureLoader, [
    staticFile("mascot/pak-guru-curious.png"),
    staticFile("mascot/pak-guru-explain.png"),
    staticFile("mascot/pak-guru-cta.png"),
  ]);

  const activeTex = useMemo(() => {
    const t =
      pose === "curious"
        ? textures[0]
        : pose === "explain"
          ? textures[1]
          : textures[2];
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [pose, textures]);

  // Continuous idle breathing & subtle sway (skill rule: nobody is ever frozen!)
  const breathe = 1 + Math.sin(frame * 0.1) * 0.018;
  const swayZ = Math.sin(frame * 0.065) * 0.025;

  const cardW = pose === "explain" ? 2.45 : 2.15;
  const cardH = pose === "explain" ? 2.05 : 2.5;

  return (
    <group position={position} rotation={[0, rotationY, swayZ]}>
      {/* Ground Contact Shadow Blob */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.92, 24]} />
        <meshBasicMaterial color="#451A03" transparent opacity={0.28} />
      </mesh>

      {/* Miniature Wooden Stand Base (Toy Maquette Detail) */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.72, 0.78, 0.12, 20]} />
        <meshStandardMaterial color="#FDE68A" roughness={0.5} />
      </mesh>

      {/* Paper-Cutout Backing Card with crisp white margin + warm-grey cut edge */}
      <group position={[0, cardH / 2 + 0.08, 0]} scale={[1, breathe, 1]}>
        {/* Outer Warm-Grey Cut Edge */}
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[cardW + 0.2, cardH + 0.2, 0.035]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.6} />
        </mesh>
        {/* Crisp White Paper Margin */}
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[cardW + 0.12, cardH + 0.12]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
        </mesh>
        {/* Pak Guru Gayeng 2D Character Art on the Paper Cutout */}
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[cardW, cardH]} />
          <meshBasicMaterial map={activeTex} transparent alphaTest={0.05} />
        </mesh>
      </group>
    </group>
  );
};

/* Hero 3D Prop: Giant 1947 Harvard Mark II Electromechanical Computer */
const HarvardMarkII3D: React.FC<{
  frame: number;
  isError: boolean;
  isDiscovery: boolean;
}> = ({ frame, isError, isDiscovery }) => {
  const reelAngle = isError ? 0.6 : frame * 0.08;
  const blinkOn = Math.floor(frame / 8) % 2 === 0;

  return (
    <group position={[0, 0, -2.8]}>
      {/* 3 Giant Vintage Mainframe Cabinets */}
      {[-2.5, 0, 2.5].map((cx, idx) => (
        <group key={cx} position={[cx, 1.9, 0]}>
          {/* Steel-Blue Vintage Cabinet Body */}
          <mesh>
            <boxGeometry args={[2.25, 3.8, 1.1]} />
            <meshStandardMaterial
              color={idx === 1 ? "#3B556E" : "#475569"}
              roughness={0.45}
              metalness={0.35}
            />
          </mesh>
          {/* Warm Cream Vintage Trim Frame */}
          <mesh position={[0, 1.92, 0.04]}>
            <boxGeometry args={[2.32, 0.14, 1.18]} />
            <meshStandardMaterial color="#FEF3C7" roughness={0.4} />
          </mesh>

          {/* Indicator Bulb Row */}
          {[-0.7, -0.35, 0, 0.35, 0.7].map((bx, bi) => {
            const col = isError
              ? blinkOn
                ? "#EF4444"
                : "#7F1D1D"
              : (bi + idx) % 2 === 0
                ? "#FBBF24"
                : "#34D399";
            return (
              <mesh key={bx} position={[bx, 1.35, 0.58]}>
                <sphereGeometry args={[0.085, 12, 12]} />
                <meshStandardMaterial
                  color={col}
                  emissive={col}
                  emissiveIntensity={isError ? 1.5 : 0.9}
                />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Spinning Paper-Tape Reels on Left & Right Cabinets */}
      {[-2.5, 2.5].map((rx) => (
        <group key={rx} position={[rx, 2.55, 0.6]} rotation={[0, 0, reelAngle]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.52, 0.52, 0.1, 20]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.28, 0.06]}>
            <boxGeometry args={[0.12, 0.45, 0.04]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0, -0.28, 0.06]}>
            <boxGeometry args={[0.12, 0.45, 0.04]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
        </group>
      ))}

      {/* HERO FOCUS: Panel F, Relay #70 (Center Cabinet) */}
      <group position={[0, 1.95, 0.6]}>
        {/* Brass Relay Frame */}
        <mesh>
          <boxGeometry args={[1.45, 1.15, 0.18]} />
          <meshStandardMaterial color="#1E293B" roughness={0.35} />
        </mesh>
        {/* Warm Interior Lamp Glow */}
        <mesh position={[0, 0, 0.08]}>
          <planeGeometry args={[1.25, 0.95]} />
          <meshStandardMaterial
            color="#FEF3C7"
            emissive={isError ? "#F59E0B" : "#FDE68A"}
            emissiveIntensity={isDiscovery ? 0.9 : 0.5}
          />
        </mesh>
        {/* Brass Relay Contact Blades */}
        <mesh position={[-0.28, 0, 0.14]}>
          <boxGeometry args={[0.38, 0.12, 0.08]} />
          <meshStandardMaterial color="#D97706" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0.28, 0, 0.14]}>
          <boxGeometry args={[0.38, 0.12, 0.08]} />
          <meshStandardMaterial color="#D97706" metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
};

/* Animated 3D Moth (Flapping Wings!) */
const Moth3D: React.FC<{
  frame: number;
  setupFrame: number;
  incidentFrame: number;
  discoveryFrame: number;
  logbookFrame: number;
}> = ({ frame, setupFrame, incidentFrame, discoveryFrame, logbookFrame }) => {
  const isStuck = frame >= incidentFrame + 40 && frame < logbookFrame;
  const isInLogbook = frame >= logbookFrame;

  const wingFlap = isInLogbook
    ? 0.12
    : isStuck
      ? Math.sin(frame * 1.4) * 0.22
      : Math.sin(frame * 0.85) * 0.75;

  // Moth flight trajectory: Window (-4.8, 2.8, -0.5) -> Relay #70 (0, 1.95, -2.02) -> Logbook (2.4, 1.24, 0.85)
  let mx = -4.6;
  let my = 2.8;
  let mz = -0.4;
  let scale = 1.0;

  if (frame < setupFrame) {
    // Gently hovering near sunlit window in hook
    mx = -3.8 + Math.sin(frame * 0.08) * 0.4;
    my = 2.9 + Math.cos(frame * 0.1) * 0.25;
    mz = -0.6;
  } else if (frame < incidentFrame + 40) {
    const t = interpolate(frame, [setupFrame, incidentFrame + 40], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    mx = interpolate(t, [0, 1], [-3.8, 0.0]) + Math.sin(t * Math.PI * 3) * 0.45 * (1 - t);
    my = interpolate(t, [0, 1], [2.9, 1.98]) + Math.sin(t * Math.PI * 2) * 0.35 * (1 - t);
    mz = interpolate(t, [0, 1], [-0.6, -2.02]);
  } else if (frame < logbookFrame) {
    // Trapped right between Relay #70 brass contacts!
    mx = 0.0;
    my = 1.98;
    mz = -2.02;
    scale = frame >= discoveryFrame ? 1.35 : 1.1;
  } else {
    // Taped flat inside the 1947 Official Logbook on the desk!
    mx = 2.4;
    my = 1.24;
    mz = 0.85;
    scale = 1.05;
  }

  return (
    <group
      position={[mx, my, mz]}
      rotation={isInLogbook ? [-Math.PI / 2, 0, 0.3] : [0.2, 0.3, 0]}
      scale={scale}
    >
      {/* Moth Body */}
      <mesh>
        <capsuleGeometry args={[0.06, 0.22, 6, 10]} />
        <meshStandardMaterial color="#78350F" roughness={0.6} />
      </mesh>
      {/* Left Wing */}
      <group position={[-0.05, 0, 0]} rotation={[0, wingFlap, 0.15]}>
        <mesh position={[-0.18, 0, 0]}>
          <boxGeometry args={[0.34, 0.24, 0.02]} />
          <meshStandardMaterial color="#FDE68A" roughness={0.5} />
        </mesh>
      </group>
      {/* Right Wing */}
      <group position={[0.05, 0, 0]} rotation={[0, -wingFlap, -0.15]}>
        <mesh position={[0.18, 0, 0]}>
          <boxGeometry args={[0.34, 0.24, 0.02]} />
          <meshStandardMaterial color="#FDE68A" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
};

/* Miniature 1947 Wooden Lab Desk with Open Logbook + Tape */
const LabDesk3D: React.FC<{ showTape: boolean }> = ({ showTape }) => (
  <group position={[2.4, 0, 0.85]}>
    {/* Wooden Tabletop */}
    <mesh position={[0, 1.1, 0]}>
      <boxGeometry args={[2.2, 0.14, 1.35]} />
      <meshStandardMaterial color="#B45309" roughness={0.55} />
    </mesh>
    {/* 4 Desk Legs */}
    {[
      [-0.95, 0.52, -0.55],
      [0.95, 0.52, -0.55],
      [-0.95, 0.52, 0.55],
      [0.95, 0.52, 0.55],
    ].map(([x, y, z], i) => (
      <mesh key={i} position={[x, y, z]}>
        <boxGeometry args={[0.12, 1.04, 0.12]} />
        <meshStandardMaterial color="#92400E" roughness={0.6} />
      </mesh>
    ))}
    {/* Open 1947 Official Logbook */}
    <mesh position={[0, 1.2, 0]}>
      <boxGeometry args={[1.15, 0.06, 0.82]} />
      <meshStandardMaterial color="#FFFBEB" roughness={0.7} />
    </mesh>
    {/* Scotch Tape Strip over Moth during Logbook scene */}
    {showTape && (
      <mesh position={[0, 1.26, 0]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.55, 0.015, 0.14]} />
        <meshStandardMaterial
          color="#E0F2FE"
          transparent
          opacity={0.65}
          roughness={0.2}
        />
      </mesh>
    )}
    {/* Cozy Vintage Brass Lamp */}
    <mesh position={[0.78, 1.45, -0.35]}>
      <cylinderGeometry args={[0.04, 0.12, 0.58, 12]} />
      <meshStandardMaterial color="#D97706" metalness={0.6} roughness={0.3} />
    </mesh>
    <mesh position={[0.68, 1.72, -0.35]} rotation={[0, 0, 0.35]}>
      <coneGeometry args={[0.24, 0.28, 14]} />
      <meshStandardMaterial
        color="#10B981"
        emissive="#34D399"
        emissiveIntensity={0.25}
      />
    </mesh>
  </group>
);

export const Bug1947DioramaStage: React.FC<Bug1947DioramaStageProps> = ({
  setupFrame,
  incidentFrame,
  discoveryFrame,
  logbookFrame,
  ctaFrame,
}) => {
  const frame = useCurrentFrame();
  const isError = frame >= incidentFrame && frame < logbookFrame;
  const isDiscovery = frame >= discoveryFrame && frame < logbookFrame;
  const showTape = frame >= logbookFrame;

  const pakGuruPose: "curious" | "explain" | "cta" =
    frame < setupFrame ? "curious" : frame >= ctaFrame ? "cta" : "explain";

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      camera={{ fov: 42, position: [-1.6, 4.6, 9.6] }}
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Warm Bright Miniature Diorama Sky/Studio Backdrop */}
      <color attach="background" args={["#FDE68A"]} />
      <fog attach="fog" args={["#FEF3C7", 16, 34]} />

      {/* Warm Late-Morning Sun + Cozy Fill (Diorama Look!) */}
      <hemisphereLight args={["#FEF3C7", "#D97706", 1.1]} />
      <directionalLight position={[-8, 12, 9]} intensity={1.45} color="#FFFBEB" />
      <directionalLight position={[8, 6, 5]} intensity={0.55} color="#BAE6FD" />

      <DioramaCameraRig
        frame={frame}
        setupFrame={setupFrame}
        incidentFrame={incidentFrame}
        discoveryFrame={discoveryFrame}
        logbookFrame={logbookFrame}
        ctaFrame={ctaFrame}
      />

      {/* Warm Honey-Oak Wooden Diorama Floor Slab */}
      <mesh position={[0, -0.25, -0.5]}>
        <boxGeometry args={[11.2, 0.5, 8.8]} />
        <meshStandardMaterial color="#D97706" roughness={0.62} />
      </mesh>
      <mesh position={[0, -0.62, -0.5]}>
        <boxGeometry args={[11.5, 0.25, 9.1]} />
        <meshStandardMaterial color="#FFFBEB" roughness={0.5} />
      </mesh>

      {/* Cream Plaster Back Wall */}
      <mesh position={[0, 2.5, -3.7]}>
        <boxGeometry args={[11.2, 5.2, 0.25]} />
        <meshStandardMaterial color="#FEF9C3" roughness={0.75} />
      </mesh>

      {/* Cream Left Wall with Sunlit Blue Window */}
      <mesh position={[-5.48, 2.5, -0.5]}>
        <boxGeometry args={[0.25, 5.2, 8.8]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.75} />
      </mesh>
      <mesh position={[-5.32, 2.9, -0.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.4, 2.2]} />
        <meshStandardMaterial
          color="#BAE6FD"
          emissive="#7DD3FC"
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Hero 3D Harvard Mark II Computer */}
      <HarvardMarkII3D
        frame={frame}
        isError={isError}
        isDiscovery={isDiscovery}
      />

      {/* Miniature 1947 Wooden Lab Desk + Logbook */}
      <LabDesk3D showTape={showTape} />

      {/* Animated 3D Flapping Moth */}
      <Moth3D
        frame={frame}
        setupFrame={setupFrame}
        incidentFrame={incidentFrame}
        discoveryFrame={discoveryFrame}
        logbookFrame={logbookFrame}
      />

      {/* Pak Guru Gayeng Paper-Cutout 2D Character Standing INSIDE the 3D Lab! */}
      <React.Suspense fallback={null}>
        <PaperCutoutPakGuru3D
          frame={frame}
          pose={pakGuruPose}
          position={[-2.1, 0, 1.35]}
          rotationY={0.28}
        />
      </React.Suspense>
    </ThreeCanvas>
  );
};
