import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertTriangle,
  CheckCircle2,
  Coffee,
  CreditCard,
  Eye,
  Laptop,
  Lock,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Signal,
  Smartphone,
  Terminal,
  Unlock,
  Wifi,
  WifiOff,
  XCircle,
} from "lucide-react";
import { PakGuruMascot } from "../../components/PakGuruMascot";
import { FONT_MONO, FONT_SANS } from "../../lib/fonts";
import { SfxCue } from "../../lib/sfx";

const SAFE_CONTAINER: React.CSSProperties = {
  paddingTop: 168,
  paddingBottom: 410,
  paddingLeft: 52,
  paddingRight: 52,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  fontFamily: FONT_SANS,
  color: "#F1F5F9",
};

const CARD_BASE: React.CSSProperties = {
  background: "rgba(15, 25, 38, 0.94)",
  border: "1.5px solid rgba(148, 163, 184, 0.22)",
  borderRadius: 28,
  boxShadow: "0 18px 42px rgba(0, 0, 0, 0.45)",
};

const PillBadge: React.FC<{
  text: string;
  color?: string;
  bg?: string;
  border?: string;
}> = ({
  text,
  color = "#FB7185",
  bg = "rgba(244, 63, 94, 0.14)",
  border = "rgba(244, 63, 94, 0.42)",
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 24px",
      borderRadius: 999,
      background: bg,
      border: `1.5px solid ${border}`,
      color,
      fontSize: 24,
      fontWeight: 800,
      letterSpacing: 1.4,
      textTransform: "uppercase",
    }}
  >
    {text}
  </div>
);

/* ============================================================================
 * SCENE 1: HOOK — Bahaya M-Banking di Wi-Fi Gratis Kafe
 * ========================================================================== */
