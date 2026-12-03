import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface Cloud3DStageProps {
  /** Scene transition frame markers */
  revealStartFrame: number;
  howStartFrame: number;
  benefitsStartFrame: number;
  ctaStartFrame: number;
}

const CloudMesh: React.FC<{ scale: number; yOffset: number; rotY: number }> = ({
  scale,
  yOffset,
  rotY,
}) => {
  if (scale <= 0.01) return null;
  const puffs: [number, number, number, number][] = [
    [0, 0.35, 0, 1.05],
    [-1.0, 0.05, 0.1, 0.78],
    [1.0, 0.08, -0.08, 0.82],
    [-0.5, -0.22, 0.25, 0.72],
    [0.52, -0.2, 0.2, 0.72],
    [0, 0.02, -0.35, 0.85],
  ];

  return (
    <group position={[0, yOffset, 0]} rotation={[0.1, rotY, 0]} scale={scale}>
      {puffs.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 24, 24]} />
          <meshStandardMaterial
            color="#E0F2FE"
            emissive="#38BDF8"
            emissiveIntensity={0.22}
            roughness={0.28}
            metalness={0.08}
          />
        </mesh>
      ))}
    </group>
  );
};

const ServerRack3D: React.FC<{
  frame: number;
  scale: number;
  yOffset: number;
  rotY: number;
}> = ({ frame, scale, yOffset, rotY }) => {
  if (scale <= 0.01) return null;

  const blades = [-1.15, -0.69, -0.23, 0.23, 0.69, 1.15];

  return (
    <group position={[0, yOffset, 0]} rotation={[0.16, rotY, 0]} scale={scale}>
      {/* Main Dark Metallic Rack Chassis */}
      <mesh>
        <boxGeometry args={[2.1, 3.1, 1.45]} />
        <meshStandardMaterial
          color="#0F172A"
          metalness={0.72}
          roughness={0.25}
        />
      </mesh>

      {/* Neon Cyan Frame Pillars */}
      {[
        [-1.06, 0, 0.73],
        [1.06, 0, 0.73],
        [-1.06, 0, -0.73],
        [1.06, 0, -0.73],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]}>
          <boxGeometry args={[0.07, 3.14, 0.07]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}

      {/* 6 Stacked Server Blades with Pulsing LED Strips */}
      {blades.map((by, i) => {
        const pulse = 0.55 + 0.45 * Math.sin(frame * 0.22 + i * 1.1);
        const ledColor = i % 2 === 0 ? "#34D399" : "#38BDF8";
        return (
          <group key={by} position={[0, by, 0.74]}>
            {/* Blade Front Plate */}
            <mesh>
              <boxGeometry args={[1.82, 0.34, 0.06]} />
              <meshStandardMaterial
                color="#1E293B"
                metalness={0.5}
                roughness={0.35}
              />
            </mesh>
            {/* Glowing Status Bar */}
            <mesh position={[-0.3, 0, 0.04]}>
              <boxGeometry args={[0.92, 0.07, 0.03]} />
              <meshStandardMaterial
                color={ledColor}
                emissive={ledColor}
                emissiveIntensity={0.8 + pulse * 1.1}
              />
            </mesh>
            {/* Blinking Activity LED Dot */}
            <mesh position={[0.64, 0, 0.04]}>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshStandardMaterial
                color="#FACC15"
                emissive="#FACC15"
                emissiveIntensity={0.6 + pulse * 1.4}
              />
            </mesh>
          </group>
        );
      })}

      {/* Holographic Glowing Base Ring */}
      <mesh position={[0, -1.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.85, 0.045, 12, 48]} />
        <meshStandardMaterial
          color="#34D399"
          emissive="#34D399"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
};

const OrbitingPackets3D: React.FC<{
  frame: number;
  visibleScale: number;
  yOffset: number;
}> = ({ frame, visibleScale, yOffset }) => {
  if (visibleScale <= 0.01) return null;

  const packets = [0, 1, 2, 3, 4, 5];
  return (
    <group position={[0, yOffset, 0]} scale={visibleScale}>
      {packets.map((i) => {
        const angle = frame * 0.045 + (i * Math.PI * 2) / packets.length;
        const radius = 2.45 + (i % 2) * 0.35;
        const px = Math.cos(angle) * radius;
        const pz = Math.sin(angle) * radius;
        const py = Math.sin(angle * 2 + i) * 0.75;
        const color = i % 2 === 0 ? "#34D399" : "#38BDF8";

        return (
          <mesh
            key={i}
            position={[px, py, pz]}
            rotation={[frame * 0.06, frame * 0.08, 0]}
          >
            <octahedronGeometry args={[0.17, 0]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={1.3}
              roughness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
};

const PhoneNode3D: React.FC<{ frame: number; scale: number }> = ({
  frame,
  scale,
}) => {
  if (scale <= 0.01) return null;
  const floatY = Math.sin(frame * 0.09) * 0.12;
  const streamT = (frame % 36) / 36;

  return (
    <group scale={scale}>
      {/* Floating 3D Smartphone on bottom-left */}
      <group position={[-1.75, -0.9 + floatY, 1.65]} rotation={[0.1, 0.45, -0.05]}>
        <mesh>
          <boxGeometry args={[0.85, 1.55, 0.1]} />
          <meshStandardMaterial color="#1E293B" metalness={0.7} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[0.74, 1.38, 0.02]} />
          <meshStandardMaterial
            color="#0EA5E9"
            emissive="#38BDF8"
            emissiveIntensity={0.65}
          />
        </mesh>
      </group>

      {/* Flying Data Orb from Phone -> Server Rack */}
      <mesh
        position={[
          interpolate(streamT, [0, 1], [-1.45, 0]),
          interpolate(streamT, [0, 1], [-0.5, 0.5]) + Math.sin(streamT * Math.PI) * 0.5,
          interpolate(streamT, [0, 1], [1.5, 0.2]),
        ]}
      >
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial
          color="#FACC15"
          emissive="#FACC15"
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
};

export const Cloud3DStage: React.FC<Cloud3DStageProps> = ({
  revealStartFrame,
  howStartFrame,
  benefitsStartFrame,
  ctaStartFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cloud visible during hook, then smoothly shrinks & floats up on reveal
  const cloudIn = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const cloudOut = interpolate(
    frame,
    [revealStartFrame - 6, revealStartFrame + 22],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cloudScale = cloudIn * cloudOut * 1.18;
  const cloudY =
    0.75 +
    Math.sin(frame * 0.06) * 0.14 +
    interpolate(cloudOut, [0, 1], [2.2, 0]);

  // Server Rack reveals smoothly in 3D!
  const rackIn = spring({
    frame: Math.max(0, frame - revealStartFrame),
    fps,
    config: { damping: 13, stiffness: 100 },
  });
  // During benefits & cta, move rack slightly higher/smaller so cards & mascot sit cleanly
  const rackShiftY = interpolate(
    frame,
    [benefitsStartFrame - 10, benefitsStartFrame + 16],
    [0.35, 1.35],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const rackScaleFactor = interpolate(
    frame,
    [benefitsStartFrame - 10, benefitsStartFrame + 16],
    [1.0, 0.68],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const rackScale =
    frame >= revealStartFrame - 2 ? rackIn * rackScaleFactor : 0;

  // Phone node visible during "how" scene
  const phoneIn = spring({
    frame: Math.max(0, frame - howStartFrame),
    fps,
    config: { damping: 14 },
  });
  const phoneOut = interpolate(
    frame,
    [benefitsStartFrame - 10, benefitsStartFrame + 8],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const phoneScale = frame >= howStartFrame ? phoneIn * phoneOut : 0;

  // Subtle camera orbit angle via scene group rotation
  const rotY = frame * 0.018;
  const ctaDim = interpolate(
    frame,
    [ctaStartFrame - 8, ctaStartFrame + 14],
    [1, 0.72],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      camera={{ fov: 44, position: [0, 0.6, 8.2] }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 8, 6]} intensity={1.35} color="#E0F2FE" />
      <pointLight position={[-5, 2, 4]} intensity={2.2} color="#34D399" />
      <pointLight position={[5, -2, 4]} intensity={2.0} color="#38BDF8" />

      {/* 3D Perspective Cyber Floor Grid */}
      <gridHelper
        args={[24, 24, "#34D399", "#132A24"]}
        position={[0, -2.9, 0]}
        rotation={[0, frame * 0.004, 0]}
      />

      {/* Fluffy 3D Cloud (Hook) */}
      <CloudMesh scale={cloudScale} yOffset={cloudY} rotY={rotY * 0.9} />

      {/* 3D Data Center Server Rack (Reveal -> CTA) */}
      <ServerRack3D
        frame={frame}
        scale={rackScale * ctaDim}
        yOffset={rackShiftY}
        rotY={rotY}
      />

      {/* Orbiting 3D Data Packets */}
      <OrbitingPackets3D
        frame={frame}
        visibleScale={rackScale * ctaDim}
        yOffset={rackShiftY}
      />

      {/* 3D Smartphone Uploading Data (How Scene) */}
      <PhoneNode3D frame={frame} scale={phoneScale} />
    </ThreeCanvas>
  );
};
