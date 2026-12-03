import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertTriangle,
  CheckCircle2,
  FileWarning,
  Globe,
  Hand,
  HelpCircle,
  KeyRound,
  Link2,
  Search,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Timer,
  XCircle,
} from "lucide-react";
import { PakGuruMascot } from "../../components/PakGuruMascot";
import { FONT_MONO, FONT_SANS } from "../../lib/fonts";
import { SfxCue } from "../../lib/sfx";

const EMERALD = "#34D399";
const MINT = "#6EE7B7";
const SURFACE = "#121D19";
const TEXT_MAIN = "#F1F5F9";
const TEXT_MUTED = "#9CB3A8";
const CORAL = "#FB7185";
const AMBER = "#FBBF24";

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
        border: `1.5px solid ${color}66`,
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

/* ---------------- SCENE 1: HOOK ---------------- */
export const PhishingHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const msgSpring = spring({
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
        padding: "160px 58px 405px",
        gap: 26,
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={18} volume={0.28} />

      <PillBadge label="TIPS TECH #02 • ANTI PHISHING" color={CORAL} />

      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [34, 0])}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, color: TEXT_MAIN }}>
          JANGAN ASAL KLIK!
        </div>
        <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.12, color: MINT, marginTop: 6 }}>
          3 Cara Bedain Link Asli vs Penipu
        </div>
      </div>

      {/* Suspicious Chat Bubble Mockup */}
      <div
        style={{
          transform: `scale(${msgSpring})`,
          width: "100%",
          padding: "26px 30px",
          borderRadius: 28,
          background: SURFACE,
          border: `2px solid ${CORAL}77`,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: CORAL, fontSize: 25, fontWeight: 800 }}>
          <ShieldAlert size={32} color={CORAL} />
          PESAN MENCURIGAKAN!
        </div>
        <div style={{ fontSize: 28, color: TEXT_MAIN, fontWeight: 600, lineHeight: 1.3 }}>
          &quot;Selamat! Anda menang hadiah, segera klik link ini:&quot;
        </div>
        <div
          style={{
            padding: "14px 20px",
            borderRadius: 16,
            background: "rgba(251, 113, 133, 0.14)",
            border: `1.5px solid ${CORAL}`,
            color: "#FDA4AF",
            fontSize: 27,
            fontWeight: 800,
            fontFamily: FONT_MONO,
          }}
        >
          http://hadiah-resm1.xyz/klaim
        </div>
      </div>

      <PakGuruMascot
        mode="hero"
        pose="curious"
        size={305}
        delayFrames={10}
        accentColor={EMERALD}
      />
    </div>
  );
};