export const WifiHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const phoneIn = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 13, stiffness: 110 },
  });

  // Saldo melayang pada frame 85 (2.82s: "saldo M-Banking bisa melayang")
  const drainProgress = interpolate(frame, [85, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentSaldo = Math.round(
    interpolate(drainProgress, [0, 1], [12500000, 150000])
  );
  const formattedSaldo = `Rp ${currentSaldo.toLocaleString("id-ID")}`;

  const alertPop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const bannerPop = spring({
    frame: Math.max(0, frame - 154),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  const pulse = 1 + Math.sin(frame / 6) * 0.04;
  const isDraining = frame >= 85;

  return (
    <AbsoluteFill style={SAFE_CONTAINER}>
      <SfxCue name="pop" from={12} volume={0.22} />
      <SfxCue name="click" from={88} volume={0.28} />
      <SfxCue name="pop" from={154} volume={0.26} />

      {/* Top Badge & Headline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [-28, 0])}px)`,
          textAlign: "center",
          marginBottom: 24,
        }}
      >
        <PillBadge text="⚠️ AWAS JEBAKAN WI-FI PUBLIK" />
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1.12,
            letterSpacing: -1,
            maxWidth: 940,
          }}
        >
          Login <span style={{ color: "#38BDF8" }}>M-Banking</span> di{" "}
          <span style={{ color: "#FB7185" }}>Wi-Fi Kafe?</span>
        </div>
      </div>

      {/* Interactive Mockup Smartphone M-Banking */}
      <div
        style={{
          width: 660,
          ...CARD_BASE,
          borderRadius: 42,
          padding: 28,
          border: isDraining
            ? "2.5px solid rgba(244, 63, 94, 0.75)"
            : "2px solid rgba(56, 189, 248, 0.4)",
          background:
            "linear-gradient(180deg, rgba(16, 28, 44, 0.98) 0%, rgba(10, 18, 29, 0.98) 100%)",
          opacity: phoneIn,
          transform: `scale(${interpolate(phoneIn, [0, 1], [0.88, 1])})`,
          position: "relative",
        }}
      >
        {/* Status Bar HP */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 18,
            borderBottom: "1px solid rgba(148,163,184,0.16)",
            marginBottom: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Coffee size={24} color="#FBBF24" />
            <span style={{ fontSize: 22, fontWeight: 700, color: "#CBD5E1" }}>
              Kafe_Gratis_FREE
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(244, 63, 94, 0.16)",
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid rgba(244, 63, 94, 0.45)",
            }}
          >
            <Unlock size={18} color="#FB7185" />
            <Wifi size={20} color="#FB7185" />
            <span
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: "#FDA4AF",
                fontFamily: FONT_MONO,
              }}
            >
              OPEN
            </span>
          </div>
        </div>

        {/* M-Banking Balance Card */}
        <div
          style={{
            borderRadius: 24,
            padding: 28,
            background: isDraining
              ? "linear-gradient(135deg, rgba(127, 29, 29, 0.55), rgba(30, 41, 59, 0.9))"
              : "linear-gradient(135deg, rgba(14, 116, 144, 0.45), rgba(15, 23, 42, 0.95))",
            border: isDraining
              ? "1.5px solid rgba(251, 113, 133, 0.6)"
              : "1.5px solid rgba(56, 189, 248, 0.35)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <span style={{ fontSize: 22, color: "#94A3B8", fontWeight: 700 }}>
              SALDO REKENING UTAMA
            </span>
            <CreditCard size={28} color={isDraining ? "#FB7185" : "#38BDF8"} />
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 54,
              fontWeight: 900,
              color: isDraining ? "#FDA4AF" : "#34D399",
              letterSpacing: -1,
            }}
          >
            {formattedSaldo}
          </div>

          {/* Drain Progress Bar */}
          <div
            style={{
              marginTop: 18,
              height: 10,
              borderRadius: 99,
              background: "rgba(15, 23, 42, 0.85)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${interpolate(drainProgress, [0, 1], [100, 4])}%`,
                height: "100%",
                background: isDraining ? "#F43F5E" : "#34D399",
                borderRadius: 99,
              }}
            />
          </div>
        </div>

        {/* Floating Alert Toast when Draining */}
        {frame >= 88 && (
          <div
            style={{
              marginTop: 22,
              padding: "18px 22px",
              borderRadius: 20,
              background: "rgba(244, 63, 94, 0.18)",
              border: "2px solid #F43F5E",
              display: "flex",
              alignItems: "center",
              gap: 16,
              opacity: alertPop,
              transform: `scale(${interpolate(alertPop, [0, 1], [0.85, 1]) * pulse})`,
            }}
          >
            <ShieldAlert size={40} color="#FB7185" />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  color: "#FDA4AF",
                  fontFamily: FONT_MONO,
                }}
              >
                SESI LOGIN TERPANTAU!
              </span>
              <span style={{ fontSize: 20, color: "#E2E8F0", fontWeight: 600 }}>
                Transfer keluar tak dikenal terdeteksi...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Reveal Banner */}
      {frame >= 152 && (
        <div
          style={{
            marginTop: 28,
            padding: "20px 34px",
            borderRadius: 22,
            background: "rgba(56, 189, 248, 0.14)",
            border: "2px solid rgba(56, 189, 248, 0.55)",
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: bannerPop,
            transform: `translateY(${interpolate(bannerPop, [0, 1], [24, 0])}px)`,
          }}
        >
          <Eye size={34} color="#38BDF8" />
          <span style={{ fontSize: 28, fontWeight: 900, color: "#E0F2FE" }}>
            Begini Cara Kerja Hacker Mengintip Datamu!
          </span>
        </div>
      )}

      <PakGuruMascot pose="curious" mode="corner" />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 2: TRIK #1 — Evil Twin (Wi-Fi Kembaran Palsu)
 * ========================================================================== */
export const WifiEvilTwinScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const realWifiIn = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const fakeWifiIn = spring({
    frame: Math.max(0, frame - 102),
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  // Tap & connect at frame 245 (8.17s: "Begitu HP kamu nyambung...")
  const isConnectedFake = frame >= 245;
  const tapScale =
    frame >= 238 && frame <= 255
      ? interpolate(frame, [238, 246, 255], [1, 0.95, 1])
      : 1;

  const hijackIn = spring({
    frame: Math.max(0, frame - 255),
    fps,
    config: { damping: 13, stiffness: 130 },
  });

  const waveDash = -(frame * 4);

  return (
    <AbsoluteFill style={SAFE_CONTAINER}>
      <SfxCue name="pop" from={35} volume={0.22} />
      <SfxCue name="pop" from={104} volume={0.26} />
      <SfxCue name="click" from={245} volume={0.32} />

      {/* Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [-24, 0])}px)`,
          textAlign: "center",
          marginBottom: 24,
        }}
      >
        <PillBadge text="TRIK #1 • EVIL TWIN ATTACK" />
        <div style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.12 }}>
          Hati-Hati <span style={{ color: "#FB7185" }}>Wi-Fi Kembaran Palsu!</span>
        </div>
      </div>

      {/* Simulated Phone Wi-Fi Picker UI */}
      <div
        style={{
          width: 880,
          ...CARD_BASE,
          padding: 28,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 14,
            borderBottom: "1px solid rgba(148,163,184,0.16)",
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 800, color: "#E2E8F0" }}>
            📶 Pilih Jaringan Wi-Fi
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              color: "#38BDF8",
              fontWeight: 700,
            }}
          >
            SCANNING...
          </span>
        </div>

        {/* Network 1: REAL Cafe Wi-Fi */}
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 22,
            background: "rgba(16, 185, 129, 0.1)",
            border: "2px solid rgba(52, 211, 153, 0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: realWifiIn,
            transform: `translateX(${interpolate(realWifiIn, [0, 1], [-40, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: "rgba(52, 211, 153, 0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Wifi size={32} color="#34D399" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 900,
                  color: "#F8FAFC",
                }}
              >
                KopiSenja_5G
              </div>
              <div style={{ fontSize: 21, color: "#6EE7B7", fontWeight: 700 }}>
                🔒 Terkunci WPA2 • Router Asli Kafe
              </div>
            </div>
          </div>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 12,
              background: "rgba(52, 211, 153, 0.2)",
              color: "#6EE7B7",
              fontSize: 20,
              fontWeight: 900,
            }}
          >
            ASLI
          </div>
        </div>

        {/* Network 2: FAKE Evil Twin Wi-Fi */}
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 22,
            background: isConnectedFake
              ? "rgba(244, 63, 94, 0.22)"
              : "rgba(244, 63, 94, 0.1)",
            border: isConnectedFake
              ? "3px solid #F43F5E"
              : "2px solid rgba(251, 113, 133, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: fakeWifiIn,
            transform: `translateX(${interpolate(fakeWifiIn, [0, 1], [40, 0])}px) scale(${tapScale})`,
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: "rgba(244, 63, 94, 0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Radio size={32} color="#FB7185" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 30,
                  fontWeight: 900,
                  color: "#FFF1F2",
                }}
              >
                KopiSenja_FREE_WIFI
              </div>
              <div style={{ fontSize: 21, color: "#FDA4AF", fontWeight: 700 }}>
                🔓 Tanpa Password • Sinyal 100% (Hotspot Hacker!)
              </div>
            </div>
          </div>
          <div
            style={{
              padding: "8px 16px",
              borderRadius: 12,
              background: "#F43F5E",
              color: "#FFFFFF",
              fontSize: 20,
              fontWeight: 900,
            }}
          >
            {isConnectedFake ? "TERJEBAK!" : "PALSU"}
          </div>
        </div>
      </div>

      {/* Bottom Hijack Diagram */}
      {frame >= 245 && (
        <div
          style={{
            marginTop: 28,
            width: 880,
            ...CARD_BASE,
            padding: "24px 30px",
            border: "2px solid rgba(244, 63, 94, 0.55)",
            background: "rgba(35, 14, 24, 0.92)",
            opacity: hijackIn,
            transform: `translateY(${interpolate(hijackIn, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: "#FDA4AF",
              textAlign: "center",
              marginBottom: 18,
              letterSpacing: 0.8,
            }}
          >
            ⚠️ SEMUA TRAFIK HP LANGSUNG LEWAT LAPTOP HACKER
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <Smartphone size={52} color="#38BDF8" />
              <span style={{ fontSize: 22, fontWeight: 800 }}>HP Kamu</span>
            </div>

            <svg width="460" height="56" viewBox="0 0 460 56">
              <line
                x1="12"
                y1="28"
                x2="440"
                y2="28"
                stroke="#F43F5E"
                strokeWidth="6"
                strokeDasharray="16 12"
                strokeDashoffset={waveDash}
                strokeLinecap="round"
              />
              <polygon points="448,28 426,16 426,40" fill="#F43F5E" />
            </svg>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <Laptop size={56} color="#FB7185" />
              <span style={{ fontSize: 22, fontWeight: 800, color: "#FDA4AF" }}>
                Laptop Hacker
              </span>
            </div>
          </div>
        </div>
      )}

      <PakGuruMascot pose="explain" mode="corner" />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3: TRIK #2 — Man in the Middle (MITM) & Packet Sniffing Live
 * ========================================================================== */
export const WifiMitmScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const diagramIn = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 13, stiffness: 110 },
  });

  // Animated packet moving HP -> Hacker -> Bank
  const packetCycle = (frame % 75) / 75;
  const packetX = interpolate(packetCycle, [0, 0.5, 1], [120, 440, 760]);

  // Exact word-synced credential interception beats:
  // 202 (6.72s: username), 224 (7.48s: PIN), 255 (8.49s: OTP)
  const showUser = frame >= 200;
  const showPin = frame >= 224;
  const showOtp = frame >= 254;
  const showCompare = frame >= 330;

  const compareIn = spring({
    frame: Math.max(0, frame - 330),
    fps,
    config: { damping: 13, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={SAFE_CONTAINER}>
      <SfxCue name="pop" from={41} volume={0.22} />
      <SfxCue name="click" from={202} volume={0.24} />
      <SfxCue name="click" from={224} volume={0.24} />
      <SfxCue name="click" from={255} volume={0.28} />
      <SfxCue name="pop" from={334} volume={0.24} />

      {/* Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [-24, 0])}px)`,
          textAlign: "center",
          marginBottom: 20,
        }}
      >
        <PillBadge
          text="TRIK #2 • MAN-IN-THE-MIDDLE (MITM)"
          color="#FBBF24"
          bg="rgba(251, 191, 36, 0.14)"
          border="rgba(251, 191, 36, 0.45)"
        />
        <div style={{ fontSize: 48, fontWeight: 900, lineHeight: 1.12 }}>
          Hacker <span style={{ color: "#FB7185" }}>Duduk di Tengah</span> Jalur Data!
        </div>
      </div>

      {/* 3-Node SVG Architecture Diagram */}
      <div
        style={{
          width: 920,
          ...CARD_BASE,
          padding: "24px 20px",
          opacity: diagramIn,
          transform: `scale(${interpolate(diagramIn, [0, 1], [0.92, 1])})`,
          marginBottom: 20,
        }}
      >
        <svg width="880" height="210" viewBox="0 0 880 210">
          {/* Connection Lines */}
          <line
            x1="150"
            y1="90"
            x2="380"
            y2="90"
            stroke="#FB7185"
            strokeWidth="5"
            strokeDasharray="12 8"
          />
          <line
            x1="500"
            y1="90"
            x2="730"
            y2="90"
            stroke="#38BDF8"
            strokeWidth="5"
            strokeDasharray="12 8"
          />

          {/* Moving Data Packet */}
          <g transform={`translate(${packetX}, 90)`}>
            <rect
              x="-34"
              y="-18"
              width="68"
              height="36"
              rx="10"
              fill={packetCycle < 0.55 ? "#F43F5E" : "#FBBF24"}
            />
            <text
              x="0"
              y="6"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="15"
              fontWeight="900"
              fontFamily={FONT_MONO}
            >
              DATA
            </text>
          </g>

          {/* Node 1: HP Kamu */}
          <g transform="translate(80, 90)">
            <rect
              x="-68"
              y="-56"
              width="136"
              height="112"
              rx="22"
              fill="#0F2942"
              stroke="#38BDF8"
              strokeWidth="3"
            />
            <text x="0" y="-4" textAnchor="middle" fill="#38BDF8" fontSize="34">
              📱
            </text>
            <text
              x="0"
              y="34"
              textAnchor="middle"
              fill="#E0F2FE"
              fontSize="20"
              fontWeight="800"
            >
              HP Kamu
            </text>
          </g>

          {/* Node 2: Hacker (Middle) */}
          <g transform="translate(440, 90)">
            <rect
              x="-86"
              y="-66"
              width="172"
              height="132"
              rx="24"
              fill="#3B0D18"
              stroke="#F43F5E"
              strokeWidth="4"
            />
            <text x="0" y="-12" textAnchor="middle" fill="#FB7185" fontSize="38">
              🕵️‍♂️
            </text>
            <text
              x="0"
              y="26"
              textAnchor="middle"
              fill="#FDA4AF"
              fontSize="21"
              fontWeight="900"
            >
              HACKER
            </text>
            <text
              x="0"
              y="50"
              textAnchor="middle"
              fill="#FBBF24"
              fontSize="16"
              fontWeight="800"
              fontFamily={FONT_MONO}
            >
              SNIFFING!
            </text>
          </g>

          {/* Node 3: Server Bank */}
          <g transform="translate(800, 90)">
            <rect
              x="-68"
              y="-56"
              width="136"
              height="112"
              rx="22"
              fill="#0D2E27"
              stroke="#34D399"
              strokeWidth="3"
            />
            <text x="0" y="-4" textAnchor="middle" fill="#34D399" fontSize="34">
              🏦
            </text>
            <text
              x="0"
              y="34"
              textAnchor="middle"
              fill="#D1FAE5"
              fontSize="20"
              fontWeight="800"
            >
              Bank
            </text>
          </g>

          {/* Bottom Flow Label */}
          <text
            x="440"
            y="194"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="20"
            fontWeight="700"
          >
            Semua paket data dipaksa mampir dulu ke laptop penyadap
          </text>
        </svg>
      </div>

      {/* Live Packet Sniffer Terminal */}
      <div
        style={{
          width: 920,
          borderRadius: 24,
          background: "#070C12",
          border: "2px solid rgba(244, 63, 94, 0.5)",
          padding: "20px 26px",
          fontFamily: FONT_MONO,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
            paddingBottom: 10,
            borderBottom: "1px solid rgba(148,163,184,0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Terminal size={24} color="#FB7185" />
            <span style={{ fontSize: 22, fontWeight: 800, color: "#FDA4AF" }}>
              LIVE PACKET SNIFFER (TANPA HTTPS)
            </span>
          </div>
          <span style={{ fontSize: 18, color: "#F43F5E", fontWeight: 800 }}>
            ● REC
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 24 }}>
          <div style={{ color: "#64748B" }}>
            &gt; intercepting traffic on KopiSenja_FREE_WIFI...
          </div>
          <div
            style={{
              color: showUser ? "#FDA4AF" : "#334155",
              fontWeight: 800,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>&gt; CAPTURED_USER: {showUser ? "budi_pratama99" : "••••••••"}</span>
            {showUser && <span style={{ color: "#F43F5E" }}>[TERBACA!]</span>}
          </div>
          <div
            style={{
              color: showPin ? "#FBBF24" : "#334155",
              fontWeight: 800,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>&gt; CAPTURED_PIN : {showPin ? "482910" : "••••••"}</span>
            {showPin && <span style={{ color: "#F43F5E" }}>[TERBACA!]</span>}
          </div>
          <div
            style={{
              color: showOtp ? "#FB7185" : "#334155",
              fontWeight: 800,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>&gt; CAPTURED_OTP : {showOtp ? "774108" : "••••••"}</span>
            {showOtp && <span style={{ color: "#F43F5E" }}>[BAHAYA!]</span>}
          </div>
        </div>
      </div>

      {/* Plaintext vs Encrypted HTTPS Comparison */}
      {showCompare && (
        <div
          style={{
            width: 920,
            display: "flex",
            gap: 18,
            opacity: compareIn,
            transform: `translateY(${interpolate(compareIn, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              borderRadius: 20,
              background: "rgba(244, 63, 94, 0.14)",
              border: "1.5px solid rgba(244, 63, 94, 0.55)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <Unlock size={22} color="#FB7185" />
              <span style={{ fontSize: 21, fontWeight: 900, color: "#FDA4AF" }}>
                HTTP / Web Palsu
              </span>
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, color: "#F8FAFC" }}>
              pin=482910 (Mentah!)
            </div>
          </div>

          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              borderRadius: 20,
              background: "rgba(52, 211, 153, 0.14)",
              border: "1.5px solid rgba(52, 211, 153, 0.55)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <Lock size={22} color="#34D399" />
              <span style={{ fontSize: 21, fontWeight: 900, color: "#6EE7B7" }}>
                HTTPS Terenkripsi
              </span>
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 19, color: "#D1FAE5" }}>
              #9fA2xK!mQ7z (Acak!)
            </div>
          </div>
        </div>
      )}

      <PakGuruMascot pose="explain" mode="corner" />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4: KUIS INTERAKTIF 3 DETIK (Synced to exact word timestamps)
 * ========================================================================== */
export const WifiQuizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact word timestamps from wifiHackData.json (fps=30):
  // A: 5583ms -> f=167
  // B: 8853ms -> f=266
  // Tiga: 12592ms -> f=378
  // dua: 13340ms -> f=400
  // satu: 14021ms -> f=421
  // Betul: 15326ms -> f=460
  const headerIn = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const optAIn = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 13, stiffness: 130 },
  });
  const optBIn = spring({
    frame: Math.max(0, frame - 264),
    fps,
    config: { damping: 13, stiffness: 130 },
  });

  const isCounting = frame >= 378 && frame < 460;
  const isRevealed = frame >= 460;

  let countNumber = 3;
  if (frame >= 421) countNumber = 1;
  else if (frame >= 400) countNumber = 2;

  const timerProgress = interpolate(frame, [378, 460], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const revealPop = spring({
    frame: Math.max(0, frame - 460),
    fps,
    config: { damping: 11, stiffness: 160 },
  });

  return (
    <AbsoluteFill style={SAFE_CONTAINER}>
      <SfxCue name="pop" from={167} volume={0.24} />
      <SfxCue name="pop" from={266} volume={0.24} />
      <SfxCue name="click" from={378} volume={0.34} />
      <SfxCue name="click" from={400} volume={0.34} />
      <SfxCue name="click" from={421} volume={0.34} />
      <SfxCue name="ding" from={460} volume={0.38} />

      {/* Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [-24, 0])}px)`,
          textAlign: "center",
          marginBottom: 24,
        }}
      >
        <PillBadge
          text="⚡ TES CEPAT 3 DETIK"
          color="#FBBF24"
          bg="rgba(251, 191, 36, 0.16)"
          border="rgba(251, 191, 36, 0.5)"
        />
        <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.18, maxWidth: 920 }}>
          Wajib transfer <span style={{ color: "#38BDF8" }}>M-Banking</span> di kafe,
          mana yang paling aman?
        </div>
      </div>

      {/* Option A */}
      <div
        style={{
          width: 900,
          ...CARD_BASE,
          padding: "26px 30px",
          marginBottom: 20,
          border: isRevealed
            ? "2px solid rgba(244, 63, 94, 0.45)"
            : "2px solid rgba(148, 163, 184, 0.28)",
          background: isRevealed
            ? "rgba(40, 16, 24, 0.72)"
            : "rgba(15, 25, 38, 0.94)",
          opacity: isRevealed ? 0.58 : optAIn,
          transform: `translateX(${interpolate(optAIn, [0, 1], [-50, 0])}px)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 66,
              height: 66,
              borderRadius: 18,
              background: isRevealed ? "#F43F5E" : "#334155",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            A
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.25 }}>
            Pakai Wi-Fi gratis kafe tanpa password
          </div>
        </div>
        {isRevealed ? (
          <XCircle size={46} color="#FB7185" />
        ) : (
          <Wifi size={38} color="#94A3B8" />
        )}
      </div>

      {/* Option B */}
      <div
        style={{
          width: 900,
          ...CARD_BASE,
          padding: "26px 30px",
          marginBottom: 26,
          border: isRevealed
            ? "3px solid #34D399"
            : "2px solid rgba(148, 163, 184, 0.28)",
          background: isRevealed
            ? "rgba(12, 46, 38, 0.96)"
            : "rgba(15, 25, 38, 0.94)",
          opacity: optBIn,
          transform: `translateX(${interpolate(optBIn, [0, 1], [50, 0])}px) scale(${
            isRevealed ? interpolate(revealPop, [0, 1], [1, 1.04]) : 1
          })`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 66,
              height: 66,
              borderRadius: 18,
              background: isRevealed ? "#10B981" : "#334155",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            B
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.25 }}>
            Matikan Wi-Fi &amp; pakai kuota seluler sendiri
          </div>
        </div>
        {isRevealed ? (
          <CheckCircle2 size={48} color="#34D399" />
        ) : (
          <Signal size={38} color="#38BDF8" />
        )}
      </div>

      {/* Interactive Countdown Ring OR Answer Reveal */}
      {isCounting && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <svg width="164" height="164" viewBox="0 0 164 164">
            <circle
              cx="82"
              cy="82"
              r="68"
              fill="rgba(15, 25, 38, 0.92)"
              stroke="rgba(148,163,184,0.2)"
              strokeWidth="12"
            />
            <circle
              cx="82"
              cy="82"
              r="68"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={427}
              strokeDashoffset={427 * (1 - timerProgress)}
              transform="rotate(-90 82 82)"
            />
            <text
              x="82"
              y="102"
              textAnchor="middle"
              fill="#FBBF24"
              fontSize="68"
              fontWeight="900"
              fontFamily={FONT_MONO}
            >
              {countNumber}
            </text>
          </svg>
          <span style={{ fontSize: 24, fontWeight: 800, color: "#FDE68A" }}>
            Jawab di kolom komentar sekarang!
          </span>
        </div>
      )}

      {isRevealed && (
        <div
          style={{
            padding: "22px 36px",
            borderRadius: 24,
            background: "rgba(16, 185, 129, 0.2)",
            border: "2.5px solid #34D399",
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: revealPop,
            transform: `scale(${interpolate(revealPop, [0, 1], [0.8, 1])})`,
          }}
        >
          <ShieldCheck size={44} color="#34D399" />
          <span style={{ fontSize: 32, fontWeight: 900, color: "#D1FAE5" }}>
            BETUL! Jaringan 4G/5G Pribadi Jauh Lebih Aman!
          </span>
        </div>
      )}

      <PakGuruMascot pose={isRevealed ? "smile" : "curious"} mode="corner" />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5: 3 ATURAN EMAS AMAN DI KAFE (Interactive Toggle Checklist)
 * ========================================================================== */
export const WifiTipsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact word timestamps from wifiHackData.json (fps=30):
  // Satu: 3061ms -> f=92
  // Dua: 6867ms -> f=206
  // Tiga: 10458ms -> f=314
  const headerIn = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const tip1In = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 13, stiffness: 130 },
  });
  const tip2In = spring({
    frame: Math.max(0, frame - 204),
    fps,
    config: { damping: 13, stiffness: 130 },
  });
  const tip3In = spring({
    frame: Math.max(0, frame - 312),
    fps,
    config: { damping: 13, stiffness: 130 },
  });

  // Animated Toggle Switch for Tip 2 (Auto-Connect ON -> OFF)
  const autoConnectOff = interpolate(frame, [225, 248], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Animated Toggle Switch for Tip 3 (VPN OFF -> ON)
  const vpnOn = interpolate(frame, [355, 378], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={SAFE_CONTAINER}>
      <SfxCue name="pop" from={92} volume={0.26} />
      <SfxCue name="click" from={228} volume={0.28} />
      <SfxCue name="ding" from={360} volume={0.3} />

      {/* Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [-24, 0])}px)`,
          textAlign: "center",
          marginBottom: 28,
        }}
      >
        <PillBadge
          text="🛡️ 3 ATURAN EMAS ANTI-SADAP"
          color="#34D399"
          bg="rgba(52, 211, 153, 0.14)"
          border="rgba(52, 211, 153, 0.48)"
        />
        <div style={{ fontSize: 48, fontWeight: 900, lineHeight: 1.12 }}>
          Biar Rekening <span style={{ color: "#34D399" }}>100% Aman</span> di Kafe!
        </div>
      </div>

      {/* 3 Interactive Cards */}
      <div style={{ width: 920, display: "flex", flexDirection: "column", gap: 22 }}>
        {/* TIP 1 */}
        <div
          style={{
            ...CARD_BASE,
            padding: "26px 28px",
            border: "2px solid rgba(52, 211, 153, 0.48)",
            opacity: tip1In,
            transform: `translateY(${interpolate(tip1In, [0, 1], [36, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 20,
                background: "rgba(52, 211, 153, 0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Signal size={36} color="#34D399" />
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 900, color: "#F8FAFC" }}>
                1. Pakai Kuota Data Seluler
              </div>
              <div style={{ fontSize: 22, color: "#94A3B8", fontWeight: 600 }}>
                Matikan Wi-Fi tiap kali buka aplikasi M-Banking
              </div>
            </div>
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 14,
              background: "rgba(52, 211, 153, 0.2)",
              color: "#6EE7B7",
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            4G/5G ON
          </div>
        </div>

        {/* TIP 2 with Animated OFF Switch */}
        <div
          style={{
            ...CARD_BASE,
            padding: "26px 28px",
            border: "2px solid rgba(56, 189, 248, 0.45)",
            opacity: tip2In,
            transform: `translateY(${interpolate(tip2In, [0, 1], [36, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 20,
                background: "rgba(56, 189, 248, 0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <WifiOff size={36} color="#38BDF8" />
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 900, color: "#F8FAFC" }}>
                2. Matikan Auto-Connect Wi-Fi
              </div>
              <div style={{ fontSize: 22, color: "#94A3B8", fontWeight: 600 }}>
                Cegah HP nyambung otomatis ke hotspot palsu
              </div>
            </div>
          </div>

          {/* Toggle Switch ON -> OFF */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 84,
                height: 44,
                borderRadius: 99,
                background: autoConnectOff > 0.5 ? "#334155" : "#F43F5E",
                padding: 4,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  transform: `translateX(${interpolate(autoConnectOff, [0, 1], [40, 0])}px)`,
                }}
              />
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
                color: autoConnectOff > 0.5 ? "#94A3B8" : "#FDA4AF",
              }}
            >
              {autoConnectOff > 0.5 ? "OFF" : "ON"}
            </span>
          </div>
        </div>

        {/* TIP 3 with Animated VPN ON Switch */}
        <div
          style={{
            ...CARD_BASE,
            padding: "26px 28px",
            border: "2px solid rgba(251, 191, 36, 0.48)",
            opacity: tip3In,
            transform: `translateY(${interpolate(tip3In, [0, 1], [36, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 20,
                background: "rgba(251, 191, 36, 0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Lock size={36} color="#FBBF24" />
            </div>
            <div>
              <div style={{ fontSize: 30, fontWeight: 900, color: "#F8FAFC" }}>
                3. Aktifkan VPN &amp; Cek HTTPS
              </div>
              <div style={{ fontSize: 22, color: "#94A3B8", fontWeight: 600 }}>
                Enkripsi jalur data kalau terpaksa pakai Wi-Fi umum
              </div>
            </div>
          </div>

          {/* Toggle Switch OFF -> ON */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 84,
                height: 44,
                borderRadius: 99,
                background: vpnOn > 0.5 ? "#10B981" : "#334155",
                padding: 4,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  transform: `translateX(${interpolate(vpnOn, [0, 1], [0, 40])}px)`,
                }}
              />
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 16,
                fontWeight: 800,
                color: vpnOn > 0.5 ? "#6EE7B7" : "#94A3B8",
              }}
            >
              {vpnOn > 0.5 ? "VPN ON" : "VPN OFF"}
            </span>
          </div>
        </div>
      </div>

      <PakGuruMascot pose="smile" mode="corner" />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6: CTA — Save-Worthy Cheat Sheet + Pak Guru Gayeng
 * ========================================================================== */
export const WifiCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 13, stiffness: 120 } });
  const pulse = 1 + Math.sin(frame / 7) * 0.03;

  return (
    <AbsoluteFill style={SAFE_CONTAINER}>
      <SfxCue name="ding" from={10} volume={0.28} />

      <div
        style={{
          width: 920,
          ...CARD_BASE,
          padding: "34px 36px",
          border: "2.5px solid rgba(52, 211, 153, 0.6)",
          background:
            "linear-gradient(180deg, rgba(13, 30, 44, 0.96) 0%, rgba(10, 20, 32, 0.98) 100%)",
          opacity: cardIn,
          transform: `scale(${interpolate(cardIn, [0, 1], [0.9, 1])})`,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <PillBadge
            text="📌 CONTEKAN ANTI-SADAP WI-FI"
            color="#6EE7B7"
            bg="rgba(52, 211, 153, 0.16)"
            border="rgba(52, 211, 153, 0.5)"
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 800,
              color: "#FBBF24",
            }}
          >
            SCREENSHOT!
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            {
              icon: <AlertTriangle size={28} color="#FB7185" />,
              label: "Waspada Evil Twin",
              desc: "Hindari Wi-Fi gratis tanpa password yang namanya mirip.",
            },
            {
              icon: <Signal size={28} color="#34D399" />,
              label: "M-Banking = Kuota Sendiri",
              desc: "Selalu matikan Wi-Fi saat transaksi & cek OTP.",
            },
            {
              icon: <Lock size={28} color="#38BDF8" />,
              label: "Auto-Connect OFF + VPN ON",
              desc: "Pastikan ikon gembok HTTPS selalu aktif.",
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 20px",
                borderRadius: 18,
                background: "rgba(30, 41, 59, 0.62)",
                border: "1px solid rgba(148,163,184,0.18)",
              }}
            >
              {item.icon}
              <div>
                <div style={{ fontSize: 26, fontWeight: 900, color: "#F8FAFC" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 21, color: "#CBD5E1", fontWeight: 600 }}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Share & Follow Button */}
        <div
          style={{
            marginTop: 6,
            padding: "20px 28px",
            borderRadius: 20,
            background: "linear-gradient(90deg, #10B981, #0EA5E9)",
            textAlign: "center",
            fontSize: 28,
            fontWeight: 900,
            color: "#06121A",
            transform: `scale(${pulse})`,
          }}
        >
          💾 SIMPAN &amp; SHARE KE TEMAN NONGKRONG!
        </div>
      </div>

      <PakGuruMascot pose="cta" mode="corner" />
    </AbsoluteFill>
  );
};
