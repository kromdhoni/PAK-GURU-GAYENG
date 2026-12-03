import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArrowLeftRight,
  Bookmark,
  CheckCircle2,
  Monitor,
  Network,
  Router,
  Sparkles,
} from "lucide-react";
import { PakGuruMascot } from "../../components/PakGuruMascot";
import { FONT_MONO, FONT_SANS } from "../../lib/fonts";
import { SfxCue } from "../../lib/sfx";

const CYAN = "#38BDF8";
const EMERALD = "#34D399";
const MINT = "#6EE7B7";
const AMBER = "#FBBF24";
const SURFACE = "#111A20";
const TEXT_MAIN = "#F1F5F9";
const TEXT_MUTED = "#94A3B8";

export const T568A_WIRES = [
  { pin: 1, name: "Putih Hijau", color: "#22C55E", striped: true, swapped: true },
  { pin: 2, name: "Hijau", color: "#22C55E", striped: false, swapped: true },
  { pin: 3, name: "Putih Oranye", color: "#F97316", striped: true, swapped: true },
  { pin: 4, name: "Biru", color: "#3B82F6", striped: false, swapped: false },
  { pin: 5, name: "Putih Biru", color: "#3B82F6", striped: true, swapped: false },
  { pin: 6, name: "Oranye", color: "#F97316", striped: false, swapped: true },
  { pin: 7, name: "Putih Cokelat", color: "#92400E", striped: true, swapped: false },
  { pin: 8, name: "Cokelat", color: "#92400E", striped: false, swapped: false },
];

// Authentic Crossover pin mapping: Master pin (index+1) -> Remote pin
const CROSSOVER_REMOTE_MAP = [3, 6, 1, 4, 5, 2, 7, 8];

const PillBadge: React.FC<{ label: string; color?: string }> = ({
  label,
  color = CYAN,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });

  return (
    <div
      style={{
        transform: `scale(${s})`,
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 26px",
        borderRadius: 999,
        background: `${color}1A`,
        border: `1.5px solid ${color}77`,
        color,
        fontSize: 24,
        fontWeight: 800,
        letterSpacing: 1.5,
        textTransform: "uppercase",
        fontFamily: FONT_SANS,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: color,
        }}
      />
      {label}
    </div>
  );
};

const WireSwatch: React.FC<{
  color: string;
  striped: boolean;
  width?: number;
  height?: number;
}> = ({ color, striped, width = 34, height = 34 }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 10,
      border: "2px solid rgba(255,255,255,0.35)",
      background: striped
        ? `repeating-linear-gradient(135deg, #F8FAFC 0px, #F8FAFC 6px, ${color} 6px, ${color} 12px)`
        : color,
      flexShrink: 0,
    }}
  />
);

/* ---------------- SCENE 1: HOOK ---------------- */
export const CrossoverHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleSpring = spring({ frame: frame - 4, fps, config: { damping: 15 } });
  const badgeSpring = spring({ frame: frame - 18, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 56px 400px",
        gap: 26,
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={18} volume={0.26} />

      <PillBadge label="PRAKTIK TJKT PART 2 • PAK GURU GAYENG" color={CYAN} />

      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [32, 0])}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 54, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.1 }}>
          CARA MERAKIT KABEL
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, color: CYAN, lineHeight: 1.08 }}>
          LAN CROSSOVER
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, color: TEXT_MUTED, marginTop: 6 }}>
          Trik Hafal Cepat T568B ↔ T568A!
        </div>
      </div>

      {/* Visual Swap Highlight Pill */}
      <div
        style={{
          transform: `scale(${badgeSpring})`,
          padding: "20px 34px",
          borderRadius: 24,
          background: SURFACE,
          border: `2px solid ${CYAN}66`,
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontSize: 32,
          fontWeight: 900,
          fontFamily: FONT_MONO,
        }}
      >
        <span style={{ color: "#F97316" }}>ORANYE</span>
        <ArrowLeftRight size={38} color={AMBER} />
        <span style={{ color: "#22C55E" }}>HIJAU</span>
      </div>

      <PakGuruMascot
        mode="hero"
        pose="curious"
        size={305}
        delayFrames={8}
        accentColor={CYAN}
      />
    </div>
  );
};

