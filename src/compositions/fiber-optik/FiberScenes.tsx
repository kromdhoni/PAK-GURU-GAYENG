import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Cable,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
  AlertTriangle,
} from "lucide-react";
import { PakGuruMascot } from "../../components/PakGuruMascot";

const StepBadge: React.FC<{ label: string; color: string }> = ({
  label,
  color,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 26px",
        borderRadius: 999,
        background: `${color}1F`,
        border: `1.5px solid ${color}80`,
        color,
        fontSize: 26,
        fontWeight: 800,
        letterSpacing: 1.8,
        textTransform: "uppercase",
      }}
    >
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: color,
          boxShadow: `0 0 12px ${color}`,
        }}
      />
      {label}
    </div>
  );
};

/* ---------------- SCENE 1: HOOK ---------------- */
export const FiberHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  const beamX = ((frame * 26) % 1080) - 220;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 60px 410px",
        gap: 28,
      }}
    >
      <StepBadge label="PAK GURU GAYENG • TJKT" color="#38BDF8" />

      <div
        style={{
          transform: `translateY(${interpolate(titleSpring, [0, 1], [44, 0])}px)`,
          opacity: titleSpring,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.06,
            letterSpacing: -2,
          }}
        >
          FIBER OPTIK
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: -1.5,
            background: "linear-gradient(90deg, #38BDF8, #FACC15, #34D399)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          INTERNET LEWAT CAHAYA?
        </div>
      </div>

      {/* Glowing Glass Fiber Strip */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 44,
          borderRadius: 99,
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid rgba(56, 189, 248, 0.55)",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: beamX,
            width: 240,
            height: 16,
            borderRadius: 99,
            background:
              "linear-gradient(90deg, rgba(56,189,248,0), #38BDF8, #FACC15, rgba(250,204,21,0))",
          }}
        />
      </div>

      {/* Pak Guru Gayeng Hero Mascot */}
      <PakGuruMascot mode="hero" pose="curious" size={340} delayFrames={12} accentColor="#38BDF8" />
    </div>
  );
};

