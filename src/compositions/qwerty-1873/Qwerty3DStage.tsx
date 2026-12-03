import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useLoader, useThree } from "@react-three/fiber";
import { interpolate, staticFile, useCurrentFrame } from "remotion";

interface Qwerty3DStageProps {
  jamFrame: number;
  fixFrame: number;
  quizFrame: number;
  challengeFrame: number;
  ctaFrame: number;
}

const TOP_ROW = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const TYPEWRITER_SEQ = [4, 5, 9, 2, 1, 3, 7, 4, 2, 3]; // T Y P E W R I T E R indices in TOP_ROW

/* Deterministic Elevated Diorama Camera */
const QwertyCameraRig: React.FC<{
  frame: number;
  jamFrame: number;
  fixFrame: number;
  quizFrame: number;
  challengeFrame: number;
  ctaFrame: number;
}> = ({ frame, jamFrame, fixFrame, quizFrame, challengeFrame, ctaFrame }) => {
  const { camera } = useThree();
  const keys = [0, jamFrame, fixFrame, quizFrame, challengeFrame, ctaFrame];

  const camX =
    interpolate(frame, keys, [-1.4, 0.3, -0.5, 1.4, 0.0, -1.1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    Math.sin(frame * 0.018) * 0.22;

  const camY = interpolate(frame, keys, [4.6, 3.2, 3.6, 4.5, 3.5, 4.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const camZ = interpolate(frame, keys, [9.0, 5.4, 6.2, 8.6, 5.6, 8.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookX = interpolate(frame, keys, [-0.3, 0.2, 0.2, 0.0, 0.2, -0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookY = interpolate(frame, keys, [1.5, 1.85, 1.75, 1.5, 1.55, 1.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookX, lookY, -0.4);
  return null;
};

/* Signature Paper-Cutout 2D Pak Guru Gayeng Standing Inside 3D Workshop */
const PaperCutoutPakGuru3D: React.FC<{
  frame: number;
  pose: "curious" | "explain" | "cta";
  position: [number, number, number];
  rotationY?: number;
}> = ({ frame, pose, position, rotationY = 0.28 }) => {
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

  const breathe = 1 + Math.sin(frame * 0.1) * 0.018;
  const swayZ = Math.sin(frame * 0.065) * 0.024;
  const cardW = pose === "explain" ? 2.4 : 2.1;
  const cardH = pose === "explain" ? 2.0 : 2.45;

  return (
    <group position={position} rotation={[0, rotationY, swayZ]}>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.9, 24]} />
        <meshBasicMaterial color="#451A03" transparent opacity={0.28} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.7, 0.76, 0.12, 20]} />
        <meshStandardMaterial color="#FDE68A" roughness={0.5} />
      </mesh>
      <group position={[0, cardH / 2 + 0.08, 0]} scale={[1, breathe, 1]}>
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[cardW + 0.2, cardH + 0.2, 0.035]} />
          <meshStandardMaterial color="#CBD5E1" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[cardW + 0.12, cardH + 0.12]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[cardW, cardH]} />
          <meshBasicMaterial map={activeTex} transparent alphaTest={0.05} />
        </mesh>
      </group>
    </group>
  );
};

/* Hero 3D Animated 1873 Mechanical Typewriter */
const Typewriter3D: React.FC<{
  frame: number;
  jamFrame: number;
  fixFrame: number;
  challengeFrame: number;
}> = ({ frame, jamFrame, fixFrame, challengeFrame }) => {
  const isJammed = frame >= jamFrame + 85 && frame < fixFrame;
  const isChallenge = frame >= challengeFrame;

  // Which top-row key is currently pressed in 3D?
  const challengeStep = isChallenge
    ? Math.floor((frame - challengeFrame) / 14) % TYPEWRITER_SEQ.length
    : -1;
  const activeKeyIdx = isChallenge
    ? TYPEWRITER_SEQ[challengeStep]
    : isJammed
      ? 4
      : Math.floor(frame / 10) % TOP_ROW.length;

  // Paper rises smoothly when not jammed
  const paperRise = isJammed
    ? 0.25
    : 0.2 + ((frame * 0.004) % 0.55);

  const jamShake = isJammed ? Math.sin(frame * 1.9) * 0.04 : 0;

  // 6 Metal Typebars (Batang Huruf Besi)
  const bars = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75];

  return (
    <group position={[0.45, 1.15, -0.35]} rotation={[0, -0.14, 0]}>
      {/* Main Glossy Vintage Teal Typewriter Chassis */}
      <mesh position={[0, 0.38, 0]}>
        <boxGeometry args={[3.3, 0.76, 2.3]} />
        <meshStandardMaterial color="#0F766E" roughness={0.3} metalness={0.25} />
      </mesh>
      {/* Golden Trim Strip */}
      <mesh position={[0, 0.77, 0.35]}>
        <boxGeometry args={[3.34, 0.07, 1.6]} />
        <meshStandardMaterial color="#FBBF24" metalness={0.65} roughness={0.25} />
      </mesh>
      {/* Sloped Front Keyboard Deck */}
      <mesh position={[0, 0.24, 1.15]} rotation={[0.32, 0, 0]}>
        <boxGeometry args={[3.2, 0.32, 1.35]} />
        <meshStandardMaterial color="#115E59" roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Top Cylindrical Paper Roller (Platen) */}
      <mesh position={[0, 1.02, -0.72]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 3.55, 20]} />
        <meshStandardMaterial color="#1E293B" roughness={0.5} />
      </mesh>
      {/* Roller End Knobs */}
      {[-1.88, 1.88].map((kx) => (
        <mesh key={kx} position={[kx, 1.02, -0.72]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.34, 0.34, 0.2, 16]} />
          <meshStandardMaterial color="#FBBF24" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}

      {/* Rising White Paper Sheet */}
      <mesh position={[0, 1.35 + paperRise, -0.82]} rotation={[-0.18, 0, 0]}>
        <boxGeometry args={[2.35, 1.55, 0.03]} />
        <meshStandardMaterial color="#FFFBEB" roughness={0.75} />
      </mesh>

      {/* Typebar Basket Well */}
      <mesh position={[0, 0.76, -0.1]}>
        <boxGeometry args={[2.3, 0.08, 0.95]} />
        <meshStandardMaterial color="#0F172A" roughness={0.5} />
      </mesh>

      {/* 6 Animated 3D Metal Typebars (Collide in Jam, Smooth in QWERTY!) */}
      {bars.map((bx, idx) => {
        let swing = 0.22; // resting down
        let col = "#CBD5E1";

        if (isJammed && (idx === 2 || idx === 3)) {
          // Adjacent bars collide & get stuck mid-air!
          swing = 1.05 + jamShake * (idx === 2 ? 1 : -1);
          col = "#EF4444";
        } else if (!isJammed) {
          // Alternating smooth opposite-side swing!
          const activeBar = Math.floor(frame / 8) % bars.length;
          // Alternate far-apart bars during QWERTY fix
          const mappedBar = [0, 5, 1, 4, 2, 3][activeBar];
          if (idx === mappedBar) {
            const sub = (frame % 8) / 8;
            swing = 0.22 + Math.sin(sub * Math.PI) * 1.12;
            col = "#34D399";
          }
        }

        return (
          <group
            key={bx}
            position={[bx, 0.82, 0.25]}
            rotation={[-swing, 0, isJammed && idx === 2 ? -0.22 : isJammed && idx === 3 ? 0.22 : 0]}
          >
            <mesh position={[0, 0.48, 0]}>
              <boxGeometry args={[0.07, 0.96, 0.04]} />
              <meshStandardMaterial
                color={col}
                emissive={col === "#EF4444" || col === "#34D399" ? col : "#000000"}
                emissiveIntensity={col === "#CBD5E1" ? 0 : 0.8}
                metalness={0.75}
                roughness={0.25}
              />
            </mesh>
          </group>
        );
      })}

      {/* Red Jam Spark Orb when bars collide */}
      {isJammed && (
        <mesh position={[0, 1.55, -0.22]}>
          <octahedronGeometry args={[0.22 + Math.abs(jamShake) * 1.5, 0]} />
          <meshStandardMaterial
            color="#EF4444"
            emissive="#EF4444"
            emissiveIntensity={1.6}
          />
        </mesh>
      )}

      {/* 10 Tactile 3D Round Top-Row Keycaps (Q W E R T Y U I O P) */}
      {TOP_ROW.map((k, i) => {
        const kx = -1.26 + i * 0.28;
        const pressed = i === activeKeyIdx;
        const keyCol =
          isJammed && (i === 3 || i === 4)
            ? "#EF4444"
            : pressed
              ? isChallenge
                ? "#FACC15"
                : "#34D399"
              : "#FFFBEB";

        return (
          <mesh
            key={k}
            position={[kx, pressed ? 0.45 : 0.53, 0.92]}
            rotation={[0.32, 0, 0]}
          >
            <cylinderGeometry args={[0.11, 0.12, 0.1, 14]} />
            <meshStandardMaterial
              color={keyCol}
              emissive={pressed || (isJammed && (i === 3 || i === 4)) ? keyCol : "#000000"}
              emissiveIntensity={pressed ? 0.85 : 0}
              roughness={0.3}
            />
          </mesh>
        );
      })}

      {/* 9 Bottom-Row 3D Keycaps */}
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh
          key={`b-${i}`}
          position={[-1.12 + i * 0.28, 0.39, 1.32]}
          rotation={[0.32, 0, 0]}
        >
          <cylinderGeometry args={[0.11, 0.12, 0.1, 14]} />
          <meshStandardMaterial color="#F1F5F9" roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
};

export const Qwerty3DStage: React.FC<Qwerty3DStageProps> = ({
  jamFrame,
  fixFrame,
  quizFrame,
  challengeFrame,
  ctaFrame,
}) => {
  const frame = useCurrentFrame();

  const pakGuruPose: "curious" | "explain" | "cta" =
    frame < jamFrame
      ? "curious"
      : frame >= ctaFrame
        ? "cta"
        : frame >= quizFrame && frame < challengeFrame
          ? "curious"
          : "explain";

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      camera={{ fov: 42, position: [-1.4, 4.6, 9.0] }}
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Bright Warm Sunny 1873 Workshop Backdrop */}
      <color attach="background" args={["#BAE6FD"]} />
      <fog attach="fog" args={["#E0F2FE", 16, 36]} />

      <hemisphereLight args={["#FEF3C7", "#D97706", 1.15]} />
      <directionalLight position={[-8, 13, 10]} intensity={1.4} color="#FFFBEB" />
      <directionalLight position={[8, 7, 5]} intensity={0.55} color="#BAE6FD" />

      <QwertyCameraRig
        frame={frame}
        jamFrame={jamFrame}
        fixFrame={fixFrame}
        quizFrame={quizFrame}
        challengeFrame={challengeFrame}
        ctaFrame={ctaFrame}
      />

      {/* Warm Wooden Workshop Floor Slab */}
      <mesh position={[0, -0.25, -0.5]}>
        <boxGeometry args={[11.6, 0.5, 9.0]} />
        <meshStandardMaterial color="#D97706" roughness={0.62} />
      </mesh>
      <mesh position={[0, -0.62, -0.5]}>
        <boxGeometry args={[11.9, 0.25, 9.3]} />
        <meshStandardMaterial color="#FFFBEB" roughness={0.5} />
      </mesh>

      {/* Warm Cream Plaster Back Wall */}
      <mesh position={[0, 2.6, -3.5]}>
        <boxGeometry args={[11.6, 5.4, 0.25]} />
        <meshStandardMaterial color="#FEF9C3" roughness={0.75} />
      </mesh>

      {/* Sunlit Blue Window on Back Wall */}
      <mesh position={[-2.6, 3.2, -3.32]}>
        <planeGeometry args={[2.5, 2.1]} />
        <meshStandardMaterial
          color="#BAE6FD"
          emissive="#7DD3FC"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Solid Wooden Inventor Workbench */}
      <group position={[0.45, 0, -0.35]}>
        <mesh position={[0, 1.05, 0]}>
          <boxGeometry args={[5.4, 0.22, 3.3]} />
          <meshStandardMaterial color="#B45309" roughness={0.55} />
        </mesh>
        {[
          [-2.4, 0.5, -1.4],
          [2.4, 0.5, -1.4],
          [-2.4, 0.5, 1.4],
          [2.4, 0.5, 1.4],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <boxGeometry args={[0.18, 1.0, 0.18]} />
            <meshStandardMaterial color="#92400E" roughness={0.6} />
          </mesh>
        ))}

        {/* Stack of Paper Sheets on Right of Workbench */}
        <mesh position={[2.1, 1.24, 0.35]} rotation={[0, 0.15, 0]}>
          <boxGeometry args={[0.85, 0.16, 1.1]} />
          <meshStandardMaterial color="#FFFBEB" roughness={0.75} />
        </mesh>
      </group>

      {/* Hero 3D Animated Mechanical Typewriter */}
      <Typewriter3D
        frame={frame}
        jamFrame={jamFrame}
        fixFrame={fixFrame}
        challengeFrame={challengeFrame}
      />

      {/* Pak Guru Gayeng Paper-Cutout 2D Character Standing Inside 3D Workshop! */}
      <React.Suspense fallback={null}>
        <PaperCutoutPakGuru3D
          frame={frame}
          pose={pakGuruPose}
          position={[-3.0, 0, 1.1]}
          rotationY={0.32}
        />
      </React.Suspense>
    </ThreeCanvas>
  );
};
