import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Activity,
  Bookmark,
  Cable,
  CheckCircle2,
  Cpu,
  Monitor,
  Plug,
  Router,
  Scissors,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { PakGuruMascot } from "../../components/PakGuruMascot";
import { FONT_MONO, FONT_SANS } from "../../lib/fonts";
import { SfxCue } from "../../lib/sfx";

const EMERALD = "#34D399";
const MINT = "#6EE7B7";
const CYAN = "#38BDF8";
const SURFACE = "#111B18";
const TEXT_MAIN = "#F1F5F9";
const TEXT_MUTED = "#9CB3A8";

export const T568B_WIRES = [
  { pin: 1, name: "Putih Oranye", color: "#F97316", striped: true, startFrame: 168 },
  { pin: 2, name: "Oranye", color: "#F97316", striped: false, startFrame: 239 },
  { pin: 3, name: "Putih Hijau", color: "#22C55E", striped: true, startFrame: 301 },
  { pin: 4, name: "Biru", color: "#3B82F6", striped: false, startFrame: 372 },
  { pin: 5, name: "Putih Biru", color: "#3B82F6", striped: true, startFrame: 433 },
  { pin: 6, name: "Hijau", color: "#22C55E", striped: false, startFrame: 499 },
  { pin: 7, name: "Putih Cokelat", color: "#92400E", striped: true, startFrame: 562 },
  { pin: 8, name: "Cokelat", color: "#92400E", striped: false, startFrame: 631 },
];

const PillBadge: React.FC<{ label: string; color?: string }> = ({
  label,
  color = EMERALD,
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

/* Reusable Wire Swatch (accurate striped or solid look) */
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
export const StraightHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame: frame - 4, fps, config: { damping: 15 } });
  const plugSpring = spring({ frame: frame - 18, fps, config: { damping: 14 } });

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

      <PillBadge label="PRAKTIK TJKT • PAK GURU GAYENG" color={EMERALD} />

      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [32, 0])}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.1 }}>
          CARA MERAKIT KABEL
        </div>
        <div style={{ fontSize: 66, fontWeight: 900, color: MINT, lineHeight: 1.08 }}>
          LAN STRAIGHT
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, color: TEXT_MUTED, marginTop: 6 }}>
          Standar T568B • Wajib Hafal Anak TJKT!
        </div>
      </div>

      {/* Crisp 2D SVG Mini RJ-45 Preview */}
      <div
        style={{
          transform: `scale(${plugSpring})`,
          padding: "20px 32px",
          borderRadius: 26,
          background: SURFACE,
          border: `2px solid ${EMERALD}55`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        {T568B_WIRES.map((w) => (
          <div key={w.pin} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <WireSwatch color={w.color} striped={w.striped} width={44} height={64} />
            <span style={{ fontSize: 22, fontWeight: 900, fontFamily: FONT_MONO, color: TEXT_MUTED }}>
              {w.pin}
            </span>
          </div>
        ))}
      </div>

      <PakGuruMascot
        mode="hero"
        pose="curious"
        size={305}
        delayFrames={8}
        accentColor={EMERALD}
      />
    </div>
  );
};

