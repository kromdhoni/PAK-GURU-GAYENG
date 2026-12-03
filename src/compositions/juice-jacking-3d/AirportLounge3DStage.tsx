import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useLoader, useThree } from "@react-three/fiber";
import { interpolate, staticFile, useCurrentFrame } from "remotion";

export interface AirportStageMarks {
  anatomyFrame: number;
  chipFrame: number;
  quizFrame: number;
  defenseFrame: number;
  ctaFrame: number;
}

/* ============================================================================
 * 1. CINEMATIC LIVING CAMERA RIG
 * ========================================================================== */
const AirportCameraRig: React.FC<{ frame: number } & AirportStageMarks> = ({
  frame,
  anatomyFrame,
  chipFrame,
  quizFrame,
  defenseFrame,
  ctaFrame,
}) => {
  const { camera } = useThree();
  const keys = [0, anatomyFrame, chipFrame, quizFrame, defenseFrame, ctaFrame];

  const breatheX = Math.sin(frame * 0.025) * 0.16;
  const breatheY = Math.cos(frame * 0.02) * 0.07;

  const camX =
    interpolate(frame, keys, [-1.4, 0.25, 3.5, -0.35, -1.5, 1.3], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) + breatheX;

  const camY =
    interpolate(frame, keys, [3.1, 2.25, 2.75, 3.25, 2.7, 3.05], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) + breatheY;

  const camZ = interpolate(frame, keys, [8.2, 4.35, 5.4, 8.0, 5.8, 7.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookX = interpolate(frame, keys, [0.0, 0.2, 0.15, 0.0, 0.15, -0.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lookY = interpolate(frame, keys, [1.75, 1.68, 1.85, 1.8, 1.75, 1.75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookX, lookY, 0);
  return null;
};

/* ============================================================================
 * 2. PAPER-CUTOUT 3D PAK GURU GAYENG STANDING IN BRIGHT AIRPORT LOUNGE
 * ========================================================================== */
const PakGuru3DCutout: React.FC<{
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
    const tex =
      pose === "curious"
        ? textures[0]
        : pose === "explain"
          ? textures[1]
          : textures[2];
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [pose, textures]);

  const bobY = Math.sin(frame * 0.09) * 0.045;
  const swayZ = Math.sin(frame * 0.055) * 0.025;

  return (
    <group
      position={[position[0], position[1] + bobY, position[2]]}
      rotation={[0, rotationY, swayZ]}
    >
      <mesh position={[0, 1.38, 0]}>
        <planeGeometry args={[1.95, 2.76]} />
        <meshBasicMaterial
          map={activeTex}
          transparent
          alphaTest={0.12}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Soft Daylight Floor Shadow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.72, 24]} />
        <meshBasicMaterial color="#94A3B8" transparent opacity={0.42} />
      </mesh>
    </group>
  );
};

/* ============================================================================
 * 3. BRIGHT DAYLIGHT AIRPORT BACKGROUND: BLUE SKY, CLOUDS, FLYING PLANE
 * ========================================================================== */
const AirportEnvironment3D: React.FC<{ frame: number }> = ({ frame }) => {
  const planeX = ((frame * 0.06) % 24) - 12;
  const planeY = 5.3 + Math.sin(frame * 0.04) * 0.2;
  const leafSway = Math.sin(frame * 0.06) * 0.04;

  const clouds = useMemo(
    () => [
      { x: -6.5, y: 6.2, z: -10.5, s: 1.2 },
      { x: 1.5, y: 6.8, z: -12.0, s: 1.5 },
      { x: 7.2, y: 5.8, z: -11.0, s: 1.1 },
    ],
    []
  );

  return (
    <group>
      {/* Bright Polished Cream-White Airport Marble Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[32, 32]} />
        <meshStandardMaterial color="#F1F5F9" roughness={0.28} metalness={0.08} />
      </mesh>

      {/* Subtle Warm Floor Tile Accents */}
      {[-3.4, 3.4].map((x) => (
        <mesh key={x} position={[x, 0.015, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.16, 16]} />
          <meshStandardMaterial color="#0284C7" roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 0.012, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 0.14]} />
        <meshStandardMaterial color="#CBD5E1" />
      </mesh>

      {/* Bright Sunlit Glass Terminal Wall & Silver Aluminum Mullions */}
      <mesh position={[0, 4.4, -5.8]}>
        <planeGeometry args={[26, 9.5]} />
        <meshStandardMaterial
          color="#E0F2FE"
          transparent
          opacity={0.28}
          roughness={0.1}
        />
      </mesh>
      {[-6, -3, 0, 3, 6].map((x) => (
        <mesh key={x} position={[x, 4.4, -5.65]}>
          <boxGeometry args={[0.2, 9.5, 0.24]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.55} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 2.8, -5.65]}>
        <boxGeometry args={[24, 0.18, 0.24]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.55} roughness={0.25} />
      </mesh>

      {/* Fluffy White Daylight Clouds Outside Terminal */}
      {clouds.map((c, idx) => (
        <group
          key={idx}
          position={[c.x + Math.sin(frame * 0.008 + idx) * 0.8, c.y, c.z]}
          scale={c.s}
        >
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.7, 14, 14]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0.65, -0.12, 0]}>
            <sphereGeometry args={[0.52, 12, 12]} />
            <meshBasicMaterial color="#F8FAFC" />
          </mesh>
          <mesh position={[-0.62, -0.14, 0]}>
            <sphereGeometry args={[0.5, 12, 12]} />
            <meshBasicMaterial color="#F8FAFC" />
          </mesh>
        </group>
      ))}

      {/* Bright White-Blue Airplane Crossing Clear Blue Sky */}
      <group position={[planeX, planeY, -8.0]} rotation={[0, 0, -0.04]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.17, 1.4, 8, 12]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
        </mesh>
        <mesh position={[0.05, 0, 0]}>
          <boxGeometry args={[0.4, 0.06, 1.75]} />
          <meshStandardMaterial color="#E2E8F0" />
        </mesh>
        <mesh position={[-0.68, 0.24, 0]}>
          <boxGeometry args={[0.3, 0.38, 0.06]} />
          <meshStandardMaterial color="#0284C7" />
        </mesh>
      </group>

      {/* Bright Modern Airport Waiting Bench (Right Back) */}
      <group position={[3.3, 0, -2.2]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[2.4, 0.14, 0.72]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.02, -0.32]} rotation={[-0.14, 0, 0]}>
          <boxGeometry args={[2.4, 0.75, 0.12]} />
          <meshStandardMaterial color="#0284C7" roughness={0.35} />
        </mesh>
        {[-0.95, 0.95].map((lx) => (
          <mesh key={lx} position={[lx, 0.27, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.54, 12]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Vibrant Potted Lounge Plant (Left Back) */}
      <group position={[-3.3, 0, -2.0]}>
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.38, 0.28, 0.76, 16]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
        </mesh>
        <group position={[0, 0.85, 0]} rotation={[0, 0, leafSway]}>
          {[0, 1.1, 2.2, 3.4, 4.6, 5.5].map((ang, idx) => (
            <mesh
              key={idx}
              position={[
                Math.cos(ang) * 0.22,
                0.32 + (idx % 2) * 0.16,
                Math.sin(ang) * 0.22,
              ]}
              rotation={[0.45, ang, 0.3]}
            >
              <coneGeometry args={[0.17, 0.68, 6]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#22C55E" : "#16A34A"}
                roughness={0.45}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};

/* ============================================================================
 * 4. HERO BRIGHT 3D CHARGING KIOSK + USB X-RAY 4 WIRES + HIDDEN CHIP + PHONE
 * ========================================================================== */
const ChargingKioskAndUsb3D: React.FC<{ frame: number } & AirportStageMarks> = ({
  frame,
  anatomyFrame,
  chipFrame,
  quizFrame,
  defenseFrame,
  ctaFrame,
}) => {
  const isAnatomy = frame >= anatomyFrame && frame < chipFrame;
  const isChipReveal = frame >= chipFrame && frame < quizFrame;
  const isDanger = frame >= 52 && frame < defenseFrame;
  const isDefense = frame >= defenseFrame;

  const ledColor = isDefense ? "#10B981" : isDanger ? "#EF4444" : "#0284C7";
  const ledPulse = 0.7 + Math.sin(frame * 0.22) * 0.35;

  // 1. Plug-in animation in Hook (frames 18..52)
  const plugProgress = interpolate(frame, [18, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const plugX = interpolate(plugProgress, [0, 1], [0.22, -0.34]);

  // 2. X-Ray outer jacket transparency during USB Anatomy & Hidden Chip
  const xrayFactor =
    frame >= anatomyFrame && frame < quizFrame
      ? interpolate(
          frame,
          [anatomyFrame, anatomyFrame + 22, quizFrame - 15, quizFrame],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 0;

  // 3. Mechanical sliding panel on kiosk to reveal Hidden Hacker Chip
  const panelOpen =
    frame >= chipFrame
      ? interpolate(
          frame,
          [chipFrame, chipFrame + 28, quizFrame - 15, quizFrame],
          [0, 1, 1, 0.25],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 0;

  // 4. USB Data Blocker drop-in during Defense scene
  const blockerDrop = interpolate(
    frame,
    [defenseFrame + 120, defenseFrame + 165],
    [1.6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const showBlocker = frame >= defenseFrame + 115;

  const phoneFloatY = Math.sin(frame * 0.08) * 0.06;
  const shieldSpin = frame * 0.04;

  const powerDots = [0, 0.25, 0.5, 0.75];
  const dataCubes = [0.1, 0.42, 0.74];

  return (
    <group position={[0, 0, 0]}>
      {/* === PUBLIC CHARGING KIOSK TOWER (BRIGHT WHITE-SILVER MODERN) === */}
      <group position={[-1.1, 0, 0]}>
        {/* Clean Silver Base */}
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[1.65, 0.28, 1.35]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.35} roughness={0.3} />
        </mesh>

        {/* Main Pillar Body (Crisp White-Pearl) */}
        <mesh position={[0, 1.75, 0]}>
          <boxGeometry args={[1.25, 3.05, 0.96]} />
          <meshStandardMaterial color="#F8FAFC" metalness={0.15} roughness={0.25} />
        </mesh>

        {/* Bright Status LED Edge Strips */}
        {[-0.63, 0.63].map((ex) => (
          <mesh key={ex} position={[ex, 1.75, 0.48]}>
            <boxGeometry args={[0.07, 2.9, 0.07]} />
            <meshStandardMaterial
              color={ledColor}
              emissive={ledColor}
              emissiveIntensity={ledPulse}
            />
          </mesh>
        ))}

        {/* Top Illuminated Header Sign */}
        <mesh position={[0, 3.05, 0.5]}>
          <boxGeometry args={[1.12, 0.48, 0.08]} />
          <meshStandardMaterial
            color={ledColor}
            emissive={ledColor}
            emissiveIntensity={0.65}
          />
        </mesh>

        {/* Front Display Screen */}
        <mesh position={[0, 2.25, 0.5]}>
          <boxGeometry args={[0.96, 0.66, 0.05]} />
          <meshStandardMaterial
            color={isDefense ? "#DCFCE7" : isDanger ? "#FFE4E6" : "#E0F2FE"}
            emissive={ledColor}
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* USB Port Module on Right Side of Kiosk */}
        <mesh position={[0.64, 1.68, 0]}>
          <boxGeometry args={[0.16, 0.44, 0.5]} />
          <meshStandardMaterial color="#64748B" metalness={0.6} roughness={0.25} />
        </mesh>
        {/* USB Slot Cavity */}
        <mesh position={[0.73, 1.68, 0]}>
          <boxGeometry args={[0.04, 0.14, 0.28]} />
          <meshBasicMaterial color="#0F172A" />
        </mesh>

        {/* === HIDDEN HACKER MINI-COMPUTER CHIP INSIDE KIOSK === */}
        <group position={[0.18, 1.68, 0]}>
          {/* Vibrant Green PCB Board */}
          <mesh>
            <boxGeometry args={[0.74, 0.54, 0.58]} />
            <meshStandardMaterial color="#16A34A" roughness={0.4} metalness={0.15} />
          </mesh>
          {/* Dark SoC Processor Chip */}
          <mesh position={[0.08, 0.02, 0.3]}>
            <boxGeometry args={[0.34, 0.34, 0.08]} />
            <meshStandardMaterial color="#1E293B" roughness={0.3} metalness={0.5} />
          </mesh>
          {/* Blinking Red Hacker Spy LED */}
          <mesh position={[-0.22, 0.16, 0.32]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial
              color="#EF4444"
              emissive="#EF4444"
              emissiveIntensity={Math.floor(frame / 6) % 2 === 0 ? 2.2 : 0.35}
            />
          </mesh>
          {/* Mini Spy Antenna */}
          <mesh position={[-0.26, 0.48, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.5, 8]} />
            <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.6} />
          </mesh>
        </group>

        {/* Mechanical Sliding Side Hatch (Opens in Scene 3!) */}
        <mesh position={[0.18, 1.68 + panelOpen * 0.88, 0.51]}>
          <boxGeometry args={[0.94, 0.74, 0.07]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.3} roughness={0.28} />
        </mesh>
      </group>

      {/* === USB CABLE + 4-WIRE X-RAY CUTAWAY === */}
      <group position={[0, 1.68, 0]}>
        {/* USB-A Metal Connector Plugging Into Kiosk */}
        <group position={[plugX, 0, 0]}>
          <mesh position={[-0.14, 0, 0]}>
            <boxGeometry args={[0.24, 0.12, 0.22]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0.08, 0, 0]}>
            <boxGeometry args={[0.26, 0.18, 0.28]} />
            <meshStandardMaterial color="#334155" roughness={0.4} />
          </mesh>
        </group>

        {/* Outer Cable Jacket (Clean Light Slate, Fades to Glass during X-Ray) */}
        <mesh position={[0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 1.68, 18]} />
          <meshStandardMaterial
            color="#94A3B8"
            transparent
            opacity={interpolate(xrayFactor, [0, 1], [0.95, 0.2])}
            roughness={0.35}
          />
        </mesh>

        {/* 4 INTERNAL USB WIRES (Super vivid colors for daylight readability) */}
        {/* Wire 1: RED (+5V Power) */}
        <mesh position={[0.56, 0.06, 0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.66, 10]} />
          <meshStandardMaterial
            color="#EF4444"
            emissive="#EF4444"
            emissiveIntensity={isAnatomy ? 0.65 : 0.2}
          />
        </mesh>
        {/* Wire 2: BLACK (GND Power) */}
        <mesh position={[0.56, -0.06, 0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.66, 10]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} />
        </mesh>
        {/* Wire 3: GREEN (Data D+) */}
        <mesh position={[0.56, 0.06, -0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.66, 10]} />
          <meshStandardMaterial
            color="#16A34A"
            emissive="#22C55E"
            emissiveIntensity={isAnatomy || isChipReveal ? 0.75 : 0.2}
          />
        </mesh>
        {/* Wire 4: WHITE (Data D-) */}
        <mesh position={[0.56, -0.06, -0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.66, 10]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#38BDF8"
            emissiveIntensity={isAnatomy || isChipReveal ? 0.45 : 0.1}
          />
        </mesh>

        {/* LIVING GOLD ELECTRICITY PULSES (Kiosk -> Phone) */}
        {plugProgress > 0.9 &&
          powerDots.map((offset, idx) => {
            const t = (frame * 0.026 + offset) % 1;
            const px = interpolate(t, [0, 1], [-0.25, 1.38]);
            return (
              <mesh key={`pwr-${idx}`} position={[px, 0.06, 0.08]}>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial
                  color="#F59E0B"
                  emissive="#FBBF24"
                  emissiveIntensity={1.1}
                />
              </mesh>
            );
          })}

        {/* LIVING RED STOLEN DATA CUBES (Sucked Phone -> Kiosk Hacker Chip!) */}
        {plugProgress > 0.9 &&
          !showBlocker &&
          dataCubes.map((offset, idx) => {
            const t = (frame * 0.022 + offset) % 1;
            const dx = interpolate(t, [0, 1], [1.35, -0.65]);
            return (
              <mesh
                key={`data-${idx}`}
                position={[dx, -0.02, -0.08]}
                rotation={[frame * 0.08, frame * 0.1, 0]}
              >
                <boxGeometry args={[0.12, 0.12, 0.12]} />
                <meshStandardMaterial
                  color="#DC2626"
                  emissive="#EF4444"
                  emissiveIntensity={0.9}
                />
              </mesh>
            );
          })}

        {/* === USB DATA BLOCKER ADAPTER (Drops in during Defense Scene!) === */}
        {showBlocker && (
          <group position={[0.05, blockerDrop, 0]}>
            <mesh>
              <boxGeometry args={[0.44, 0.3, 0.36]} />
              <meshStandardMaterial
                color="#10B981"
                emissive="#059669"
                emissiveIntensity={0.45}
                metalness={0.25}
                roughness={0.25}
              />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.25, 0.035, 12, 24]} />
              <meshStandardMaterial
                color="#34D399"
                emissive="#10B981"
                emissiveIntensity={0.8}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* === USER 3D SMARTPHONE (BRIGHT SILVER TITANIUM FRAME) === */}
      <group
        position={[1.72, 1.68 + phoneFloatY, 0.05]}
        rotation={[0, -0.25, Math.sin(frame * 0.05) * 0.03]}
      >
        <mesh>
          <boxGeometry args={[0.9, 1.74, 0.12]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.65} roughness={0.2} />
        </mesh>
        {/* Crisp Bright Phone Screen */}
        <mesh position={[0, 0, 0.066]}>
          <planeGeometry args={[0.8, 1.6]} />
          <meshStandardMaterial
            color={isDefense ? "#D1FAE5" : isDanger ? "#FFE4E6" : "#E0F2FE"}
            roughness={0.2}
          />
        </mesh>
        {/* Battery Icon Bar on Screen */}
        <mesh position={[0, 0.22, 0.078]}>
          <boxGeometry args={[0.38, 0.58, 0.02]} />
          <meshStandardMaterial
            color={isDefense ? "#10B981" : "#F59E0B"}
            emissive={isDefense ? "#10B981" : "#F59E0B"}
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Protective 3D Energy Shield Ring around Phone in Defense & CTA */}
        {(isDefense || frame >= ctaFrame) && (
          <group rotation={[shieldSpin * 0.6, shieldSpin, 0]}>
            <mesh>
              <torusGeometry args={[1.18, 0.04, 14, 42]} />
              <meshStandardMaterial
                color="#10B981"
                emissive="#34D399"
                emissiveIntensity={0.85}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0.5, 0]}>
              <torusGeometry args={[1.05, 0.03, 12, 36]} />
              <meshStandardMaterial
                color="#0284C7"
                emissive="#38BDF8"
                emissiveIntensity={0.75}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* === PERSONAL POWERBANK 3D (Rises in Defense Scene) === */}
      {isDefense && (
        <group
          position={[
            1.72,
            interpolate(
              frame,
              [defenseFrame + 100, defenseFrame + 135],
              [-0.8, 0.35],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            ),
            0.65,
          ]}
          rotation={[0, frame * 0.025, 0]}
        >
          <mesh>
            <boxGeometry args={[0.88, 0.26, 1.28]} />
            <meshStandardMaterial color="#0284C7" metalness={0.35} roughness={0.25} />
          </mesh>
          {[-0.2, -0.07, 0.07, 0.2].map((lx) => (
            <mesh key={lx} position={[lx, 0.14, 0.38]}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial color="#34D399" />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/* ============================================================================
 * 5. EXPORTED BRIGHT DAYLIGHT 3D STAGE CANVAS
 * ========================================================================== */
export const AirportLounge3DStage: React.FC<AirportStageMarks> = (marks) => {
  const frame = useCurrentFrame();

  const mascotPose: "curious" | "explain" | "cta" =
    frame >= marks.ctaFrame
      ? "cta"
      : frame >= marks.anatomyFrame
        ? "explain"
        : "curious";

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      dpr={1}
      camera={{ fov: 44, near: 0.1, far: 60, position: [-1.4, 3.1, 8.2] }}
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Clear Bright Daylight Sky Blue Background & Soft Horizon Mist */}
      <color attach="background" args={["#93C5FD"]} />
      <fog attach="fog" args={["#E0F2FE", 18, 36]} />

      {/* Full Bright Daylight Studio + Sunlight Rig */}
      <hemisphereLight args={["#FFFFFF", "#E2E8F0", 1.35]} />
      <ambientLight intensity={0.95} color="#FFFFFF" />
      <directionalLight position={[6, 12, 8]} intensity={1.75} color="#FFFBEB" />
      <directionalLight position={[-6, 6, 6]} intensity={0.95} color="#E0F2FE" />

      <AirportCameraRig frame={frame} {...marks} />
      <AirportEnvironment3D frame={frame} />
      <ChargingKioskAndUsb3D frame={frame} {...marks} />
      <PakGuru3DCutout
        frame={frame}
        pose={mascotPose}
        position={[-2.75, 0.02, 1.15]}
        rotationY={0.34}
      />
    </ThreeCanvas>
  );
};
