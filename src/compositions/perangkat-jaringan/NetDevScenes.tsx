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
  Compass,
  Globe,
  HelpCircle,
  Laptop,
  Megaphone,
  Monitor,
  Network,
  PackageCheck,
  Radio,
  Router as RouterIcon,
  Smartphone,
  Sparkles,
  Tablet,
  Timer,
  Wifi,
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
        fontSize: 25,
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
export const NetHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  const devices = [
    { label: "HUB", color: "#F43F5E", delay: 26 },
    { label: "SWITCH", color: "#34D399", delay: 38 },
    { label: "ROUTER", color: "#F59E0B", delay: 50 },
    { label: "ACCESS POINT", color: "#38BDF8", delay: 62 },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "155px 56px 400px",
        gap: 26,
      }}
    >
      <StepBadge label="PAK GURU GAYENG • TJKT" color="#38BDF8" />

      <div
        style={{
          transform: `translateY(${interpolate(titleSpring, [0, 1], [40, 0])}px)`,
          opacity: titleSpring,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.1 }}>
          BENTUK MIRIP,
        </div>
        <div
          style={{
            fontSize: 70,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: -1.5,
            background: "linear-gradient(90deg, #F43F5E, #F59E0B, #34D399, #38BDF8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          FUNGSI BEDA JAUH!
        </div>
      </div>

      {/* 4 Animated Device Chips */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          width: "100%",
        }}
      >
        {devices.map((d) => {
          const s = spring({
            frame: frame - d.delay,
            fps,
            config: { damping: 12, stiffness: 170 },
          });
          return (
            <div
              key={d.label}
              style={{
                transform: `scale(${s})`,
                opacity: s,
                padding: "18px 20px",
                borderRadius: 20,
                background: `${d.color}1C`,
                border: `2px solid ${d.color}`,
                textAlign: "center",
                fontSize: 30,
                fontWeight: 900,
                color: "#F8FAFC",
              }}
            >
              {d.label}
            </div>
          );
        })}
      </div>

      <PakGuruMascot
        mode="hero"
        pose="curious"
        size={310}
        delayFrames={10}
        accentColor="#38BDF8"
      />
    </div>
  );
};

