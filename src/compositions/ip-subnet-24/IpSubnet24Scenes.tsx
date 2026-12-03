import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertTriangle,
  Bookmark,
  Building2,
  CheckCircle2,
  DoorOpen,
  HelpCircle,
  Home,
  Laptop,
  Megaphone,
  Smartphone,
  Sparkles,
  Timer,
} from "lucide-react";
import { PakGuruMascot } from "../../components/PakGuruMascot";
import { FONT_MONO, FONT_SANS } from "../../lib/fonts";
import { SfxCue } from "../../lib/sfx";

const EMERALD = "#34D399";
const MINT = "#6EE7B7";
const CYAN = "#38BDF8";
const AMBER = "#FBBF24";
const CORAL = "#FB7185";
const PURPLE = "#A855F7";
const SURFACE = "#101A1F";
const TEXT_MAIN = "#F1F5F9";
const TEXT_MUTED = "#94A3B8";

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

/* ---------------- SCENE 1: HOOK ---------------- */
export const IpHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleSpring = spring({ frame: frame - 4, fps, config: { damping: 15 } });
  const ipSpring = spring({ frame: frame - 18, fps, config: { damping: 14 } });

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

      <PillBadge label="MATERI TJKT • PAK GURU GAYENG" color={EMERALD} />

      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [32, 0])}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 54, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.1 }}>
          IP ADDRESS &amp; SUBNET
        </div>
        <div style={{ fontSize: 66, fontWeight: 900, color: MINT, lineHeight: 1.08 }}>
          /24 TANPA PUSING!
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, color: TEXT_MUTED, marginTop: 6 }}>
          Pakai Analogi Kompleks Perumahan 🏘️
        </div>
      </div>

      {/* Big IP Pill */}
      <div
        style={{
          transform: `scale(${ipSpring})`,
          padding: "22px 38px",
          borderRadius: 26,
          background: SURFACE,
          border: `2px solid ${EMERALD}66`,
          fontSize: 48,
          fontWeight: 900,
          fontFamily: FONT_MONO,
          letterSpacing: 1,
        }}
      >
        <span style={{ color: CYAN }}>192.168.1</span>
        <span style={{ color: TEXT_MUTED }}>.</span>
        <span style={{ color: AMBER }}>10</span>
        <span style={{ color: EMERALD }}> /24</span>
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

