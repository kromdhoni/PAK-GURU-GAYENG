import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { interpolate, useCurrentFrame } from "remotion";

interface City5G3DStageProps {
  hpToBtsFrame: number;
  btsToCoreFrame: number;
  fourGvs5GFrame: number;
  ctaFrame: number;
}

/* Deterministic Cinematic 3D Camera Controller */
const CameraRig: React.FC<{
  frame: number;
  hpToBtsFrame: number;
  btsToCoreFrame: number;
  fourGvs5GFrame: number;
  ctaFrame: number;
}> = ({ frame, hpToBtsFrame, btsToCoreFrame, fourGvs5GFrame, ctaFrame }) => {
  const { camera } = useThree();

  const keyframes = [0, hpToBtsFrame, btsToCoreFrame, fourGvs5GFrame, ctaFrame];

  const camX = interpolate(frame, keyframes, [-2.2, -3.4, 2.8, 1.4, -1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) + Math.sin(frame * 0.018) * 0.45;

  const camY = interpolate(frame, keyframes, [5.6, 3.6, 4.0, 5.2, 5.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const camZ = interpolate(frame, keyframes, [12.5, 9.2, 9.6, 8.2, 12.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookX = interpolate(frame, keyframes, [0.0, -1.2, 2.2, 0.8, 0.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookY = interpolate(frame, keyframes, [0.8, 1.1, 0.7, 2.8, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookX, lookY, 0);
  return null;
};

/* Cute Low-Poly 3D Tree */
const Tree3D: React.FC<{ pos: [number, number, number]; scale?: number }> = ({
  pos,
  scale = 1,
}) => (
  <group position={pos} scale={scale}>
    <mesh position={[0, 0.35, 0]}>
      <cylinderGeometry args={[0.1, 0.14, 0.7, 8]} />
      <meshStandardMaterial color="#92400E" roughness={0.85} />
    </mesh>
    <mesh position={[0, 0.95, 0]}>
      <sphereGeometry args={[0.5, 14, 14]} />
      <meshStandardMaterial color="#22C55E" roughness={0.6} />
    </mesh>
    <mesh position={[0.25, 1.15, 0.15]}>
      <sphereGeometry args={[0.32, 12, 12]} />
      <meshStandardMaterial color="#4ADE80" roughness={0.6} />
    </mesh>
  </group>
);

/* Colorful Pastel 3D Building */
const Building3D: React.FC<{
  pos: [number, number, number];
  size: [number, number, number];
  color: string;
  roofColor?: string;
}> = ({ pos, size: [w, h, d], color, roofColor = "#F8FAFC" }) => (
  <group position={[pos[0], pos[1] + h / 2, pos[2]]}>
    <mesh>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.05} />
    </mesh>
    {/* Roof cap */}
    <mesh position={[0, h / 2 + 0.06, 0]}>
      <boxGeometry args={[w + 0.12, 0.12, d + 0.12]} />
      <meshStandardMaterial color={roofColor} roughness={0.35} />
    </mesh>
    {/* Front glowing bright windows */}
    {[-0.25, 0.25].map((wx) =>
      Array.from({ length: Math.max(1, Math.floor(h / 0.85)) }).map((_, r) => (
        <mesh
          key={`${wx}-${r}`}
          position={[wx * w, -h / 2 + 0.55 + r * 0.72, d / 2 + 0.02]}
        >
          <boxGeometry args={[w * 0.28, 0.36, 0.03]} />
          <meshStandardMaterial
            color="#E0F2FE"
            emissive="#BAE6FD"
            emissiveIntensity={0.45}
          />
        </mesh>
      ))
    )}
  </group>
);

/* Fluffy Bright White 3D Sky Cloud */
const SkyCloud3D: React.FC<{ pos: [number, number, number]; scale?: number }> = ({
  pos,
  scale = 1,
}) => (
  <group position={pos} scale={scale}>
    <mesh position={[0, 0, 0]}>
      <sphereGeometry args={[0.75, 16, 16]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
    </mesh>
    <mesh position={[-0.65, -0.1, 0]}>
      <sphereGeometry args={[0.55, 14, 14]} />
      <meshStandardMaterial color="#F8FAFC" roughness={0.5} />
    </mesh>
    <mesh position={[0.68, -0.12, 0.1]}>
      <sphereGeometry args={[0.58, 14, 14]} />
      <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
    </mesh>
  </group>
);

/* Hero 3D BTS Cell Tower with Expanding 4G/5G Rings */
const TowerBTS3D: React.FC<{ frame: number; is5GMode: boolean }> = ({
  frame,
  is5GMode,
}) => {
  const speed = is5GMode ? 0.045 : 0.024;
  const ringCount = is5GMode ? 4 : 2;
  const ringColor = is5GMode ? "#10B981" : "#0EA5E9";

  return (
    <group position={[0.8, 0, -0.6]}>
      {/* Base Concrete Pad */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.95, 1.05, 0.24, 16]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.5} />
      </mesh>

      {/* Red & White Striped Tower Segments */}
      {[
        { y: 0.7, rBot: 0.48, rTop: 0.38, col: "#EF4444" },
        { y: 1.5, rBot: 0.38, rTop: 0.3, col: "#FFFFFF" },
        { y: 2.3, rBot: 0.3, rTop: 0.22, col: "#EF4444" },
        { y: 3.1, rBot: 0.22, rTop: 0.14, col: "#FFFFFF" },
        { y: 3.85, rBot: 0.14, rTop: 0.08, col: "#EF4444" },
      ].map((seg, i) => (
        <mesh key={i} position={[0, seg.y, 0]}>
          <cylinderGeometry args={[seg.rTop, seg.rBot, 0.8, 8]} />
          <meshStandardMaterial color={seg.col} roughness={0.35} metalness={0.2} />
        </mesh>
      ))}

      {/* 3 White 5G Sector Antenna Panels at Top */}
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, i) => (
        <mesh
          key={i}
          position={[Math.cos(ang) * 0.32, 3.85, Math.sin(ang) * 0.32]}
          rotation={[0, -ang, 0]}
        >
          <boxGeometry args={[0.14, 0.78, 0.28]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
        </mesh>
      ))}

      {/* Glowing Beacon Tip */}
      <mesh position={[0, 4.42, 0]}>
        <sphereGeometry args={[0.16, 14, 14]} />
        <meshStandardMaterial
          color={ringColor}
          emissive={ringColor}
          emissiveIntensity={1.6}
        />
      </mesh>

      {/* Expanding 3D Radio Wave Rings */}
      {Array.from({ length: ringCount }).map((_, idx) => {
        const phase = (frame * speed + idx / ringCount) % 1;
        const radius = 0.4 + phase * 3.4;
        const opacity = 1 - phase;
        return (
          <mesh
            key={idx}
            position={[0, 4.1, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[radius, is5GMode ? 0.065 : 0.05, 10, 40]} />
            <meshStandardMaterial
              color={ringColor}
              emissive={ringColor}
              emissiveIntensity={1.1}
              transparent
              opacity={opacity * 0.85}
            />
          </mesh>
        );
      })}
    </group>
  );
};

/* Core Network Data Center + Glowing Underground Fiber Conduit */
const CoreCenter3D: React.FC<{ frame: number; active: boolean }> = ({
  frame,
  active,
}) => {
  const pulseT = (frame % 32) / 32;

  return (
    <group>
      {/* Bright Modern Core Operator Building */}
      <group position={[4.2, 0, -0.6]}>
        <mesh position={[0, 0.95, 0]}>
          <boxGeometry args={[2.0, 1.9, 1.8]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.95, 0]}>
          <boxGeometry args={[2.12, 0.16, 1.92]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.25} />
        </mesh>
        {/* Glowing Server Stripes */}
        {[-0.45, 0, 0.45].map((y) => (
          <mesh key={y} position={[0, 0.95 + y, 0.92]}>
            <boxGeometry args={[1.4, 0.18, 0.05]} />
            <meshStandardMaterial
              color="#10B981"
              emissive="#10B981"
              emissiveIntensity={active ? 1.5 : 0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Glowing Fiber Optic Conduit from BTS (0.8) -> Core (4.2) */}
      <mesh position={[2.5, 0.08, -0.6]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 3.4, 12]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#FBBF24"
          emissiveIntensity={active ? 1.4 : 0.4}
        />
      </mesh>

      {/* Racing Light Pulse along Fiber Optic */}
      <mesh position={[0.8 + pulseT * 3.4, 0.18, -0.6]}>
        <sphereGeometry args={[0.2, 14, 14]} />
        <meshStandardMaterial
          color="#FEF08A"
          emissive="#FACC15"
          emissiveIntensity={1.8}
        />
      </mesh>
    </group>
  );
};

/* Floating 3D Smartphone sending Radio Orbs to BTS Tower */
const PhoneAndSignal3D: React.FC<{ frame: number }> = ({ frame }) => {
  const bob = Math.sin(frame * 0.08) * 0.14;
  const t = (frame % 42) / 42;

  return (
    <group>
      {/* Cute Floating 3D Smartphone */}
      <group position={[-2.9, 1.35 + bob, 1.6]} rotation={[0.08, 0.55, 0]}>
        <mesh>
          <boxGeometry args={[0.92, 1.68, 0.12]} />
          <meshStandardMaterial color="#1E293B" roughness={0.25} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <boxGeometry args={[0.8, 1.48, 0.02]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>

      {/* Flying Signal Orb from Phone -> Top of BTS Tower */}
      <mesh
        position={[
          interpolate(t, [0, 1], [-2.5, 0.8]),
          interpolate(t, [0, 1], [1.9, 4.1]) + Math.sin(t * Math.PI) * 0.7,
          interpolate(t, [0, 1], [1.4, -0.6]),
        ]}
      >
        <sphereGeometry args={[0.18, 14, 14]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#0EA5E9"
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
};

/* Animated 3D Car cruising down the bright city street */
const Car3D: React.FC<{ frame: number }> = ({ frame }) => {
  const x = interpolate((frame % 180) / 180, [0, 1], [-5.8, 5.8]);
  return (
    <group position={[x, 0.25, 2.3]}>
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[1.05, 0.34, 0.56]} />
        <meshStandardMaterial color="#F59E0B" roughness={0.3} />
      </mesh>
      <mesh position={[0.05, 0.38, 0]}>
        <boxGeometry args={[0.55, 0.24, 0.48]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.25} />
      </mesh>
    </group>
  );
};

export const City5G3DStage: React.FC<City5G3DStageProps> = ({
  hpToBtsFrame,
  btsToCoreFrame,
  fourGvs5GFrame,
  ctaFrame,
}) => {
  const frame = useCurrentFrame();
  const is5GMode = frame >= fourGvs5GFrame;
  const fiberActive = frame >= btsToCoreFrame;
  const cloudDrift = Math.sin(frame * 0.012) * 1.1;

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      camera={{ fov: 44, position: [-2.2, 5.6, 12.5] }}
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Bright Cheerful Daylight Sky */}
      <color attach="background" args={["#93C5FD"]} />
      <fog attach="fog" args={["#BAE6FD", 18, 38]} />

      {/* Warm Sunny Lighting */}
      <hemisphereLight args={["#E0F2FE", "#86EFAC", 1.15]} />
      <directionalLight position={[10, 16, 10]} intensity={1.35} color="#FFFBEB" />
      <directionalLight position={[-8, 8, -6]} intensity={0.45} color="#BAE6FD" />

      <CameraRig
        frame={frame}
        hpToBtsFrame={hpToBtsFrame}
        btsToCoreFrame={btsToCoreFrame}
        fourGvs5GFrame={fourGvs5GFrame}
        ctaFrame={ctaFrame}
      />

      {/* Fluffy Bright 3D Clouds in Sky */}
      <SkyCloud3D pos={[-4.2 + cloudDrift, 6.4, -5.5]} scale={1.2} />
      <SkyCloud3D pos={[3.5 - cloudDrift * 0.8, 7.1, -6.5]} scale={1.4} />
      <SkyCloud3D pos={[0.2 + cloudDrift * 0.5, 5.8, -8.0]} scale={1.0} />

      {/* Bright Green Miniature City Island Base */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[14.5, 0.7, 10.5]} />
        <meshStandardMaterial color="#4ADE80" roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.85, 0]}>
        <boxGeometry args={[14.1, 0.4, 10.1]} />
        <meshStandardMaterial color="#FDE68A" roughness={0.8} />
      </mesh>

      {/* Asphalt Road + White Dashes */}
      <mesh position={[0, 0.02, 2.3]}>
        <boxGeometry args={[14.5, 0.05, 1.5]} />
        <meshStandardMaterial color="#334155" roughness={0.85} />
      </mesh>
      {[-5, -3, -1, 1, 3, 5].map((rx) => (
        <mesh key={rx} position={[rx, 0.055, 2.3]}>
          <boxGeometry args={[0.9, 0.02, 0.14]} />
          <meshStandardMaterial color="#F8FAFC" />
        </mesh>
      ))}

      {/* Animated 3D Car */}
      <Car3D frame={frame} />

      {/* Colorful Pastel 3D City Buildings */}
      <Building3D pos={[-4.4, 0, -1.8]} size={[1.6, 2.8, 1.5]} color="#FB7185" />
      <Building3D pos={[-2.4, 0, -2.2]} size={[1.5, 2.1, 1.5]} color="#FBBF24" />
      <Building3D pos={[-4.5, 0, 0.4]} size={[1.4, 1.7, 1.3]} color="#A78BFA" />
      <Building3D pos={[-1.0, 0, -2.5]} size={[1.4, 2.4, 1.4]} color="#2DD4BF" />
      <Building3D pos={[2.6, 0, -2.6]} size={[1.5, 2.0, 1.4]} color="#FDBA74" />
      <Building3D pos={[4.8, 0, 0.6]} size={[1.3, 1.6, 1.3]} color="#60A5FA" />

      {/* Cute Low-Poly 3D Trees */}
      <Tree3D pos={[-3.3, 0, 0.2]} scale={0.95} />
      <Tree3D pos={[-0.8, 0, 0.5]} scale={1.05} />
      <Tree3D pos={[2.2, 0, 0.7]} scale={0.9} />
      <Tree3D pos={[-5.6, 0, 0.9]} scale={0.85} />
      <Tree3D pos={[5.6, 0, -1.6]} scale={1.0} />
      <Tree3D pos={[0.2, 0, -2.8]} scale={0.85} />

      {/* Hero 3D BTS Cell Tower + Expanding 4G/5G Rings */}
      <TowerBTS3D frame={frame} is5GMode={is5GMode} />

      {/* Hero 3D Core Data Center + Glowing Fiber Conduit */}
      <CoreCenter3D frame={frame} active={fiberActive} />

      {/* Hero 3D Smartphone + Radio Signal Orbs */}
      <PhoneAndSignal3D frame={frame} />
    </ThreeCanvas>
  );
};