/* ---------------- SCENE 2: HUB vs SWITCH LIVE SIMULATION ---------------- */
export const HubSwitchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hubSpring = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  const switchSpring = spring({
    frame: frame - 195,
    fps,
    config: { damping: 14 },
  });

  // Looping packet motion 0..1
  const hubT = (frame % 60) / 60;
  const swT = ((frame + 15) % 60) / 60;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 52px 410px",
        gap: 28,
        position: "relative",
      }}
    >
      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={146}
        accentColor="#34D399"
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <StepBadge label="01 & 02 • HUB vs SWITCH" color="#F43F5E" />
      </div>

      {/* HUB CARD */}
      <div
        style={{
          width: "100%",
          opacity: hubSpring,
          transform: `translateY(${interpolate(hubSpring, [0, 1], [30, 0])}px)`,
          padding: "24px 28px",
          borderRadius: 28,
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid #F43F5E",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Megaphone size={38} color="#FB7185" />
            <span style={{ fontSize: 36, fontWeight: 900, color: "#FDA4AF" }}>
              HUB = &quot;Si Toa&quot;
            </span>
          </div>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#FB7185" }}>
            KIRIM KE SEMUA ⚠️
          </span>
        </div>

        {/* SVG Broadcast Simulation */}
        <svg width="100%" viewBox="0 0 840 160">
          {/* Hub box */}
          <rect x="20" y="50" width="140" height="60" rx="16" fill="#881337" stroke="#F43F5E" strokeWidth="3" />
          <text x="90" y="88" fill="#FFF" fontSize="26" fontWeight="900" textAnchor="middle">HUB</text>

          {/* 3 Lines to PC1, PC2, PC3 */}
          {[28, 80, 132].map((y, idx) => (
            <g key={y}>
              <line x1="160" y1="80" x2="670" y2={y} stroke="#F43F5E" strokeWidth="4" opacity="0.45" />
              <circle
                cx={160 + (670 - 160) * hubT}
                cy={80 + (y - 80) * hubT}
                r="11"
                fill="#FB7185"
              />
              <rect x="680" y={y - 20} width="140" height="40" rx="10" fill="#1E293B" stroke="#F43F5E" strokeWidth="2" />
              <text x="750" y={y + 8} fill="#FDA4AF" fontSize="22" fontWeight="800" textAnchor="middle">
                PC {idx + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* SWITCH CARD */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.28, switchSpring),
          transform: `translateY(${interpolate(switchSpring, [0, 1], [30, 0])}px)`,
          padding: "24px 28px",
          borderRadius: 28,
          background: "rgba(16, 185, 129, 0.12)",
          border: "2.5px solid #34D399",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <PackageCheck size={38} color="#34D399" />
            <span style={{ fontSize: 36, fontWeight: 900, color: "#6EE7B7" }}>
              SWITCH = &quot;Kurir Pintar&quot;
            </span>
          </div>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#34D399" }}>
            TEPAT SASARAN ⚡
          </span>
        </div>

        {/* SVG Direct Unicast Simulation */}
        <svg width="100%" viewBox="0 0 840 160">
          <rect x="20" y="50" width="140" height="60" rx="16" fill="#064E3B" stroke="#34D399" strokeWidth="3" />
          <text x="90" y="88" fill="#FFF" fontSize="24" fontWeight="900" textAnchor="middle">SWITCH</text>

          {[28, 80, 132].map((y, idx) => {
            const isTarget = idx === 1;
            return (
              <g key={y}>
                <line
                  x1="160"
                  y1="80"
                  x2="670"
                  y2={y}
                  stroke={isTarget ? "#34D399" : "#475569"}
                  strokeWidth={isTarget ? "6" : "3"}
                  opacity={isTarget ? "0.95" : "0.35"}
                />
                {isTarget && (
                  <circle
                    cx={160 + (670 - 160) * swT}
                    cy={80}
                    r="13"
                    fill="#6EE7B7"
                  />
                )}
                <rect
                  x="680"
                  y={y - 20}
                  width="140"
                  height="40"
                  rx="10"
                  fill={isTarget ? "#065F46" : "#1E293B"}
                  stroke={isTarget ? "#34D399" : "#475569"}
                  strokeWidth={isTarget ? "3" : "2"}
                />
                <text
                  x="750"
                  y={y + 8}
                  fill={isTarget ? "#ECFDF5" : "#64748B"}
                  fontSize="22"
                  fontWeight="800"
                  textAnchor="middle"
                >
                  {isTarget ? "PC 2 ✓" : `PC ${idx + 1}`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: ROUTER (GPS / PENGATUR JALAN) ---------------- */
export const RouterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const t = (frame % 70) / 70;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 54px 410px",
        gap: 32,
        position: "relative",
      }}
    >
      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={148}
        accentColor="#F59E0B"
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <StepBadge label="03 • ROUTER" color="#F59E0B" />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.08 }}>
          ROUTER = &quot;Si GPS&quot;
        </div>
        <div style={{ fontSize: 30, color: "#CBD5E1", marginTop: 8 }}>
          Penghubung LAN ke Internet &amp; pencari jalan tercepat
        </div>
      </div>

      {/* Routing Diagram Card */}
      <div
        style={{
          width: "100%",
          transform: `scale(${cardSpring})`,
          padding: "34px 28px",
          borderRadius: 32,
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid #F59E0B",
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* LAN */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 120, height: 120, borderRadius: 28, background: "rgba(56,189,248,0.16)", border: "2.5px solid #38BDF8", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Monitor size={54} color="#38BDF8" />
            </div>
            <span style={{ fontSize: 26, fontWeight: 800 }}>Jaringan Lokal</span>
          </div>

          {/* Router Center */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 146, height: 146, borderRadius: 34, background: "rgba(245,158,11,0.2)", border: "3px solid #F59E0B", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <RouterIcon size={68} color="#FBBF24" />
            </div>
            <span style={{ fontSize: 28, fontWeight: 900, color: "#FCD34D" }}>ROUTER</span>
          </div>

          {/* Internet */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 120, height: 120, borderRadius: 28, background: "rgba(52,211,153,0.16)", border: "2.5px solid #34D399", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Globe size={54} color="#34D399" />
            </div>
            <span style={{ fontSize: 26, fontWeight: 800 }}>INTERNET</span>
          </div>
        </div>

        {/* Fast Route vs Slow Route SVG */}
        <svg width="100%" viewBox="0 0 840 120">
          {/* Slow congested path */}
          <path d="M 60 60 Q 420 125 780 60" fill="none" stroke="#F43F5E" strokeWidth="4" strokeDasharray="12 10" opacity="0.45" />
          <text x="420" y="112" fill="#FB7185" fontSize="22" fontWeight="800" textAnchor="middle">
            Jalur Macet (Dilewati)
          </text>

          {/* Fast optimal path */}
          <path d="M 60 60 Q 420 -5 780 60" fill="none" stroke="#34D399" strokeWidth="7" />
          <text x="420" y="22" fill="#6EE7B7" fontSize="24" fontWeight="900" textAnchor="middle">
            Jalur Tercepat Dipilih Router ⚡
          </text>

          {/* Moving glowing packet along top curve */}
          <circle
            cx={60 + 720 * t}
            cy={60 - Math.sin(t * Math.PI) * 32}
            r="14"
            fill="#FACC15"
          />
        </svg>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            padding: "16px 24px",
            borderRadius: 18,
            background: "rgba(245, 158, 11, 0.14)",
            fontSize: 28,
            fontWeight: 800,
            color: "#FDE68A",
          }}
        >
          <Compass size={34} color="#FBBF24" />
          Mengatur Alamat IP &amp; Jalur ke Internet
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: ACCESS POINT (PEMANCAR WI-FI) ---------------- */
export const ApScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const apSpring = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const pulse = (frame % 40) / 40;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 54px 410px",
        gap: 32,
        position: "relative",
      }}
    >
      <PakGuruMascot
        mode="corner"
        pose="smile"
        size={148}
        accentColor="#38BDF8"
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <StepBadge label="04 • ACCESS POINT" color="#38BDF8" />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.08 }}>
          ACCESS POINT = Pemancar Wi-Fi
        </div>
        <div style={{ fontSize: 30, color: "#CBD5E1", marginTop: 8 }}>
          Ubah kabel LAN jadi sinyal Wi-Fi tanpa kabel!
        </div>
      </div>

      <div
        style={{
          width: "100%",
          transform: `scale(${apSpring})`,
          padding: "34px 30px",
          borderRadius: 32,
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid #38BDF8",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        {/* Top Row: Kabel LAN -> Access Point */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              padding: "18px 26px",
              borderRadius: 20,
              background: "rgba(245, 158, 11, 0.16)",
              border: "2px solid #F59E0B",
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 28,
              fontWeight: 800,
              color: "#FCD34D",
            }}
          >
            <Cable size={34} color="#FBBF24" />
            Kabel LAN
          </div>

          <span style={{ fontSize: 40, color: "#38BDF8", fontWeight: 900 }}>→</span>

          <div
            style={{
              padding: "20px 28px",
              borderRadius: 22,
              background: "rgba(56, 189, 248, 0.2)",
              border: "2.5px solid #38BDF8",
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 30,
              fontWeight: 900,
              color: "#E0F2FE",
            }}
          >
            <Radio size={38} color="#38BDF8" />
            Access Point
          </div>
        </div>

        {/* Pulsing Wireless Signal */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#38BDF8",
            fontSize: 28,
            fontWeight: 900,
            opacity: 0.45 + Math.sin(pulse * Math.PI) * 0.55,
          }}
        >
          <Wifi size={48} color="#38BDF8" />
          SINYAL WI-FI TANPA KABEL
          <Wifi size={48} color="#38BDF8" />
        </div>

        {/* Connected Wireless Devices */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-around",
            gap: 18,
          }}
        >
          {[
            { icon: Smartphone, label: "HP" },
            { icon: Tablet, label: "Tablet" },
            { icon: Laptop, label: "Laptop" },
          ].map((dev) => {
            const Icon = dev.icon;
            return (
              <div
                key={dev.label}
                style={{
                  flex: 1,
                  padding: "22px 16px",
                  borderRadius: 22,
                  background: "rgba(56, 189, 248, 0.1)",
                  border: "1.5px solid rgba(56, 189, 248, 0.45)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <Icon size={46} color="#7DD3FC" />
                <span style={{ fontSize: 26, fontWeight: 800 }}>{dev.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: INTERACTIVE 3-SECOND QUIZ ---------------- */
export const QuizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  // Exact sync with audio timestamps:
  // "Tiga" = 6310ms, "dua" = 7112ms, "satu" = 7879ms, "Jawabannya C" = 9270ms
  const isRevealed = currentMs >= 9200;
  const countdownText =
    currentMs < 6250
      ? "SIAP?"
      : currentMs < 7080
        ? "3"
        : currentMs < 7850
          ? "2"
          : currentMs < 9200
            ? "1"
            : "BENAR! ✓";

  const options = [
    { key: "A", label: "Hub", correct: false },
    { key: "B", label: "Switch", correct: false },
    { key: "C", label: "Access Point", correct: true },
  ];

  const revealPop = spring({
    frame: Math.max(0, frame - 276),
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "155px 54px 410px",
        gap: 28,
        position: "relative",
      }}
    >
      <PakGuruMascot
        mode="corner"
        pose={isRevealed ? "cta" : "curious"}
        size={152}
        accentColor={isRevealed ? "#34D399" : "#FACC15"}
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <StepBadge label="⚡ KUIS INTERAKTIF!" color="#FACC15" />
      </div>

      {/* Question Card */}
      <div
        style={{
          width: "100%",
          padding: "30px 32px",
          borderRadius: 30,
          background: "rgba(15, 23, 42, 0.94)",
          border: "2px solid #FACC15",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#FDE047", fontSize: 28, fontWeight: 900 }}>
          <HelpCircle size={36} color="#FACC15" />
          TEBAK CEPAT!
        </div>
        <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.2 }}>
          Alat mana yang bikin HP kamu bisa konek ke Wi-Fi tanpa kabel?
        </div>
      </div>

      {/* Countdown Pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "16px 40px",
          borderRadius: 999,
          background: isRevealed ? "#10B981" : "rgba(250, 204, 21, 0.18)",
          border: `2.5px solid ${isRevealed ? "#34D399" : "#FACC15"}`,
          color: isRevealed ? "#04101A" : "#FEF08A",
          fontSize: 42,
          fontWeight: 900,
        }}
      >
        <Timer size={40} />
        {countdownText}
      </div>

      {/* 3 Options */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
        {options.map((opt, idx) => {
          const s = spring({
            frame: frame - (35 + idx * 14),
            fps,
            config: { damping: 13, stiffness: 160 },
          });
          const highlight = isRevealed && opt.correct;
          const dim = isRevealed && !opt.correct;

          return (
            <div
              key={opt.key}
              style={{
                opacity: dim ? 0.35 : s,
                transform: `scale(${highlight ? 1 + revealPop * 0.04 : 1})`,
                padding: "22px 30px",
                borderRadius: 24,
                background: highlight
                  ? "rgba(16, 185, 129, 0.25)"
                  : "rgba(15, 23, 42, 0.9)",
                border: `2.5px solid ${highlight ? "#34D399" : "rgba(255,255,255,0.16)"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <span
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    background: highlight ? "#34D399" : "rgba(255,255,255,0.1)",
                    color: highlight ? "#04101A" : "#F8FAFC",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 30,
                    fontWeight: 900,
                  }}
                >
                  {opt.key}
                </span>
                <span style={{ fontSize: 36, fontWeight: 900 }}>
                  {opt.label}
                </span>
              </div>
              {highlight && <CheckCircle2 size={44} color="#34D399" />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 6: CHEAT SHEET + CTA PAK GURU GAYENG ---------------- */
export const NetCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: frame - 24,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const summary = [
    { name: "HUB", tag: "Si Toa", color: "#F43F5E" },
    { name: "SWITCH", tag: "Kurir Pintar", color: "#34D399" },
    { name: "ROUTER", tag: "Si GPS", color: "#F59E0B" },
    { name: "ACCESS POINT", tag: "Pemancar Wi-Fi", color: "#38BDF8" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "150px 56px 400px",
        gap: 24,
      }}
    >
      <StepBadge label="RANGKUMAN CEPAT (SIMPAN!)" color="#34D399" />

      {/* 2x2 Cheat Sheet */}
      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
        }}
      >
        {summary.map((item) => (
          <div
            key={item.name}
            style={{
              padding: "18px 20px",
              borderRadius: 22,
              background: "rgba(15, 23, 42, 0.92)",
              border: `2px solid ${item.color}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span style={{ fontSize: 24, fontWeight: 900, color: item.color }}>
              {item.name}
            </span>
            <span style={{ fontSize: 26, fontWeight: 800, color: "#F8FAFC" }}>
              = {item.tag}
            </span>
          </div>
        ))}
      </div>

      <PakGuruMascot
        mode="hero"
        pose="cta"
        size={300}
        delayFrames={4}
        accentColor="#34D399"
      />

      <div
        style={{
          transform: `scale(${ctaSpring})`,
          opacity: ctaSpring,
          width: "100%",
          padding: "26px 32px",
          borderRadius: 30,
          background:
            "linear-gradient(135deg, rgba(56,189,248,0.22), rgba(16,185,129,0.22))",
          border: "2px solid rgba(52, 211, 153, 0.75)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Sparkles size={30} color="#FACC15" />
          <span style={{ fontSize: 24, fontWeight: 800, color: "#FDE047" }}>
            BENAR NGGAK TEBAKANMU? KOMEN YA!
          </span>
        </div>
        <div style={{ fontSize: 50, fontWeight: 900, color: "#FFFFFF" }}>
          PAK GURU GAYENG
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 25,
            fontWeight: 700,
            color: "#BAE6FD",
          }}
        >
          <Network size={26} color="#34D399" />
          Follow untuk Ilmu TJKT &amp; Teknologi Seru!
        </div>
      </div>
    </div>
  );
};