/* ---------------- SCENE 2: STRUCTURE (CORE, CLADDING, JACKET) ---------------- */
export const FiberStructureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layers = [
    {
      name: "1. CORE (Inti Kaca)",
      desc: "Kaca super bening setipis rambut (~9 µm), jalur utama cahaya",
      color: "#38BDF8",
      delay: 14,
    },
    {
      name: "2. CLADDING (Pemantul)",
      desc: "Lapisan cermin pengunci cahaya agar tidak bocor keluar",
      color: "#A855F7",
      delay: 64,
    },
    {
      name: "3. JACKET (Pelindung)",
      desc: "Lapisan luar pelindung kabel dari benturan, air, & cuaca",
      color: "#F59E0B",
      delay: 112,
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "165px 56px 420px",
        gap: 32,
        position: "relative",
      }}
    >
      {/* Corner Mascot */}
      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={152}
        accentColor="#38BDF8"
        style={{ position: "absolute", top: 155, right: 54, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <StepBadge label="STRUKTUR KABEL" color="#38BDF8" />
      </div>

      <div
        style={{
          alignSelf: "flex-start",
          fontSize: 56,
          fontWeight: 900,
          letterSpacing: -1.5,
          maxWidth: 740,
          lineHeight: 1.1,
        }}
      >
        3 Lapisan Utama Fiber Optik
      </div>

      {/* Concentric Cross-section Visual */}
      <div
        style={{
          width: "100%",
          padding: "26px 32px",
          borderRadius: 28,
          background: "rgba(15, 23, 42, 0.9)",
          border: "1.5px solid rgba(255,255,255,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        {/* Concentric circles */}
        <div
          style={{
            width: 170,
            height: 170,
            borderRadius: "50%",
            background: "rgba(245, 158, 11, 0.22)",
            border: "4px solid #F59E0B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 114,
              height: 114,
              borderRadius: "50%",
              background: "rgba(168, 85, 247, 0.28)",
              border: "4px solid #A855F7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "#38BDF8",
                boxShadow: "0 0 24px #38BDF8",
              }}
            />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 800, color: "#7DD3FC" }}>
            <Layers size={28} color="#38BDF8" /> Core = Jalur Cahaya
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 800, color: "#D8B4FE" }}>
            <Layers size={28} color="#A855F7" /> Cladding = Pemantul
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 800, color: "#FCD34D" }}>
            <Layers size={28} color="#F59E0B" /> Jacket = Pelindung
          </div>
        </div>
      </div>

      {/* Layer Cards */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {layers.map((layer) => {
          const s = spring({
            frame: frame - layer.delay,
            fps,
            config: { damping: 14, stiffness: 150 },
          });
          return (
            <div
              key={layer.name}
              style={{
                opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [-60, 0])}px)`,
                padding: "22px 28px",
                borderRadius: 24,
                background: "rgba(15, 23, 42, 0.92)",
                borderLeft: `8px solid ${layer.color}`,
                borderTop: "1px solid rgba(255,255,255,0.1)",
                borderRight: "1px solid rgba(255,255,255,0.1)",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 900, color: layer.color }}>
                {layer.name}
              </div>
              <div style={{ fontSize: 24, color: "#CBD5E1", marginTop: 4 }}>
                {layer.desc}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: TOTAL INTERNAL REFLECTION ---------------- */
export const FiberReflectionScene: React.FC = () => {
  const frame = useCurrentFrame();

  const dashOffset = -(frame * 14);
  const progress = (frame % 90) / 90;

  // Compute bouncing photon position along 4-segment zig-zag
  const segs = [
    [40, 150, 220, 40],
    [220, 40, 420, 220],
    [420, 220, 620, 40],
    [620, 40, 820, 180],
  ];
  const segFloat = progress * segs.length;
  const segIdx = Math.min(segs.length - 1, Math.floor(segFloat));
  const localT = segFloat - segIdx;
  const [x1, y1, x2, y2] = segs[segIdx];
  const dotX = x1 + (x2 - x1) * localT;
  const dotY = y1 + (y2 - y1) * localT;

  const bits = ["1", "0", "1", "1", "0", "0", "1", "0"];
  const activeBit = Math.floor(frame / 8) % bits.length;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "165px 56px 420px",
        gap: 32,
        position: "relative",
      }}
    >
      <PakGuruMascot
        mode="corner"
        size={148}
        style={{ position: "absolute", top: 155, right: 54, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <StepBadge label="PEMANTULAN SEMPURNA" color="#FACC15" />
      </div>

      <div
        style={{
          alignSelf: "flex-start",
          fontSize: 54,
          fontWeight: 900,
          letterSpacing: -1.5,
          maxWidth: 740,
          lineHeight: 1.1,
        }}
      >
        Cahaya Biner Melaju di Dalam Kaca
      </div>

      {/* SVG Total Internal Reflection Tube */}
      <div
        style={{
          width: "100%",
          padding: "28px 24px",
          borderRadius: 30,
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid rgba(56, 189, 248, 0.4)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            fontWeight: 800,
            color: "#D8B4FE",
          }}
        >
          <span>CLADDING (DINDING PEMANTUL)</span>
          <span style={{ color: "#FACC15" }}>~200.000 km/detik ⚡</span>
        </div>

        <svg width="100%" viewBox="0 0 860 260" style={{ display: "block" }}>
          {/* Cladding Top & Bottom */}
          <rect x="0" y="0" width="860" height="28" rx="10" fill="#7E22CE" opacity="0.65" />
          <rect x="0" y="232" width="860" height="28" rx="10" fill="#7E22CE" opacity="0.65" />

          {/* Glass Core */}
          <rect x="0" y="28" width="860" height="204" fill="#0C192C" />

          {/* Zig-zag Light Path */}
          <polyline
            points="40,150 220,40 420,220 620,40 820,180"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.35"
          />
          <polyline
            points="40,150 220,40 420,220 620,40 820,180"
            fill="none"
            stroke="#FACC15"
            strokeWidth="6"
            strokeDasharray="36 24"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Moving Photon Orb */}
          <circle cx={dotX} cy={dotY} r="20" fill="#38BDF8" opacity="0.35" />
          <circle cx={dotX} cy={dotY} r="11" fill="#FEF08A" />
        </svg>

        {/* Binary Pulse Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 10,
            marginTop: 6,
          }}
        >
          {bits.map((b, i) => {
            const on = i === activeBit;
            return (
              <div
                key={`${i}-${b}`}
                style={{
                  flex: 1,
                  padding: "14px 0",
                  borderRadius: 14,
                  textAlign: "center",
                  fontSize: 34,
                  fontWeight: 900,
                  fontFamily: "Consolas, monospace",
                  background: on
                    ? "#FACC15"
                    : b === "1"
                      ? "rgba(56, 189, 248, 0.2)"
                      : "rgba(255,255,255,0.06)",
                  color: on ? "#050814" : b === "1" ? "#7DD3FC" : "#64748B",
                }}
              >
                {b}
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontSize: 28,
          fontWeight: 800,
          color: "#FDE047",
        }}
      >
        <Sun size={34} color="#FACC15" />
        Kedipan Cahaya = Data Biner 0 &amp; 1
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: COPPER vs FIBER OPTIK ---------------- */
export const FiberCompareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const copperSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 14, stiffness: 140 },
  });
  const fiberSpring = spring({
    frame: frame - 85,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "165px 56px 420px",
        gap: 30,
        position: "relative",
      }}
    >
      <PakGuruMascot
        mode="corner"
        size={148}
        style={{ position: "absolute", top: 155, right: 54, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <StepBadge label="PERBANDINGAN KABEL" color="#34D399" />
      </div>

      <div
        style={{
          alignSelf: "flex-start",
          fontSize: 56,
          fontWeight: 900,
          letterSpacing: -1.5,
        }}
      >
        Tembaga vs Fiber Optik
      </div>

      {/* Copper Card */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.25, copperSpring),
          transform: `translateY(${interpolate(copperSpring, [0, 1], [35, 0])}px)`,
          padding: "28px 32px",
          borderRadius: 28,
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid rgba(245, 158, 11, 0.65)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Cable size={40} color="#F59E0B" />
          <span style={{ fontSize: 38, fontWeight: 900, color: "#FCD34D" }}>
            Kabel Tembaga (UTP)
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 26, color: "#CBD5E1" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Zap size={24} color="#F59E0B" /> Media: Sinyal Listrik
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <AlertTriangle size={24} color="#FB7185" /> Rentan gangguan elektromagnetik (maks ±100 m)
          </div>
        </div>
      </div>

      {/* Fiber Card */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.25, fiberSpring),
          transform: `translateY(${interpolate(fiberSpring, [0, 1], [35, 0])}px)`,
          padding: "28px 32px",
          borderRadius: 28,
          background: "rgba(16, 185, 129, 0.14)",
          border: "2.5px solid #34D399",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Sun size={40} color="#34D399" />
          <span style={{ fontSize: 38, fontWeight: 900, color: "#6EE7B7" }}>
            Kabel Fiber Optik
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 26, color: "#ECFDF5" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <ShieldCheck size={26} color="#34D399" /> Anti interferensi elektromagnetik
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Zap size={26} color="#FACC15" /> Jangkauan puluhan km &amp; super ngebut!
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: CTA PAK GURU GAYENG ---------------- */
export const FiberCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 60px 410px",
        gap: 28,
      }}
    >
      <StepBadge label="ILMU TJKT • FIBER OPTIK ⚡" color="#38BDF8" />

      <PakGuruMascot mode="hero" pose="cta" size={360} delayFrames={4} accentColor="#22C55E" />

      <div
        style={{
          transform: `scale(${ctaSpring})`,
          opacity: ctaSpring,
          width: "100%",
          padding: "32px 34px",
          borderRadius: 32,
          background:
            "linear-gradient(135deg, rgba(56,189,248,0.22), rgba(168,85,247,0.22))",
          border: "2px solid rgba(56, 189, 248, 0.7)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Sparkles size={34} color="#FACC15" />
          <span style={{ fontSize: 26, fontWeight: 800, color: "#FDE047" }}>
            FOLLOW TIKTOK
          </span>
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            letterSpacing: -1,
            color: "#FFFFFF",
          }}
        >
          PAK GURU GAYENG
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 27,
            fontWeight: 700,
            color: "#BAE6FD",
          }}
        >
          <CheckCircle2 size={28} color="#34D399" />
          Belajar Jaringan &amp; Teknologi Seru!
        </div>
      </div>
    </div>
  );
};
