import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertOctagon,
  CheckCircle2,
  Globe,
  History,
  Link2,
  MessageCircle,
  Monitor,
  Orbit,
  Radio,
  Sparkles,
  Terminal,
  Wifi,
} from "lucide-react";
import { PakGuruMascot } from "../../components/PakGuruMascot";
import { FONT_MONO, FONT_SANS } from "../../lib/fonts";
import { SfxCue } from "../../lib/sfx";

const GOLD = "#FBBF24";
const EMERALD = "#34D399";
const CYAN = "#38BDF8";
const CORAL = "#FB7185";
const SURFACE = "#101A24";
const TEXT_MAIN = "#F1F5F9";
const TEXT_MUTED = "#94A3B8";

const YearBadge: React.FC<{ label: string; color?: string }> = ({
  label,
  color = GOLD,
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
        background: `${color}1C`,
        border: `1.5px solid ${color}77`,
        color,
        fontSize: 24,
        fontWeight: 800,
        letterSpacing: 1.6,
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

/* ---------------- SCENE 1: HOOK ---------------- */
export const HistoryHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 15, stiffness: 135 },
  });
  const cardSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 15, stiffness: 135 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 58px 405px",
        gap: 26,
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={20} volume={0.26} />

      <YearBadge label="KISAH TECH #01 • PAK GURU GAYENG" color={GOLD} />

      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [34, 0])}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, color: TEXT_MAIN }}>
          SEJARAH ASLI
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.1,
            background: "linear-gradient(90deg, #FBBF24, #38BDF8, #34D399)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          INTERNET &amp; WI-FI
        </div>
      </div>

      {/* Teaser Pill */}
      <div
        style={{
          transform: `scale(${cardSpring})`,
          width: "100%",
          padding: "24px 30px",
          borderRadius: 28,
          background: SURFACE,
          border: `1.5px solid ${GOLD}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Orbit size={42} color={GOLD} />
          <span style={{ fontSize: 28, fontWeight: 800, color: "#FDE68A" }}>
            Lubang Hitam → Wi-Fi?!
          </span>
        </div>
        <Wifi size={40} color={CYAN} />
      </div>

      <PakGuruMascot
        mode="hero"
        pose="curious"
        size={315}
        delayFrames={8}
        accentColor={GOLD}
      />
    </div>
  );
};

/* ---------------- SCENE 2: 1969 ARPANET ("LO" CRASH) ---------------- */
export const ArpanetScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const termSpring = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const typed =
    frame < 120 ? "" : frame < 150 ? "L" : frame < 195 ? "LO" : "LO";
  const isCrashed = frame >= 188;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "165px 56px 410px",
        gap: 30,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="click" from={120} volume={0.28} />
      <SfxCue name="click" from={150} volume={0.28} />
      <SfxCue name="pop" from={188} volume={0.3} />

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={148}
        accentColor={GOLD}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <YearBadge label="1969 • ARPANET (AMERIKA)" color={GOLD} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.1 }}>
          Pesan Internet Pertama di Dunia
        </div>
      </div>

      {/* UCLA -> Stanford Route */}
      <div
        style={{
          width: "100%",
          padding: "22px 28px",
          borderRadius: 24,
          background: SURFACE,
          border: `1.5px solid ${GOLD}44`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 28,
          fontWeight: 800,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: CYAN }}>
          <Monitor size={34} color={CYAN} /> UCLA
        </div>
        <span style={{ color: GOLD, fontFamily: FONT_MONO }}>━━━━▶</span>
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: EMERALD }}>
          <Monitor size={34} color={EMERALD} /> STANFORD
        </div>
      </div>

      {/* Retro Green Terminal */}
      <div
        style={{
          width: "100%",
          transform: `scale(${termSpring})`,
          padding: "32px 32px",
          borderRadius: 28,
          background: "#07140E",
          border: `2px solid ${isCrashed ? CORAL : EMERALD}`,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          fontFamily: FONT_MONO,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: EMERALD, fontSize: 22 }}>
          <Terminal size={28} /> ARPANET TERMINAL • 29 OKT 1969
        </div>
        <div style={{ fontSize: 26, color: TEXT_MUTED }}>
          Target pesan: <span style={{ color: TEXT_MAIN }}>&quot;LOGIN&quot;</span>
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, color: isCrashed ? CORAL : EMERALD }}>
          &gt; {typed}
          <span style={{ opacity: frame % 18 < 9 ? 1 : 0 }}>_</span>
        </div>
        {isCrashed && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 20px",
              borderRadius: 14,
              background: "rgba(251, 113, 133, 0.16)",
              color: "#FDA4AF",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            <AlertOctagon size={32} color={CORAL} />
            SYSTEM CRASH! Cuma sampai &quot;LO&quot;
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: 1989 WORLD WIDE WEB ---------------- */
export const WwwScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: frame - 12, fps, config: { damping: 15 } });
  const card2 = spring({ frame: frame - 75, fps, config: { damping: 15 } });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "165px 56px 410px",
        gap: 30,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={12} volume={0.24} />
      <SfxCue name="pop" from={75} volume={0.24} />

      <PakGuruMascot
        mode="corner"
        pose="smile"
        size={148}
        accentColor={CYAN}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <YearBadge label="1989 • WORLD WIDE WEB" color={CYAN} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.1 }}>
          Lahirnya Website &amp; Link
        </div>
        <div style={{ fontSize: 28, color: TEXT_MUTED, marginTop: 6 }}>
          Diciptakan oleh Tim Berners-Lee (CERN)
        </div>
      </div>

      {/* WWW Globe Card */}
      <div
        style={{
          width: "100%",
          opacity: card1,
          transform: `scale(${0.92 + card1 * 0.08})`,
          padding: "32px 32px",
          borderRadius: 30,
          background: SURFACE,
          border: `2px solid ${CYAN}77`,
          display: "flex",
          alignItems: "center",
          gap: 26,
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 26,
            background: "rgba(56, 189, 248, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Globe size={54} color={CYAN} />
        </div>
        <div>
          <div style={{ fontSize: 42, fontWeight: 800, fontFamily: FONT_MONO, color: "#7DD3FC" }}>
            http://www.
          </div>
          <div style={{ fontSize: 25, color: TEXT_MUTED, marginTop: 4 }}>
            Menghubungkan dokumen di seluruh dunia lewat Hyperlink
          </div>
        </div>
      </div>

      {/* Clickable Web Evolution Card */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.2, card2),
          transform: `translateY(${interpolate(card2, [0, 1], [30, 0])}px)`,
          padding: "26px 30px",
          borderRadius: 26,
          background: "rgba(56, 189, 248, 0.1)",
          border: `1.5px solid ${CYAN}55`,
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <Link2 size={42} color={CYAN} />
        <div style={{ fontSize: 28, fontWeight: 700, color: TEXT_MAIN }}>
          Awal mula browser, halaman web, &amp; link yang kita klik tiap hari!
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: 1990s WI-FI FROM BLACK HOLE! ---------------- */
export const WifiBlackholeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spin = (frame * 2.4) % 360;
  const wifiReveal = spring({ frame: frame - 150, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 56px 410px",
        gap: 28,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="ding" from={155} volume={0.3} />

      <PakGuruMascot
        mode="corner"
        pose="curious"
        size={148}
        accentColor={GOLD}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <YearBadge label="1990-an • CSIRO AUSTRALIA" color={GOLD} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 50, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.1 }}>
          Wi-Fi Lahir dari Riset Lubang Hitam!
        </div>
        <div style={{ fontSize: 26, color: TEXT_MUTED, marginTop: 6 }}>
          John O&apos;Sullivan meneliti gelombang radio luar angkasa
        </div>
      </div>

      {/* Animated Black Hole -> Radio Waves -> Wi-Fi SVG */}
      <div
        style={{
          width: "100%",
          padding: "30px 26px",
          borderRadius: 30,
          background: SURFACE,
          border: `2px solid ${GOLD}66`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Black Hole SVG */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <svg width="170" height="170" viewBox="0 0 170 170">
            <g transform={`rotate(${spin} 85 85)`}>
              <ellipse cx="85" cy="85" rx="74" ry="26" fill="none" stroke="#FBBF24" strokeWidth="6" opacity="0.85" />
              <ellipse cx="85" cy="85" rx="58" ry="18" fill="none" stroke="#38BDF8" strokeWidth="4" opacity="0.7" />
            </g>
            <circle cx="85" cy="85" r="30" fill="#030712" stroke="#FBBF24" strokeWidth="3" />
          </svg>
          <span style={{ fontSize: 24, fontWeight: 800, color: "#FDE68A" }}>Lubang Hitam</span>
        </div>

        {/* Arrow + Math Wave */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <Radio size={44} color={CYAN} />
          <span style={{ fontSize: 22, fontFamily: FONT_MONO, fontWeight: 800, color: CYAN }}>
            Rumus Sinyal →
          </span>
        </div>

        {/* Wi-Fi Result */}
        <div
          style={{
            transform: `scale(${0.85 + wifiReveal * 0.15})`,
            opacity: Math.max(0.35, wifiReveal),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 146,
              height: 146,
              borderRadius: 34,
              background: "rgba(52, 211, 153, 0.18)",
              border: `3px solid ${EMERALD}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Wifi size={74} color={EMERALD} />
          </div>
          <span style={{ fontSize: 26, fontWeight: 900, color: EMERALD }}>Cikal Bakal Wi-Fi!</span>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: 1997 TIMELINE MILESTONES ---------------- */
export const TimelineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { year: "1969", title: "ARPANET — Pesan \"LO\"", color: GOLD, delay: 12 },
    { year: "1989", title: "World Wide Web (www)", color: CYAN, delay: 48 },
    { year: "1992", title: "Riset Radio Lubang Hitam", color: "#A855F7", delay: 84 },
    { year: "1997", title: "Standar Wi-Fi 802.11 Resmi Rilis!", color: EMERALD, delay: 120 },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "160px 56px 410px",
        gap: 26,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={12} volume={0.22} />
      <SfxCue name="pop" from={48} volume={0.22} />
      <SfxCue name="pop" from={84} volume={0.22} />
      <SfxCue name="ding" from={120} volume={0.34} />

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={148}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <YearBadge label="1997 • ERA WI-FI MODERN" color={EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", fontSize: 52, fontWeight: 800, color: TEXT_MAIN }}>
        Jejak Sejarah Singkat
      </div>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
        {items.map((item) => {
          const s = spring({
            frame: frame - item.delay,
            fps,
            config: { damping: 14, stiffness: 150 },
          });
          return (
            <div
              key={item.year}
              style={{
                opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [-50, 0])}px)`,
                padding: "22px 26px",
                borderRadius: 22,
                background: SURFACE,
                borderLeft: `8px solid ${item.color}`,
                borderTop: "1px solid rgba(255,255,255,0.08)",
                borderRight: "1px solid rgba(255,255,255,0.08)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                gap: 22,
              }}
            >
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  fontFamily: FONT_MONO,
                  color: item.color,
                  minWidth: 100,
                }}
              >
                {item.year}
              </span>
              <span style={{ fontSize: 30, fontWeight: 800, color: TEXT_MAIN }}>
                {item.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 6: CTA PAK GURU GAYENG ---------------- */
export const HistoryCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: frame - 18,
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
        padding: "155px 56px 405px",
        gap: 24,
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={12} volume={0.24} />

      <YearBadge label="BARU TAHU YANG MANA? 👇" color={GOLD} />

      {/* Poll Comment Bait Card */}
      <div
        style={{
          width: "100%",
          padding: "22px 28px",
          borderRadius: 26,
          background: SURFACE,
          border: `1.5px solid ${GOLD}55`,
          display: "flex",
          justifyContent: "space-around",
          gap: 16,
          fontSize: 28,
          fontWeight: 800,
        }}
      >
        <span style={{ color: GOLD }}>1️⃣ Pesan Error &quot;LO&quot;</span>
        <span style={{ color: CYAN }}>2️⃣ Wi-Fi Lubang Hitam</span>
      </div>

      <PakGuruMascot
        mode="hero"
        pose="cta"
        size={315}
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
            "linear-gradient(135deg, rgba(251,191,36,0.16), rgba(52,211,153,0.16))",
          border: `2px solid ${EMERALD}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: GOLD }}>
          <MessageCircle size={26} color={GOLD} />
          TULIS DI KOMENTAR &amp; FOLLOW!
        </div>
        <div style={{ fontSize: 48, fontWeight: 800, color: TEXT_MAIN }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: TEXT_MUTED }}>
          <History size={26} color={EMERALD} />
          Kisah Sejarah &amp; Ilmu Teknologi Seru!
        </div>
      </div>
    </div>
  );
};
