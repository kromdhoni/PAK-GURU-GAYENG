import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertTriangle,
  ArrowUpFromLine,
  BrickWall,
  CheckCircle2,
  Gauge,
  Loader2,
  Radio,
  Router,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Wifi,
  WifiLow,
  Zap,
} from "lucide-react";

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
        padding: "12px 28px",
        borderRadius: 999,
        background: `${color}1F`,
        border: `1.5px solid ${color}80`,
        color,
        fontSize: 27,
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
export const WifiHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const phoneSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  // Signal drops from 4 bars -> 1 bar
  const barsActive =
    frame < 35 ? 4 : frame < 55 ? 3 : frame < 75 ? 2 : 1;
  const isCritical = barsActive === 1;
  const spinDeg = (frame * 10) % 360;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "170px 64px 420px",
        gap: 40,
      }}
    >
      <StepBadge label="PAK GURU GAYENG • TJKT" color="#38BDF8" />

      <div
        style={{
          transform: `translateY(${interpolate(titleSpring, [0, 1], [50, 0])}px)`,
          opacity: titleSpring,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: -2,
          }}
        >
          KENAPA WI-FI DI
        </div>
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: -2,
            background: "linear-gradient(90deg, #F43F5E, #F59E0B, #FACC15)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          POJOK KAMAR
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: "#F8FAFC",
            marginTop: 8,
          }}
        >
          SELALU LEMOT? 📶
        </div>
      </div>

      {/* Smartphone Signal Drop Card */}
      <div
        style={{
          transform: `scale(${phoneSpring})`,
          width: "100%",
          padding: "36px 38px",
          borderRadius: 34,
          background: "rgba(15, 23, 42, 0.92)",
          border: `2px solid ${isCritical ? "#F43F5E" : "rgba(56,189,248,0.4)"}`,
          boxShadow: isCritical
            ? "0 0 50px rgba(244, 63, 94, 0.3)"
            : "0 20px 50px rgba(0, 0, 0, 0.4)",
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {/* Top Phone Status Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Smartphone size={36} color="#94A3B8" />
            <span style={{ fontSize: 30, fontWeight: 800, color: "#E2E8F0" }}>
              Wi-Fi Pojok Kamar
            </span>
          </div>

          {/* 4 Signal Bars */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
            {[22, 34, 46, 58].map((h, i) => {
              const on = i < barsActive;
              const barColor = isCritical
                ? "#F43F5E"
                : barsActive === 2
                  ? "#F59E0B"
                  : "#34D399";
              return (
                <div
                  key={h}
                  style={{
                    width: 14,
                    height: h,
                    borderRadius: 5,
                    backgroundColor: on ? barColor : "rgba(255,255,255,0.12)",
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Buffering State */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            padding: "24px",
            borderRadius: 22,
            background: isCritical
              ? "rgba(244, 63, 94, 0.14)"
              : "rgba(56, 189, 248, 0.1)",
          }}
        >
          <div style={{ transform: `rotate(${spinDeg}deg)`, display: "flex" }}>
            <Loader2 size={46} color={isCritical ? "#FB7185" : "#38BDF8"} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: isCritical ? "#FDA4AF" : "#E0F2FE",
              }}
            >
              {isCritical ? "Sinyal 1 Bar — Buffering..." : "Memuat video..."}
            </span>
            <span style={{ fontSize: 24, color: "#94A3B8" }}>
              {isCritical ? "Ping: 420 ms • 0.8 Mbps" : "Ping: 24 ms • 65 Mbps"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 2: WALLS & OBSTACLES ---------------- */
export const WifiWallsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wallSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const wavePhase = (frame % 45) / 45;
  const dbm = Math.round(
    interpolate(frame, [20, 120], [-35, -84], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "170px 56px 420px",
        gap: 38,
      }}
    >
      <StepBadge label="PENYEBAB 01 • PENGHALANG FISIK" color="#F43F5E" />

      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 60, fontWeight: 900, letterSpacing: -1.5 }}>
          Gelombang Diserap Tembok
        </div>
        <div style={{ fontSize: 30, color: "#94A3B8", marginTop: 8 }}>
          Beton, kaca, &amp; lemari melemahkan sinyal radio
        </div>
      </div>

      {/* Router -> Wall -> Phone Diagram */}
      <div
        style={{
          width: "100%",
          padding: "44px 28px",
          borderRadius: 32,
          background: "rgba(15, 23, 42, 0.9)",
          border: "1.5px solid rgba(255,255,255,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Router Left */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: 136,
              height: 136,
              borderRadius: 32,
              background: "rgba(56, 189, 248, 0.18)",
              border: "3px solid #38BDF8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Router size={64} color="#38BDF8" />
          </div>
          <span style={{ fontSize: 28, fontWeight: 800 }}>Router</span>
          <span style={{ fontSize: 22, color: "#34D399", fontWeight: 700 }}>
            KUAT
          </span>
        </div>

        {/* Strong Waves Left of Wall */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            opacity: 0.4 + Math.sin(wavePhase * Math.PI) * 0.6,
          }}
        >
          <Wifi size={56} color="#38BDF8" style={{ transform: "rotate(90deg)" }} />
          <Wifi size={72} color="#38BDF8" style={{ transform: "rotate(90deg)" }} />
        </div>

        {/* Thick Concrete Wall in Center */}
        <div
          style={{
            transform: `scaleY(${wallSpring})`,
            width: 112,
            height: 260,
            borderRadius: 20,
            background: "linear-gradient(180deg, #475569, #334155)",
            border: "3px solid #F43F5E",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            zIndex: 3,
          }}
        >
          <BrickWall size={48} color="#FDA4AF" />
          <span
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: "#FFE4E6",
              textAlign: "center",
              lineHeight: 1.15,
            }}
          >
            TEMBOK BETON
          </span>
        </div>

        {/* Weak Wave Right of Wall */}
        <div
          style={{
            opacity: 0.35 + Math.sin(wavePhase * Math.PI) * 0.35,
          }}
        >
          <WifiLow size={46} color="#F43F5E" style={{ transform: "rotate(90deg)" }} />
        </div>

        {/* Phone Right */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: 136,
              height: 136,
              borderRadius: 32,
              background: "rgba(244, 63, 94, 0.16)",
              border: "3px solid #F43F5E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Smartphone size={64} color="#FB7185" />
          </div>
          <span style={{ fontSize: 28, fontWeight: 800 }}>HP Kamu</span>
          <span style={{ fontSize: 22, color: "#FB7185", fontWeight: 700 }}>
            LEMAH
          </span>
        </div>
      </div>

      {/* Signal Meter */}
      <div
        style={{
          width: "100%",
          padding: "24px 32px",
          borderRadius: 24,
          background: "rgba(244, 63, 94, 0.12)",
          border: "1.5px solid rgba(244, 63, 94, 0.45)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <AlertTriangle size={36} color="#FB7185" />
          <span style={{ fontSize: 28, fontWeight: 800 }}>
            Kekuatan Sinyal (RSSI)
          </span>
        </div>
        <span
          style={{
            fontSize: 40,
            fontWeight: 900,
            color: "#FDA4AF",
            fontFamily: "Consolas, monospace",
          }}
        >
          {dbm} dBm
        </span>
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: 5 GHz vs 2.4 GHz ---------------- */
export const WifiBandsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card5Spring = spring({
    frame: frame - 35,
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const card24Spring = spring({
    frame: frame - 155,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const bar = (value: number, color: string, label: string, delay: number) => {
    const w = interpolate(frame, [delay, delay + 28], [0, value], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            fontWeight: 700,
            color: "#CBD5E1",
          }}
        >
          <span>{label}</span>
          <span style={{ color }}>{value}%</span>
        </div>
        <div
          style={{
            width: "100%",
            height: 16,
            borderRadius: 99,
            background: "rgba(255,255,255,0.1)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${w}%`,
              height: "100%",
              borderRadius: 99,
              backgroundColor: color,
            }}
          />
        </div>
      </div>
    );
  };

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
      }}
    >
      <StepBadge label="PENYEBAB 02 • FREKUENSI WI-FI" color="#A855F7" />

      <div style={{ fontSize: 60, fontWeight: 900, textAlign: "center" }}>
        5 GHz vs 2.4 GHz
      </div>

      {/* 5 GHz Card */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.25, card5Spring),
          transform: `translateY(${interpolate(card5Spring, [0, 1], [40, 0])}px)`,
          padding: "30px 34px",
          borderRadius: 30,
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid #A855F7",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Zap size={42} color="#C084FC" />
            <span style={{ fontSize: 42, fontWeight: 900, color: "#E9D5FF" }}>
              Wi-Fi 5 GHz
            </span>
          </div>
          <span
            style={{
              padding: "8px 18px",
              borderRadius: 12,
              background: "rgba(168,85,247,0.22)",
              color: "#D8B4FE",
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            SUPER KENCANG
          </span>
        </div>
        {bar(95, "#C084FC", "Kecepatan Internet", 50)}
        {bar(35, "#F43F5E", "Daya Tembus Tembok", 65)}
      </div>

      {/* 2.4 GHz Card */}
      <div
        style={{
          width: "100%",
          opacity: Math.max(0.25, card24Spring),
          transform: `translateY(${interpolate(card24Spring, [0, 1], [40, 0])}px)`,
          padding: "30px 34px",
          borderRadius: 30,
          background: "rgba(15, 23, 42, 0.92)",
          border: "2px solid #F59E0B",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Radio size={42} color="#FBBF24" />
            <span style={{ fontSize: 42, fontWeight: 900, color: "#FEF3C7" }}>
              Wi-Fi 2.4 GHz
            </span>
          </div>
          <span
            style={{
              padding: "8px 18px",
              borderRadius: 12,
              background: "rgba(245,158,11,0.22)",
              color: "#FCD34D",
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            JANGKAUAN JAUH
          </span>
        </div>
        {bar(55, "#FBBF24", "Kecepatan Internet", 170)}
        {bar(90, "#34D399", "Daya Tembus Tembok", 185)}
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: SOLUTIONS ---------------- */
export const WifiTipsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tips = [
    {
      icon: ArrowUpFromLine,
      title: "Posisi Tengah & Tinggi",
      desc: "Taruh router di ruang terbuka agar sinyal menyebar rata",
      color: "#38BDF8",
      delay: 18,
    },
    {
      icon: ShieldAlert,
      title: "Jangan di Balik Lemari",
      desc: "Hindari sudut sempit, besi, atau dekat kaca tebal",
      color: "#F59E0B",
      delay: 75,
    },
    {
      icon: Wifi,
      title: "Access Point / Mesh Wi-Fi",
      desc: "Solusi paling ampuh untuk rumah bertingkat & kamar pojok",
      color: "#34D399",
      delay: 135,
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
        padding: "165px 60px 420px",
        gap: 34,
      }}
    >
      <StepBadge label="SOLUSI DARI LAB TJKT" color="#34D399" />

      <div style={{ fontSize: 60, fontWeight: 900, textAlign: "center" }}>
        3 Cara Biar Makin Ngebut!
      </div>

      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {tips.map((tip, i) => {
          const s = spring({
            frame: frame - tip.delay,
            fps,
            config: { damping: 13, stiffness: 150 },
          });
          const Icon = tip.icon;
          return (
            <div
              key={tip.title}
              style={{
                opacity: s,
                transform: `translateX(${interpolate(s, [0, 1], [-70, 0])}px)`,
                padding: "28px 32px",
                borderRadius: 28,
                background: "rgba(15, 23, 42, 0.92)",
                border: `1.5px solid ${tip.color}70`,
                display: "flex",
                alignItems: "center",
                gap: 26,
              }}
            >
              <div
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: 22,
                  background: `${tip.color}22`,
                  border: `1.5px solid ${tip.color}66`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={40} color={tip.color} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ fontSize: 34, fontWeight: 900 }}>
                  {i + 1}. {tip.title}
                </div>
                <div style={{ fontSize: 25, color: "#94A3B8", lineHeight: 1.25 }}>
                  {tip.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: CTA PAK GURU GAYENG ---------------- */
export const WifiCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const speedSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 150 },
  });
  const brandSpring = spring({
    frame: frame - 75,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const speedVal = Math.round(
    interpolate(frame, [10, 55], [1, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "170px 64px 420px",
        gap: 40,
      }}
    >
      <StepBadge label="SINYAL FULL BAR ⚡" color="#34D399" />

      {/* Speed Boost Card */}
      <div
        style={{
          transform: `scale(${speedSpring})`,
          width: "100%",
          padding: "40px 36px",
          borderRadius: 34,
          background: "rgba(16, 185, 129, 0.14)",
          border: "2.5px solid #34D399",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <Gauge size={84} color="#34D399" />
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            color: "#6EE7B7",
            fontFamily: "Consolas, monospace",
            lineHeight: 1,
          }}
        >
          {speedVal} Mbps
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "#CBD5E1" }}>
          Anti Buffering di Pojok Kamar!
        </div>
      </div>

      {/* Pak Guru Gayeng Brand CTA */}
      <div
        style={{
          transform: `scale(${brandSpring})`,
          opacity: brandSpring,
          width: "100%",
          padding: "34px 36px",
          borderRadius: 32,
          background: "linear-gradient(135deg, rgba(56,189,248,0.2), rgba(168,85,247,0.22))",
          border: "2px solid rgba(56, 189, 248, 0.65)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Sparkles size={36} color="#FACC15" />
          <span style={{ fontSize: 28, fontWeight: 800, color: "#FDE047" }}>
            FOLLOW TIKTOK
          </span>
        </div>
        <div
          style={{
            fontSize: 56,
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
            fontSize: 28,
            fontWeight: 700,
            color: "#BAE6FD",
          }}
        >
          <CheckCircle2 size={30} color="#34D399" />
          Belajar Jaringan &amp; Teknologi Seru!
        </div>
      </div>
    </div>
  );
};