/* ---------------- SCENE 2: CHECK 1 (EJAAN DOMAIN) ---------------- */
export const PhishingCheck1Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const goodSpring = spring({ frame: frame - 12, fps, config: { damping: 15 } });
  const badSpring = spring({ frame: frame - 55, fps, config: { damping: 15 } });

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
      <SfxCue name="pop" from={55} volume={0.24} />

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={148}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="CARA 01 • CEK EJAAN DOMAIN" color={EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.12 }}>
          Perhatikan Huruf &amp; Akhiran Link
        </div>
      </div>

      {/* Real Domain Card */}
      <div
        style={{
          width: "100%",
          opacity: goodSpring,
          transform: `translateY(${interpolate(goodSpring, [0, 1], [30, 0])}px)`,
          padding: "28px 30px",
          borderRadius: 28,
          background: "rgba(52, 211, 153, 0.1)",
          border: `2px solid ${EMERALD}`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: MINT, fontSize: 25, fontWeight: 800 }}>
          <CheckCircle2 size={32} color={EMERALD} />
          LINK ASLI &amp; RESMI
        </div>
        <div style={{ fontSize: 38, fontWeight: 800, fontFamily: FONT_MONO, color: TEXT_MAIN }}>
          https://bank-resmi.<span style={{ color: MINT }}>co.id</span>
        </div>
        <div style={{ fontSize: 24, color: TEXT_MUTED }}>
          Ejaan rapi, domain resmi (.co.id / .go.id / .com)
        </div>
      </div>

      {/* Fake Domain Card */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.2, badSpring),
          transform: `translateY(${interpolate(badSpring, [0, 1], [30, 0])}px)`,
          padding: "28px 30px",
          borderRadius: 28,
          background: "rgba(251, 113, 133, 0.1)",
          border: `2px solid ${CORAL}`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: CORAL, fontSize: 25, fontWeight: 800 }}>
          <XCircle size={32} color={CORAL} />
          LINK PENIPU (PHISHING)
        </div>
        <div style={{ fontSize: 34, fontWeight: 800, fontFamily: FONT_MONO, color: TEXT_MAIN }}>
          bank-resm
          <span style={{ background: CORAL, color: "#0A110E", padding: "2px 8px", borderRadius: 8 }}>1</span>
          -promo
          <span style={{ background: CORAL, color: "#0A110E", padding: "2px 8px", borderRadius: 8, marginLeft: 4 }}>.xyz</span>
        </div>
        <div style={{ fontSize: 24, color: "#FDA4AF", fontWeight: 700 }}>
          Huruf diganti angka, kata &quot;promo&quot;, akhiran aneh (.xyz)
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: CHECK 2 (.APK & OTP) ---------------- */
export const PhishingCheck2Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: frame - 14, fps, config: { damping: 15 } });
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
      <SfxCue name="pop" from={14} volume={0.24} />
      <SfxCue name="pop" from={75} volume={0.24} />

      <PakGuruMascot
        mode="corner"
        pose="curious"
        size={148}
        accentColor={CORAL}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="CARA 02 • TOLAK .APK & OTP" color={CORAL} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.12 }}>
          2 Tanda Pasti Penipuan!
        </div>
      </div>

      {/* Warning 1: .APK */}
      <div
        style={{
          width: "100%",
          opacity: card1,
          transform: `translateX(${interpolate(card1, [0, 1], [-50, 0])}px)`,
          padding: "28px 30px",
          borderRadius: 28,
          background: SURFACE,
          border: `2px solid ${CORAL}88`,
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 86,
            height: 86,
            borderRadius: 22,
            background: "rgba(251, 113, 133, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <FileWarning size={46} color={CORAL} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: "#FDA4AF", fontFamily: FONT_MONO }}>
            Undangan_Nikah.apk
          </div>
          <div style={{ fontSize: 25, color: TEXT_MUTED }}>
            Jangan pernah install file <strong style={{ color: TEXT_MAIN }}>.APK</strong> dari chat asing!
          </div>
        </div>
      </div>

      {/* Warning 2: PIN & OTP */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.2, card2),
          transform: `translateX(${interpolate(card2, [0, 1], [-50, 0])}px)`,
          padding: "28px 30px",
          borderRadius: 28,
          background: SURFACE,
          border: `2px solid ${AMBER}88`,
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 86,
            height: 86,
            borderRadius: 22,
            background: "rgba(251, 191, 36, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <KeyRound size={46} color={AMBER} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: "#FDE68A" }}>
            Minta PIN / Kode OTP
          </div>
          <div style={{ fontSize: 25, color: TEXT_MUTED }}>
            Pihak resmi <strong style={{ color: TEXT_MAIN }}>TIDAK PERNAH</strong> minta OTP lewat link!
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: CHECK 3 (TAHAN LINK / APLIKASI RESMI) ---------------- */
export const PhishingCheck3Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: frame - 12, fps, config: { damping: 15 } });
  const card2 = spring({ frame: frame - 70, fps, config: { damping: 15 } });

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
      <SfxCue name="click" from={18} volume={0.3} />
      <SfxCue name="pop" from={70} volume={0.25} />

      <PakGuruMascot
        mode="corner"
        pose="smile"
        size={148}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="CARA 03 • CEK SEBELUM KLIK" color={EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.12 }}>
          Kebiasaan Paling Aman
        </div>
      </div>

      {/* Tip 1: Hold Link */}
      <div
        style={{
          width: "100%",
          opacity: card1,
          padding: "28px 30px",
          borderRadius: 28,
          background: SURFACE,
          border: `2px solid ${EMERALD}70`,
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ width: 82, height: 82, borderRadius: 22, background: "rgba(52,211,153,0.16)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Hand size={42} color={EMERALD} />
        </div>
        <div>
          <div style={{ fontSize: 32, fontWeight: 800, color: MINT }}>
            Tahan Link (Long Press)
          </div>
          <div style={{ fontSize: 24, color: TEXT_MUTED, marginTop: 4 }}>
            Lihat dulu alamat tujuan aslinya sebelum dibuka
          </div>
        </div>
      </div>

      {/* Tip 2: Official App / Browser */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.2, card2),
          padding: "28px 30px",
          borderRadius: 28,
          background: "rgba(52, 211, 153, 0.12)",
          border: `2px solid ${EMERALD}`,
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ width: 82, height: 82, borderRadius: 22, background: "rgba(52,211,153,0.22)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <ShieldCheck size={44} color={EMERALD} />
        </div>
        <div>
          <div style={{ fontSize: 32, fontWeight: 800, color: TEXT_MAIN }}>
            Buka Aplikasi Resmi Langsung
          </div>
          <div style={{ fontSize: 24, color: MINT, marginTop: 4 }}>
            Atau ketik sendiri alamat website di browser ✓
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: INTERACTIVE QUIZ 3 DETIK ---------------- */
export const PhishingQuizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  // Exact sync with phishingData.json:
  // "Tiga" = 8462ms, "dua" = 9221ms, "satu" = 9925ms, "Betul" = 11243ms (frame 337)
  const isRevealed = currentMs >= 11150;
  const countdownText =
    currentMs < 8400
      ? "SIAP?"
      : currentMs < 9180
        ? "3"
        : currentMs < 9880
          ? "2"
          : currentMs < 11150
            ? "1"
            : "BETUL! ✓";

  const revealPop = spring({
    frame: Math.max(0, frame - 335),
    fps,
    config: { damping: 11, stiffness: 170 },
  });

  const options = [
    { key: "A", label: "hadiah-gratis-bca.xyz", correct: false },
    { key: "B", label: "bca.co.id", correct: true },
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
      <SfxCue name="click" from={254} volume={0.28} />
      <SfxCue name="click" from={277} volume={0.28} />
      <SfxCue name="click" from={298} volume={0.28} />
      <SfxCue name="ding" from={336} volume={0.38} />

      <PakGuruMascot
        mode="corner"
        pose={isRevealed ? "cta" : "curious"}
        size={150}
        accentColor={isRevealed ? EMERALD : AMBER}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="⚡ TES CEPAT 3 DETIK!" color={AMBER} />
      </div>

      {/* Question Card */}
      <div
        style={{
          width: "100%",
          padding: "28px 32px",
          borderRadius: 28,
          background: SURFACE,
          border: `2px solid ${AMBER}`,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: AMBER, fontSize: 26, fontWeight: 800 }}>
          <HelpCircle size={34} color={AMBER} />
          TEBAK LINK AMAN!
        </div>
        <div style={{ fontSize: 40, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.2 }}>
          Dari 2 link di bawah ini, mana yang AMAN diklik?
        </div>
      </div>

      {/* Countdown Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "16px 40px",
          borderRadius: 999,
          background: isRevealed ? EMERALD : "rgba(251, 191, 36, 0.16)",
          border: `2.5px solid ${isRevealed ? MINT : AMBER}`,
          color: isRevealed ? "#052016" : "#FDE68A",
          fontSize: 40,
          fontWeight: 900,
        }}
      >
        <Timer size={38} />
        {countdownText}
      </div>

      {/* 2 Options */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
        {options.map((opt, idx) => {
          const s = spring({
            frame: frame - (85 + idx * 85),
            fps,
            config: { damping: 14, stiffness: 150 },
          });
          const highlight = isRevealed && opt.correct;
          const dim = isRevealed && !opt.correct;

          return (
            <div
              key={opt.key}
              style={{
                opacity: dim ? 0.35 : Math.max(0.2, s),
                transform: `scale(${highlight ? 1 + revealPop * 0.04 : 1})`,
                padding: "24px 28px",
                borderRadius: 24,
                background: highlight ? "rgba(52, 211, 153, 0.2)" : SURFACE,
                border: `2.5px solid ${highlight ? EMERALD : "rgba(255,255,255,0.16)"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: highlight ? EMERALD : "rgba(255,255,255,0.1)",
                    color: highlight ? "#052016" : TEXT_MAIN,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 30,
                    fontWeight: 900,
                  }}
                >
                  {opt.key}
                </span>
                <span style={{ fontSize: 32, fontWeight: 800, fontFamily: FONT_MONO, color: TEXT_MAIN }}>
                  {opt.label}
                </span>
              </div>
              {highlight && <CheckCircle2 size={44} color={EMERALD} />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 6: CHEAT SHEET + SHARE CTA ---------------- */
export const PhishingCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const checks = [
    "1. Cek ejaan & akhiran domain resmi",
    "2. Tolak file .APK & permintaan PIN/OTP",
    "3. Tahan link atau buka aplikasi resmi",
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
        gap: 22,
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={10} volume={0.24} />

      <PillBadge label="BAGIKAN BIAR MAKIN AMAN 🛡️" color={EMERALD} />

      <div
        style={{
          width: "100%",
          padding: "24px 28px",
          borderRadius: 28,
          background: SURFACE,
          border: `1.5px solid ${EMERALD}55`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {checks.map((item) => (
          <div
            key={item}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 26,
              fontWeight: 700,
              color: TEXT_MAIN,
            }}
          >
            <CheckCircle2 size={28} color={EMERALD} />
            {item}
          </div>
        ))}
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
            "linear-gradient(135deg, rgba(52,211,153,0.2), rgba(16,185,129,0.1))",
          border: `2px solid ${EMERALD}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: MINT }}>
          <Share2 size={26} color={EMERALD} />
          SHARE KE ORANG TUA &amp; TEMANMU!
        </div>
        <div style={{ fontSize: 48, fontWeight: 800, color: TEXT_MAIN }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: TEXT_MUTED }}>
          <ShieldCheck size={26} color={EMERALD} />
          Tips Keamanan Digital &amp; Teknologi Seru
        </div>
      </div>
    </div>
  );
};