/* ---------------- SCENE 2: FUNGSI & 4 ALAT WAJIB ---------------- */
export const AlatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tools = [
    { icon: Cable, title: "1. Kabel UTP", desc: "Cat5e / Cat6 (8 helai)", delay: 110, color: CYAN },
    { icon: Plug, title: "2. Konektor RJ-45", desc: "Siapkan min. 2 buah", delay: 150, color: "#F59E0B" },
    { icon: Wrench, title: "3. Tang Crimping", desc: "Untuk kupas & jepit", delay: 190, color: EMERALD },
    { icon: Activity, title: "4. LAN Tester", desc: "Cek lampu pin 1–8", delay: 230, color: "#A855F7" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 54px 410px",
        gap: 28,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={110} volume={0.22} />
      <SfxCue name="pop" from={150} volume={0.22} />
      <SfxCue name="pop" from={190} volume={0.22} />
      <SfxCue name="pop" from={230} volume={0.22} />

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={146}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="STEP 01 • FUNGSI & ALAT WAJIB" color={CYAN} />
      </div>

      {/* Function Bar: Different Devices */}
      <div
        style={{
          width: "100%",
          padding: "22px 26px",
          borderRadius: 24,
          background: "rgba(56, 189, 248, 0.12)",
          border: `2px solid ${CYAN}66`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 800 }}>
          <Monitor size={34} color={CYAN} /> PC / Laptop
        </div>
        <span style={{ fontSize: 26, fontWeight: 900, color: MINT, fontFamily: FONT_MONO }}>
          ◄─ STRAIGHT ─►
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 800 }}>
          <Router size={34} color={EMERALD} /> Switch / Router
        </div>
      </div>

      {/* 4 Tool Cards */}
      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
        }}
      >
        {tools.map((t) => {
          const s = spring({ frame: frame - t.delay, fps, config: { damping: 14 } });
          const Icon = t.icon;
          return (
            <div
              key={t.title}
              style={{
                opacity: Math.max(0.25, s),
                transform: `scale(${0.9 + s * 0.1})`,
                padding: "24px 22px",
                borderRadius: 24,
                background: SURFACE,
                border: `2px solid ${t.color}66`,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  background: `${t.color}22`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={36} color={t.color} />
              </div>
              <div style={{ fontSize: 30, fontWeight: 800, color: TEXT_MAIN }}>
                {t.title}
              </div>
              <div style={{ fontSize: 23, color: TEXT_MUTED }}>{t.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: URUTAN 8 WARNA T568B (EXACT VOICE SYNC!) ---------------- */
export const UrutanT568BScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Determine which wire is currently highlighted by voiceover
  let activePin = 0;
  for (const w of T568B_WIRES) {
    if (frame >= w.startFrame) activePin = w.pin;
  }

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
      {/* Exact Pop SFX for every wire 1..8 */}
      {T568B_WIRES.map((w) => (
        <SfxCue key={w.pin} name="pop" from={w.startFrame} volume={0.22} />
      ))}

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={138}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 148, right: 48, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start", display: "flex", flexDirection: "column", gap: 8 }}>
        <PillBadge label="STEP 02 • URUTAN T568B (PIN 1–8)" color={EMERALD} />
        <div style={{ fontSize: 28, fontWeight: 800, color: MINT }}>
          Ujung A = Ujung B (Kedua Ujung Sama Persis!)
        </div>
      </div>

      {/* 2D SVG Visual RJ-45 Housing + 8 Vertical Wires */}
      <div
        style={{
          width: "100%",
          padding: "18px 22px 14px",
          borderRadius: 26,
          background: SURFACE,
          border: `2px solid ${EMERALD}55`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <svg width="100%" viewBox="0 0 880 185">
          {/* Transparent RJ-45 Plastic Head Outline */}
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

          {/* 8 Gold Copper Pins & Animated Wires */}
          {T568B_WIRES.map((w, i) => {
            const x = 140 + i * 84;
            const revealed = frame >= w.startFrame;
            const isCurrent = w.pin === activePin;
            const slideY = revealed
              ? interpolate(
                  spring({ frame: frame - w.startFrame, fps, config: { damping: 14 } }),
                  [0, 1],
                  [55, 0]
                )
              : 60;

            return (
              <g key={w.pin}>
                {/* Gold Pin Contact at Top */}
                <rect
                  x={x - 14}
                  y="16"
                  width="28"
                  height="32"
                  rx="4"
                  fill={isCurrent ? "#FACC15" : "#D97706"}
                />
                {/* Pin Number */}
                <text
                  x={x}
                  y="40"
                  fill="#050814"
                  fontSize="22"
                  fontWeight="900"
                  textAnchor="middle"
                >
                  {w.pin}
                </text>

                {/* Wire Shaft */}
                <g transform={`translate(0, ${slideY})`} opacity={revealed ? 1 : 0.15}>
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
                  {/* Diagonal Color Stripes for Striped Wires */}
                  {w.striped &&
                    [66, 92, 118, 144].map((sy) => (
                      <rect
                        key={sy}
                        x={x - 13}
                        y={sy}
                        width="26"
                        height="13"
                        fill={w.color}
                      />
                    ))}
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 2-Column Numbered Color Legend (Screenshot-Ready!) */}
      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}
      >
        {T568B_WIRES.map((w) => {
          const revealed = frame >= w.startFrame;
          const isCurrent = w.pin === activePin;
          return (
            <div
              key={w.pin}
              style={{
                opacity: revealed ? 1 : 0.25,
                padding: "14px 18px",
                borderRadius: 18,
                background: isCurrent ? "rgba(52, 211, 153, 0.22)" : SURFACE,
                border: `2px solid ${isCurrent ? "#FACC15" : revealed ? `${EMERALD}55` : "rgba(255,255,255,0.1)"}`,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span
                style={{
                  fontSize: 26,
                  fontWeight: 900,
                  fontFamily: FONT_MONO,
                  color: isCurrent ? "#FACC15" : MINT,
                  minWidth: 26,
                }}
              >
                {w.pin}.
              </span>
              <WireSwatch color={w.color} striped={w.striped} width={32} height={32} />
              <span style={{ fontSize: 25, fontWeight: 800, color: TEXT_MAIN }}>
                {w.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: LANGKAH CRIMPING ---------------- */
export const CrimpingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps = [
    {
      icon: Scissors,
      title: "1. Kupas ±2 cm & Potong Rata",
      desc: "Luruskan 8 kabel T568B lalu potong ujungnya sejajar rata",
      delay: 14,
      color: CYAN,
    },
    {
      icon: Plug,
      title: "2. Masukkan ke RJ-45 Sampai Mentok",
      desc: "Posisi klip pengunci di BAWAH, pin tembaga menghadap ke kita",
      delay: 145,
      color: "#F59E0B",
    },
    {
      icon: Zap,
      title: "3. Jepit Tang Crimping → \"KLIK!\"",
      desc: "Tekan kuat sampai pin tembaga mengunci kabel dengan rapat",
      delay: 250,
      color: EMERALD,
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
        padding: "160px 54px 410px",
        gap: 28,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={14} volume={0.22} />
      <SfxCue name="pop" from={145} volume={0.22} />
      <SfxCue name="click" from={285} volume={0.35} />
      <SfxCue name="ding" from={300} volume={0.3} />

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={146}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="STEP 03 • CARA CRIMPING" color={EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", fontSize: 52, fontWeight: 800, color: TEXT_MAIN }}>
        3 Langkah Pasang RJ-45
      </div>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20 }}>
        {steps.map((st) => {
          const s = spring({ frame: frame - st.delay, fps, config: { damping: 14 } });
          const Icon = st.icon;
          return (
            <div
              key={st.title}
              style={{
                opacity: Math.max(0.22, s),
                transform: `translateX(${interpolate(s, [0, 1], [-50, 0])}px)`,
                padding: "26px 28px",
                borderRadius: 26,
                background: SURFACE,
                border: `2px solid ${st.color}77`,
                display: "flex",
                alignItems: "center",
                gap: 22,
              }}
            >
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 20,
                  background: `${st.color}22`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={40} color={st.color} />
              </div>
              <div>
                <div style={{ fontSize: 31, fontWeight: 800, color: TEXT_MAIN }}>
                  {st.title}
                </div>
                <div style={{ fontSize: 24, color: TEXT_MUTED, marginTop: 4 }}>
                  {st.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: ANIMATED 2D LAN TESTER (LED 1 -> 8) ---------------- */
export const LanTesterScene: React.FC = () => {
  const frame = useCurrentFrame();
  // Cycle LEDs 1..8 cleanly every 18 frames
  const activeLed = (Math.floor(Math.max(0, frame - 24) / 18) % 8) + 1;
  const passed = frame >= 168;

  const renderTesterBox = (label: string) => (
    <div
      style={{
        flex: 1,
        padding: "26px 24px",
        borderRadius: 28,
        background: SURFACE,
        border: `2.5px solid ${passed ? EMERALD : CYAN}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div style={{ fontSize: 26, fontWeight: 900, fontFamily: FONT_MONO, color: MINT }}>
        {label}
      </div>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
          const lit = frame >= 24 && (passed || n === activeLed);
          return (
            <div
              key={n}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 18px",
                borderRadius: 12,
                background: lit ? "rgba(52, 211, 153, 0.2)" : "rgba(255,255,255,0.04)",
              }}
            >
              <span style={{ fontSize: 24, fontWeight: 900, fontFamily: FONT_MONO, color: lit ? "#FFFFFF" : TEXT_MUTED }}>
                PIN {n}
              </span>
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  backgroundColor: lit ? "#34D399" : "#1E293B",
                  border: `2px solid ${lit ? "#A7F3D0" : "#475569"}`,
                  boxShadow: lit ? "0 0 16px #34D399" : "none",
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
        padding: "155px 54px 405px",
        gap: 24,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="click" from={24} volume={0.22} />
      <SfxCue name="click" from={60} volume={0.22} />
      <SfxCue name="click" from={96} volume={0.22} />
      <SfxCue name="ding" from={168} volume={0.38} />

      <PakGuruMascot
        mode="corner"
        pose={passed ? "cta" : "smile"}
        size={140}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 148, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="STEP 04 • UJI LAN TESTER" color={EMERALD} />
      </div>

      {/* Dual Master + Remote LAN Tester */}
      <div style={{ width: "100%", display: "flex", gap: 22 }}>
        {renderTesterBox("MASTER (UJUNG A)")}
        {renderTesterBox("REMOTE (UJUNG B)")}
      </div>

      {passed && (
        <div
          style={{
            padding: "16px 32px",
            borderRadius: 20,
            background: "rgba(16, 185, 129, 0.22)",
            border: `2px solid ${EMERALD}`,
            color: MINT,
            fontSize: 30,
            fontWeight: 900,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <CheckCircle2 size={34} color={EMERALD} />
          1–8 MENYALA SEREMPAK • SUKSES! ✓
        </div>
      )}
    </div>
  );
};

/* ---------------- SCENE 6: CHEAT SHEET + CTA ---------------- */
export const StraightCtaScene: React.FC = () => {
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

      <PillBadge label="CONTEKAN PRAKTIK LAB & UKK 📌" color={EMERALD} />

      {/* Mini T568B Quick Strip */}
      <div
        style={{
          width: "100%",
          padding: "20px 24px",
          borderRadius: 26,
          background: SURFACE,
          border: `1.5px solid ${EMERALD}55`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 800, color: MINT }}>
          STRAIGHT (T568B) • KEDUA UJUNG SAMA
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {T568B_WIRES.map((w) => (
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
        accentColor={EMERALD}
      />

      <div
        style={{
          transform: `scale(${ctaSpring})`,
          opacity: ctaSpring,
          width: "100%",
          padding: "24px 30px",
          borderRadius: 28,
          background:
            "linear-gradient(135deg, rgba(52,211,153,0.2), rgba(56,189,248,0.14))",
          border: `2px solid ${EMERALD}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: MINT }}>
          <Bookmark size={26} color={EMERALD} />
          SIMPAN VIDEO INI • NEXT KABEL CROSSOVER?
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, color: TEXT_MAIN }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: TEXT_MUTED }}>
          <Sparkles size={26} color={EMERALD} />
          Follow untuk Praktik &amp; Ilmu TJKT Lengkap!
        </div>
      </div>
    </div>
  );
};