/* ---------------- SCENE 2: FUNGSI & PERSILANGAN T568B <-> T568A ---------------- */
export const CrossoverFungsiScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pairs = [
    { icon: Monitor, label: "PC ↔ PC", delay: 20 },
    { icon: Network, label: "Switch ↔ Switch", delay: 55 },
    { icon: Router, label: "Router ↔ Router", delay: 90 },
  ];

  const crossReveal = spring({ frame: frame - 165, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 54px 410px",
        gap: 26,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={20} volume={0.22} />
      <SfxCue name="pop" from={55} volume={0.22} />
      <SfxCue name="pop" from={90} volume={0.22} />
      <SfxCue name="ding" from={170} volume={0.3} />

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={146}
        accentColor={CYAN}
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="STEP 01 • FUNGSI CROSSOVER" color={CYAN} />
      </div>

      <div style={{ alignSelf: "flex-start", fontSize: 44, fontWeight: 800, color: TEXT_MAIN, maxWidth: 740 }}>
        Menghubungkan Perangkat SEJENIS
      </div>

      {/* 3 Same-Device Cards */}
      <div style={{ width: "100%", display: "flex", gap: 14 }}>
        {pairs.map((p) => {
          const s = spring({ frame: frame - p.delay, fps, config: { damping: 14 } });
          const Icon = p.icon;
          return (
            <div
              key={p.label}
              style={{
                flex: 1,
                opacity: Math.max(0.25, s),
                padding: "22px 14px",
                borderRadius: 22,
                background: SURFACE,
                border: `2px solid ${CYAN}66`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Icon size={40} color={CYAN} />
              <span style={{ fontSize: 23, fontWeight: 800, textAlign: "center" }}>
                {p.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* 2D SVG Crossing Diagram (Ujung A: T568B <-> Ujung B: T568A) */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.25, crossReveal),
          transform: `scale(${0.92 + crossReveal * 0.08})`,
          padding: "24px 26px",
          borderRadius: 28,
          background: SURFACE,
          border: `2px solid ${AMBER}77`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, fontWeight: 900, fontFamily: FONT_MONO }}>
          <span style={{ color: "#F97316" }}>UJUNG A (T568B)</span>
          <span style={{ color: "#22C55E" }}>UJUNG B (T568A)</span>
        </div>

        <svg width="100%" viewBox="0 0 820 170">
          {/* Crossing lines: 1<->3, 2<->6 */}
          <line x1="170" y1="30" x2="650" y2="110" stroke="#F97316" strokeWidth="7" strokeLinecap="round" />
          <line x1="170" y1="110" x2="650" y2="30" stroke="#22C55E" strokeWidth="7" strokeLinecap="round" />
          <line x1="170" y1="70" x2="650" y2="150" stroke="#FBBF24" strokeWidth="6" strokeDasharray="12 8" strokeLinecap="round" />
          <line x1="170" y1="150" x2="650" y2="70" stroke="#34D399" strokeWidth="6" strokeDasharray="12 8" strokeLinecap="round" />

          {/* Left Pin Labels */}
          {[
            { y: 30, txt: "Pin 1 (P.Oranye)" },
            { y: 70, txt: "Pin 2 (Oranye)" },
            { y: 110, txt: "Pin 3 (P.Hijau)" },
            { y: 150, txt: "Pin 6 (Hijau)" },
          ].map((l) => (
            <text key={l.txt} x="10" y={l.y + 8} fill="#F1F5F9" fontSize="22" fontWeight="800">
              {l.txt}
            </text>
          ))}

          {/* Right Pin Labels */}
          {[
            { y: 30, txt: "Pin 1 (P.Hijau)" },
            { y: 70, txt: "Pin 2 (Hijau)" },
            { y: 110, txt: "Pin 3 (P.Oranye)" },
            { y: 150, txt: "Pin 6 (Oranye)" },
          ].map((r) => (
            <text key={r.txt} x="665" y={r.y + 8} fill="#F1F5F9" fontSize="22" fontWeight="800">
              {r.txt}
            </text>
          ))}
        </svg>

        <div style={{ textAlign: "center", fontSize: 24, fontWeight: 800, color: "#FDE68A" }}>
          Cuma tukar Pin 1↔3 dan Pin 2↔6 (Pin 4, 5, 7, 8 TETAP!)
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: URUTAN 8 WARNA T568A ---------------- */
export const UrutanT568AScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Reveal 8 wires smoothly between frame 140 and 380 (30 frames each)
  const wireStarts = [150, 180, 210, 240, 270, 300, 330, 360];
  let activePin = 0;
  wireStarts.forEach((sf, i) => {
    if (frame >= sf) activePin = i + 1;
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "155px 50px 405px",
        gap: 22,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      {wireStarts.map((sf, i) => (
        <SfxCue key={i} name="pop" from={sf} volume={0.2} />
      ))}

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={138}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 148, right: 48, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start", display: "flex", flexDirection: "column", gap: 6 }}>
        <PillBadge label="STEP 02 • URUTAN UJUNG B (T568A)" color={EMERALD} />
        <div style={{ fontSize: 26, fontWeight: 800, color: AMBER }}>
          Pin bertanda ★ = yang ditukar dari T568B!
        </div>
      </div>

      {/* 2D SVG RJ-45 + 8 Wires (T568A) */}
      <div
        style={{
          width: "100%",
          padding: "16px 22px 12px",
          borderRadius: 26,
          background: SURFACE,
          border: `2px solid ${EMERALD}55`,
        }}
      >
        <svg width="100%" viewBox="0 0 880 185">
          <rect
            x="90"
            y="8"
            width="700"
            height="108"
            rx="16"
            fill="rgba(226, 232, 240, 0.1)"
            stroke="rgba(226, 232, 240, 0.45)"
            strokeWidth="3"
          />
          {T568A_WIRES.map((w, i) => {
            const x = 140 + i * 84;
            const sf = wireStarts[i];
            const revealed = frame >= sf;
            const isCurrent = w.pin === activePin;
            const slideY = revealed
              ? interpolate(
                  spring({ frame: frame - sf, fps, config: { damping: 14 } }),
                  [0, 1],
                  [55, 0]
                )
              : 60;

            return (
              <g key={w.pin}>
                <rect
                  x={x - 14}
                  y="16"
                  width="28"
                  height="32"
                  rx="4"
                  fill={isCurrent ? "#FACC15" : w.swapped ? "#34D399" : "#D97706"}
                />
                <text x={x} y="40" fill="#050814" fontSize="22" fontWeight="900" textAnchor="middle">
                  {w.pin}
                </text>
                <g transform={`translate(0, ${slideY})`} opacity={revealed ? 1 : 0.16}>
                  <rect
                    x={x - 15}
                    y="54"
                    width="30"
                    height="122"
                    rx="8"
                    fill={w.striped ? "#F8FAFC" : w.color}
                    stroke={isCurrent ? "#FACC15" : "rgba(255,255,255,0.35)"}
                    strokeWidth={isCurrent ? "4" : "2"}
                  />
                  {w.striped &&
                    [66, 92, 118, 144].map((sy) => (
                      <rect key={sy} x={x - 13} y={sy} width="26" height="13" fill={w.color} />
                    ))}
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 2-Column Legend (Screenshot-Ready!) */}
      <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {T568A_WIRES.map((w, i) => {
          const revealed = frame >= wireStarts[i];
          const isCurrent = w.pin === activePin;
          return (
            <div
              key={w.pin}
              style={{
                opacity: revealed ? 1 : 0.28,
                padding: "14px 16px",
                borderRadius: 18,
                background: isCurrent ? "rgba(56, 189, 248, 0.22)" : SURFACE,
                border: `2px solid ${isCurrent ? AMBER : w.swapped ? `${EMERALD}88` : "rgba(255,255,255,0.12)"}`,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span style={{ fontSize: 25, fontWeight: 900, fontFamily: FONT_MONO, color: isCurrent ? AMBER : MINT, minWidth: 26 }}>
                {w.pin}.
              </span>
              <WireSwatch color={w.color} striped={w.striped} width={30} height={30} />
              <span style={{ fontSize: 24, fontWeight: 800, color: TEXT_MAIN }}>
                {w.name} {w.swapped ? "★" : ""}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: AUTHENTIC CROSSOVER LAN TESTER ---------------- */
export const CrossoverTesterScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Step through 1..8 every 36 frames starting at frame 95
  const stepIdx = Math.min(7, Math.floor(Math.max(0, frame - 95) / 36));
  const activeMaster = frame >= 95 ? stepIdx + 1 : 0;
  const activeRemote = frame >= 95 ? CROSSOVER_REMOTE_MAP[stepIdx] : 0;
  const passed = frame >= 385;

  const renderBox = (title: string, activePin: number, accent: string) => (
    <div
      style={{
        flex: 1,
        padding: "22px 20px",
        borderRadius: 26,
        background: SURFACE,
        border: `2.5px solid ${passed ? EMERALD : accent}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 900, fontFamily: FONT_MONO, color: accent }}>
        {title}
      </div>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
          const lit = passed || n === activePin;
          return (
            <div
              key={n}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "7px 16px",
                borderRadius: 11,
                background: lit ? `${accent}26` : "rgba(255,255,255,0.04)",
              }}
            >
              <span style={{ fontSize: 23, fontWeight: 900, fontFamily: FONT_MONO, color: lit ? "#FFFFFF" : TEXT_MUTED }}>
                PIN {n}
              </span>
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  backgroundColor: lit ? accent : "#1E293B",
                  border: `2px solid ${lit ? "#FFFFFF" : "#475569"}`,
                  boxShadow: lit ? `0 0 14px ${accent}` : "none",
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "152px 50px 400px",
        gap: 20,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="click" from={95} volume={0.22} />
      <SfxCue name="click" from={131} volume={0.22} />
      <SfxCue name="click" from={167} volume={0.22} />
      <SfxCue name="ding" from={385} volume={0.38} />

      <PakGuruMascot
        mode="corner"
        pose={passed ? "cta" : "smile"}
        size={138}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 146, right: 48, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="STEP 03 • TES LAN TESTER CROSSOVER" color={AMBER} />
      </div>

      {/* Live Master <-> Remote Pairing Indicator */}
      <div
        style={{
          width: "100%",
          padding: "12px 24px",
          borderRadius: 18,
          background: "rgba(251, 191, 36, 0.14)",
          border: `1.5px solid ${AMBER}88`,
          textAlign: "center",
          fontSize: 26,
          fontWeight: 900,
          fontFamily: FONT_MONO,
          color: "#FEF08A",
        }}
      >
        {passed
          ? "REMOTE: 3 - 6 - 1 - 4 - 5 - 2 - 7 - 8 ✓"
          : activeMaster > 0
            ? `MASTER PIN ${activeMaster}  ━━▶  REMOTE PIN ${activeRemote}`
            : "SIAP UJI KABEL CROSSOVER..."}
      </div>

      <div style={{ width: "100%", display: "flex", gap: 20 }}>
        {renderBox("MASTER (T568B)", activeMaster, CYAN)}
        {renderBox("REMOTE (T568A)", activeRemote, EMERALD)}
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: CHEAT SHEET + CTA ---------------- */
export const CrossoverCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctaSpring = spring({ frame: frame - 16, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "150px 54px 400px",
        gap: 22,
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={10} volume={0.24} />

      <PillBadge label="CONTEKAN CROSSOVER (SIMPAN!) 📌" color={CYAN} />

      <div
        style={{
          width: "100%",
          padding: "20px 24px",
          borderRadius: 26,
          background: SURFACE,
          border: `1.5px solid ${CYAN}66`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 800, color: "#7DD3FC", fontFamily: FONT_MONO }}>
          CROSSOVER: T568B ↔ T568A (1↔3, 2↔6)
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {T568A_WIRES.map((w) => (
            <div key={w.pin} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <WireSwatch color={w.color} striped={w.striped} width={44} height={44} />
              <span style={{ fontSize: 20, fontWeight: 900, fontFamily: FONT_MONO, color: TEXT_MAIN }}>
                {w.pin}
              </span>
            </div>
          ))}
        </div>
      </div>

      <PakGuruMascot
        mode="hero"
        pose="cta"
        size={295}
        delayFrames={4}
        accentColor={CYAN}
      />

      <div
        style={{
          transform: `scale(${ctaSpring})`,
          opacity: ctaSpring,
          width: "100%",
          padding: "24px 30px",
          borderRadius: 28,
          background:
            "linear-gradient(135deg, rgba(56,189,248,0.2), rgba(52,211,153,0.16))",
          border: `2px solid ${CYAN}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: "#7DD3FC" }}>
          <Bookmark size={26} color={CYAN} />
          SIMPAN BARENG VIDEO KABEL STRAIGHT!
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, color: TEXT_MAIN }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: TEXT_MUTED }}>
          <CheckCircle2 size={26} color={EMERALD} />
          Follow untuk Praktik &amp; Materi TJKT Lengkap!
        </div>
      </div>
    </div>
  );
};