/* ---------------- SCENE 2: ANATOMY (NETWORK ID vs HOST ID) ---------------- */
export const IpAnatomyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const netSpring = spring({ frame: frame - 100, fps, config: { damping: 14 } });
  const hostSpring = spring({ frame: frame - 240, fps, config: { damping: 14 } });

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
      <SfxCue name="pop" from={100} volume={0.24} />
      <SfxCue name="pop" from={240} volume={0.24} />

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={146}
        accentColor={CYAN}
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="STEP 01 • BEDAH ALAMAT IP" color={CYAN} />
      </div>

      {/* Giant Split IP Display */}
      <div
        style={{
          width: "100%",
          padding: "28px 24px",
          borderRadius: 28,
          background: SURFACE,
          border: `2px solid ${CYAN}55`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
          fontSize: 54,
          fontWeight: 900,
          fontFamily: FONT_MONO,
        }}
      >
        <span style={{ padding: "8px 18px", borderRadius: 16, background: "rgba(56,189,248,0.18)", border: `2px solid ${CYAN}`, color: "#7DD3FC" }}>
          192.168.1
        </span>
        <span style={{ color: TEXT_MUTED }}>.</span>
        <span style={{ padding: "8px 18px", borderRadius: 16, background: "rgba(251,191,36,0.18)", border: `2px solid ${AMBER}`, color: "#FDE68A" }}>
          10
        </span>
        <span style={{ color: EMERALD, fontSize: 42 }}>/24</span>
      </div>

      {/* Network ID Card */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.25, netSpring),
          transform: `translateX(${interpolate(netSpring, [0, 1], [-45, 0])}px)`,
          padding: "26px 28px",
          borderRadius: 26,
          background: "rgba(56, 189, 248, 0.12)",
          border: `2px solid ${CYAN}`,
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <div style={{ width: 78, height: 78, borderRadius: 20, background: "rgba(56,189,248,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Building2 size={42} color={CYAN} />
        </div>
        <div>
          <div style={{ fontSize: 32, fontWeight: 900, color: "#7DD3FC" }}>
            192.168.1 = Network ID
          </div>
          <div style={{ fontSize: 25, color: TEXT_MAIN, marginTop: 4 }}>
            Ibarat <strong>Nama Kompleks Perumahan</strong> (wajib sama!)
          </div>
        </div>
      </div>

      {/* Host ID Card */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.25, hostSpring),
          transform: `translateX(${interpolate(hostSpring, [0, 1], [-45, 0])}px)`,
          padding: "26px 28px",
          borderRadius: 26,
          background: "rgba(251, 191, 36, 0.12)",
          border: `2px solid ${AMBER}`,
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <div style={{ width: 78, height: 78, borderRadius: 20, background: "rgba(251,191,36,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Home size={42} color={AMBER} />
        </div>
        <div>
          <div style={{ fontSize: 32, fontWeight: 900, color: "#FDE68A" }}>
            .10 = Host ID
          </div>
          <div style={{ fontSize: 25, color: TEXT_MAIN, marginTop: 4 }}>
            Ibarat <strong>Nomor Rumahmu</strong> (tiap perangkat unik!)
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: IP CONFLICT VISUAL ---------------- */
export const IpConflictScene: React.FC = () => {
  const frame = useCurrentFrame();
  const isConflict = frame >= 165;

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
      <SfxCue name="pop" from={165} volume={0.3} />

      <PakGuruMascot
        mode="corner"
        pose={isConflict ? "curious" : "smile"}
        size={146}
        accentColor={isConflict ? CORAL : EMERALD}
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="STEP 02 • ATURAN NOMOR RUMAH" color={isConflict ? CORAL : EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", fontSize: 48, fontWeight: 800, color: TEXT_MAIN, maxWidth: 740, lineHeight: 1.12 }}>
        Nomor Rumah Sama = IP Conflict!
      </div>

      {/* 2 Device Houses Side-by-Side */}
      <div style={{ width: "100%", display: "flex", gap: 20 }}>
        {/* Device 1 */}
        <div
          style={{
            flex: 1,
            padding: "28px 22px",
            borderRadius: 28,
            background: SURFACE,
            border: `2.5px solid ${isConflict ? CORAL : EMERALD}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <Laptop size={54} color={isConflict ? CORAL : EMERALD} />
          <span style={{ fontSize: 28, fontWeight: 800 }}>Laptop A</span>
          <span
            style={{
              padding: "10px 18px",
              borderRadius: 14,
              background: isConflict ? "rgba(251,113,133,0.2)" : "rgba(52,211,153,0.16)",
              color: isConflict ? "#FDA4AF" : MINT,
              fontSize: 28,
              fontWeight: 900,
              fontFamily: FONT_MONO,
            }}
          >
            192.168.1.10
          </span>
        </div>

        {/* Device 2 */}
        <div
          style={{
            flex: 1,
            padding: "28px 22px",
            borderRadius: 28,
            background: SURFACE,
            border: `2.5px solid ${isConflict ? CORAL : CYAN}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <Smartphone size={54} color={isConflict ? CORAL : CYAN} />
          <span style={{ fontSize: 28, fontWeight: 800 }}>HP B</span>
          <span
            style={{
              padding: "10px 18px",
              borderRadius: 14,
              background: isConflict ? "rgba(251,113,133,0.2)" : "rgba(56,189,248,0.16)",
              color: isConflict ? "#FDA4AF" : "#7DD3FC",
              fontSize: 28,
              fontWeight: 900,
              fontFamily: FONT_MONO,
            }}
          >
            {isConflict ? "192.168.1.10" : "192.168.1.11"}
          </span>
        </div>
      </div>

      {/* Status Banner */}
      <div
        style={{
          width: "100%",
          padding: "22px 28px",
          borderRadius: 24,
          background: isConflict ? "rgba(251, 113, 133, 0.16)" : "rgba(52, 211, 153, 0.14)",
          border: `2px solid ${isConflict ? CORAL : EMERALD}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          fontSize: 30,
          fontWeight: 900,
          color: isConflict ? "#FDA4AF" : MINT,
        }}
      >
        {isConflict ? (
          <>
            <AlertTriangle size={36} color={CORAL} />
            BENTROK! IP CONFLICT → INTERNET MACET!
          </>
        ) : (
          <>
            <CheckCircle2 size={36} color={EMERALD} />
            Nomor Beda (.10 &amp; .11) → Koneksi Lancar ✓
          </>
        )}
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: KENAPA 254 HOST? (.0 - .255) ---------------- */
export const IpRange254Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rows = [
    {
      icon: DoorOpen,
      ip: ".0",
      title: "Network Address (Gerbang Kompleks)",
      desc: "Identitas jaringan — tidak boleh dipakai perangkat",
      color: AMBER,
      delay: 140,
    },
    {
      icon: Megaphone,
      ip: ".255",
      title: "Broadcast Address (Toa Pengumuman)",
      desc: "Kirim pesan ke semua perangkat sekaligus",
      color: PURPLE,
      delay: 225,
    },
    {
      icon: CheckCircle2,
      ip: ".1 – .254",
      title: "254 Host Aktif (Bebas Dipakai!)",
      desc: "Untuk PC, Laptop, HP, Printer, & Router",
      color: EMERALD,
      delay: 325,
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
        padding: "160px 54px 405px",
        gap: 24,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="pop" from={140} volume={0.22} />
      <SfxCue name="pop" from={225} volume={0.22} />
      <SfxCue name="ding" from={325} volume={0.32} />

      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={144}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 148, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="STEP 03 • RUMUS /24 = 254 HOST" color={EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", fontSize: 44, fontWeight: 900, color: TEXT_MAIN, maxWidth: 740 }}>
        256 Alamat (0–255) − 2 = <span style={{ color: MINT }}>254 Aktif</span>
      </div>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
        {rows.map((r) => {
          const s = spring({ frame: frame - r.delay, fps, config: { damping: 14 } });
          const Icon = r.icon;
          return (
            <div
              key={r.ip}
              style={{
                opacity: Math.max(0.24, s),
                transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px)`,
                padding: "22px 26px",
                borderRadius: 24,
                background: SURFACE,
                border: `2px solid ${r.color}88`,
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  minWidth: 138,
                  padding: "14px 12px",
                  borderRadius: 16,
                  background: `${r.color}22`,
                  color: r.color,
                  fontSize: 28,
                  fontWeight: 900,
                  fontFamily: FONT_MONO,
                  textAlign: "center",
                }}
              >
                {r.ip}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 28, fontWeight: 800, color: TEXT_MAIN }}>
                  <Icon size={26} color={r.color} /> {r.title}
                </div>
                <div style={{ fontSize: 22, color: TEXT_MUTED, marginTop: 4 }}>
                  {r.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: INTERACTIVE QUIZ 3 DETIK ---------------- */
export const IpQuizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  // Exact sync with ipSubnet24Data.json:
  // "Tiga" = 9389ms (282), "dua" = 10148ms (304), "satu" = 10862ms (326), "Betul" = 12180ms (365)
  const isRevealed = currentMs >= 12100;
  const countdown =
    currentMs < 9320
      ? "SIAP?"
      : currentMs < 10100
        ? "3"
        : currentMs < 10820
          ? "2"
          : currentMs < 12100
            ? "1"
            : "BETUL! ✓";

  const options = [
    { key: "A", label: ".1 (192.168.1.1)", correct: false },
    { key: "B", label: ".255 (192.168.1.255)", correct: true },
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
        gap: 26,
        position: "relative",
        fontFamily: FONT_SANS,
      }}
    >
      <SfxCue name="click" from={282} volume={0.28} />
      <SfxCue name="click" from={304} volume={0.28} />
      <SfxCue name="click" from={326} volume={0.28} />
      <SfxCue name="ding" from={364} volume={0.38} />

      <PakGuruMascot
        mode="corner"
        pose={isRevealed ? "cta" : "curious"}
        size={148}
        accentColor={isRevealed ? EMERALD : AMBER}
        style={{ position: "absolute", top: 150, right: 50, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="⚡ TES CEPAT 3 DETIK!" color={AMBER} />
      </div>

      <div
        style={{
          width: "100%",
          padding: "28px 30px",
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
          TEBAK ALAMAT BROADCAST!
        </div>
        <div style={{ fontSize: 38, fontWeight: 800, color: TEXT_MAIN, lineHeight: 1.2 }}>
          Alamat mana untuk kirim Broadcast ke semua perangkat?
        </div>
      </div>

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
        {countdown}
      </div>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
        {options.map((opt) => {
          const hi = isRevealed && opt.correct;
          const dim = isRevealed && !opt.correct;
          return (
            <div
              key={opt.key}
              style={{
                opacity: dim ? 0.35 : 1,
                padding: "24px 28px",
                borderRadius: 24,
                background: hi ? "rgba(52, 211, 153, 0.2)" : SURFACE,
                border: `2.5px solid ${hi ? EMERALD : "rgba(255,255,255,0.16)"}`,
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
                    background: hi ? EMERALD : "rgba(255,255,255,0.1)",
                    color: hi ? "#052016" : TEXT_MAIN,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 30,
                    fontWeight: 900,
                  }}
                >
                  {opt.key}
                </span>
                <span style={{ fontSize: 34, fontWeight: 800, fontFamily: FONT_MONO, color: TEXT_MAIN }}>
                  {opt.label}
                </span>
              </div>
              {hi && <CheckCircle2 size={44} color={EMERALD} />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 6: CHEAT SHEET + CTA ---------------- */
export const IpCtaScene: React.FC = () => {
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

      <PillBadge label="CONTEKAN SUBNET /24 (SIMPAN!) 📌" color={EMERALD} />

      <div
        style={{
          width: "100%",
          padding: "22px 26px",
          borderRadius: 26,
          background: SURFACE,
          border: `1.5px solid ${EMERALD}55`,
          display: "flex",
          justifyContent: "space-around",
          fontFamily: FONT_MONO,
          fontSize: 24,
          fontWeight: 900,
        }}
      >
        <span style={{ color: AMBER }}>.0 = Network</span>
        <span style={{ color: MINT }}>.1–.254 = Host</span>
        <span style={{ color: PURPLE }}>.255 = Broadcast</span>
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
          SIMPAN BUAT BEKAL UJIAN TJKT!
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, color: TEXT_MAIN }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, color: TEXT_MUTED }}>
          <Sparkles size={26} color={EMERALD} />
          Follow untuk Materi Jaringan &amp; Tech Seru!
        </div>
      </div>
    </div>
  );
};
