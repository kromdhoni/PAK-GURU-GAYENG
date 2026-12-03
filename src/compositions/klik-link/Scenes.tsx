import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BookOpen,
  CheckCircle2,
  FileCode2,
  Globe,
  Image as ImageIcon,
  Lock,
  MousePointerClick,
  Play,
  Router,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wifi,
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
        border: `1.5px solid ${color}77`,
        color,
        fontSize: 28,
        fontWeight: 800,
        letterSpacing: 2,
        textTransform: "uppercase",
      }}
    >
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: color,
          boxShadow: `0 0 14px ${color}`,
        }}
      />
      {label}
    </div>
  );
};

/* ---------------- SCENE 1: HOOK ---------------- */
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const cardSpring = spring({
    frame: frame - 22,
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  // Animated cursor moves to link and clicks at frame 55
  const cursorX = interpolate(frame, [28, 52], [220, 40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [28, 52], [140, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickPulse =
    frame >= 54
      ? interpolate(frame, [54, 80], [0, 1], { extrapolateRight: "clamp" })
      : 0;

  const timerVal = interpolate(frame, [54, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "180px 64px 420px",
        gap: 44,
      }}
    >
      <StepBadge label="GURU TJKT • EXPLAINER" color="#38BDF8" />

      <div
        style={{
          transform: `translateY(${interpolate(titleSpring, [0, 1], [50, 0])}px)`,
          opacity: titleSpring,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: -2,
          }}
        >
          APA YANG TERJADI
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: -2,
            background: "linear-gradient(90deg, #38BDF8, #818CF8, #34D399)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          DALAM 1 DETIK
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            color: "#CBD5E1",
            marginTop: 14,
          }}
        >
          Saat Kamu Klik Sebuah Link?
        </div>
      </div>

      {/* Browser Link Click Box */}
      <div
        style={{
          position: "relative",
          transform: `scale(${cardSpring})`,
          width: "100%",
          padding: "36px 34px",
          borderRadius: 32,
          background: "rgba(15, 23, 42, 0.85)",
          border: `2px solid ${frame >= 54 ? "#38BDF8" : "rgba(255,255,255,0.14)"}`,
          boxShadow:
            frame >= 54
              ? "0 0 60px rgba(56, 189, 248, 0.35)"
              : "0 20px 50px rgba(0,0,0,0.4)",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Browser dots */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#EF4444" }} />
          <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#F59E0B" }} />
          <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#10B981" }} />
          <span style={{ marginLeft: 12, fontSize: 24, color: "#64748B", fontWeight: 600 }}>
            Browser
          </span>
        </div>

        {/* URL bar */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "24px 28px",
            borderRadius: 20,
            background: "rgba(30, 41, 59, 0.9)",
            border: "1px solid rgba(56, 189, 248, 0.45)",
          }}
        >
          <Globe size={38} color="#38BDF8" />
          <span
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: "#E0F2FE",
              fontFamily: "Consolas, monospace",
            }}
          >
            https://belajar-tjkt.id
          </span>

          {/* Ripple on click */}
          {clickPulse > 0 && (
            <div
              style={{
                position: "absolute",
                right: 72,
                top: "50%",
                width: 90,
                height: 90,
                marginTop: -45,
                borderRadius: "50%",
                border: "4px solid #38BDF8",
                transform: `scale(${0.4 + clickPulse * 2.1})`,
                opacity: 1 - clickPulse,
              }}
            />
          )}

          {/* Cursor */}
          <div
            style={{
              position: "absolute",
              right: 80 - cursorX,
              top: 32 + cursorY,
              transform: frame >= 53 && frame <= 59 ? "scale(0.82)" : "scale(1)",
            }}
          >
            <MousePointerClick size={64} color="#FACC15" fill="#FACC15" />
          </div>
        </div>

        {/* Digital Timer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 24px",
            borderRadius: 18,
            background: "rgba(56, 189, 248, 0.08)",
          }}
        >
          <span style={{ fontSize: 28, color: "#94A3B8", fontWeight: 700 }}>
            WAKTU PROSES
          </span>
          <span
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: "#38BDF8",
              fontFamily: "Consolas, monospace",
            }}
          >
            {timerVal.toFixed(2)}s
          </span>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 2: DNS LOOKUP ---------------- */
export const DnsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const packetProgress = interpolate(frame, [20, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ipReveal = spring({
    frame: frame - 135,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  const nodes = [
    { icon: Smartphone, label: "HP Kamu", sub: "Request", color: "#38BDF8" },
    { icon: Router, label: "Router", sub: "Gateway", color: "#818CF8" },
    { icon: BookOpen, label: "DNS Server", sub: "Buku Telepon", color: "#F59E0B" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "170px 60px 420px",
        gap: 44,
      }}
    >
      <StepBadge label="STEP 01 • DNS LOOKUP" color="#F59E0B" />

      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: -1.5 }}>
          Mencari Alamat IP
        </div>
        <div style={{ fontSize: 32, color: "#94A3B8", marginTop: 8 }}>
          DNS = Buku Teleponnya Internet
        </div>
      </div>

      {/* Network Nodes Flow */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 10px",
        }}
      >
        {/* Connecting Line */}
        <div
          style={{
            position: "absolute",
            left: 120,
            right: 120,
            top: "44%",
            height: 6,
            background: "rgba(255,255,255,0.12)",
            borderRadius: 99,
          }}
        >
          <div
            style={{
              width: `${packetProgress * 100}%`,
              height: "100%",
              background: "linear-gradient(90deg, #38BDF8, #F59E0B)",
              borderRadius: 99,
              boxShadow: "0 0 20px #F59E0B",
            }}
          />
          {/* Traveling Packet Dot */}
          <div
            style={{
              position: "absolute",
              left: `${packetProgress * 100}%`,
              top: -11,
              width: 28,
              height: 28,
              marginLeft: -14,
              borderRadius: "50%",
              background: "#FACC15",
              boxShadow: "0 0 24px #FACC15",
            }}
          />
        </div>

        {nodes.map((node, i) => {
          const s = spring({
            frame: frame - i * 14,
            fps,
            config: { damping: 13, stiffness: 150 },
          });
          const Icon = node.icon;
          const active = packetProgress >= i * 0.45;
          return (
            <div
              key={node.label}
              style={{
                position: "relative",
                zIndex: 2,
                transform: `scale(${s})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                width: 240,
              }}
            >
              <div
                style={{
                  width: 144,
                  height: 144,
                  borderRadius: 36,
                  background: active ? `${node.color}26` : "rgba(15,23,42,0.9)",
                  border: `3px solid ${active ? node.color : "rgba(255,255,255,0.15)"}`,
                  boxShadow: active ? `0 0 40px ${node.color}55` : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={64} color={active ? node.color : "#64748B"} />
              </div>
              <div style={{ fontSize: 30, fontWeight: 800 }}>{node.label}</div>
              <div style={{ fontSize: 22, color: "#94A3B8" }}>{node.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Domain -> IP Translation Card */}
      <div
        style={{
          width: "100%",
          padding: "36px 34px",
          borderRadius: 30,
          background: "rgba(15, 23, 42, 0.88)",
          border: "1.5px solid rgba(245, 158, 11, 0.45)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            fontSize: 38,
            fontWeight: 800,
            color: "#E2E8F0",
            fontFamily: "Consolas, monospace",
          }}
        >
          belajar-tjkt.id
        </div>
        <div style={{ fontSize: 36, color: "#F59E0B", fontWeight: 900 }}>↓</div>
        <div
          style={{
            transform: `scale(${0.75 + ipReveal * 0.25})`,
            opacity: Math.max(0.25, ipReveal),
            padding: "16px 40px",
            borderRadius: 20,
            background: "rgba(245, 158, 11, 0.16)",
            border: "2px solid #F59E0B",
            fontSize: 48,
            fontWeight: 900,
            color: "#FCD34D",
            fontFamily: "Consolas, monospace",
            letterSpacing: 2,
          }}
        >
          104.18.21.42
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: HTTPS & ROUTING ---------------- */
export const HttpsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lockScale = spring({
    frame: frame - 18,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  const isEncrypted = frame > 60;
  const hopsProgress = interpolate(frame, [80, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const distanceKm = Math.round(hopsProgress * 12400);

  const hops = ["ISP Lokal", "Jakarta", "Singapura", "Data Center"];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "170px 60px 420px",
        gap: 40,
      }}
    >
      <StepBadge label="STEP 02 • HTTPS & ROUTING" color="#34D399" />

      {/* Shield + Lock */}
      <div
        style={{
          transform: `scale(${lockScale})`,
          display: "flex",
          alignItems: "center",
          gap: 28,
          padding: "30px 44px",
          borderRadius: 32,
          background: "rgba(16, 185, 129, 0.14)",
          border: "2px solid #34D399",
          boxShadow: "0 0 50px rgba(52, 211, 153, 0.3)",
        }}
      >
        <ShieldCheck size={84} color="#34D399" />
        <div>
          <div style={{ fontSize: 48, fontWeight: 900, color: "#6EE7B7" }}>
            HTTPS AMAN
          </div>
          <div style={{ fontSize: 28, color: "#CBD5E1" }}>
            Data dienkripsi sebelum dikirim
          </div>
        </div>
      </div>

      {/* Plaintext -> Cipher */}
      <div
        style={{
          width: "100%",
          padding: "26px 32px",
          borderRadius: 24,
          background: "rgba(15, 23, 42, 0.9)",
          border: "1px solid rgba(255,255,255,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Lock size={38} color={isEncrypted ? "#34D399" : "#94A3B8"} />
          <span
            style={{
              fontSize: 32,
              fontFamily: "Consolas, monospace",
              fontWeight: 700,
              color: isEncrypted ? "#34D399" : "#F8FAFC",
            }}
          >
            {isEncrypted ? "9X#k2!mQ8@vL7$pZ" : "GET /halaman-utama"}
          </span>
        </div>
        <span
          style={{
            padding: "8px 18px",
            borderRadius: 12,
            background: isEncrypted
              ? "rgba(52, 211, 153, 0.2)"
              : "rgba(148, 163, 184, 0.2)",
            color: isEncrypted ? "#6EE7B7" : "#CBD5E1",
            fontSize: 22,
            fontWeight: 800,
          }}
        >
          {isEncrypted ? "TERENKRIPSI" : "RAW"}
        </span>
      </div>

      {/* Multi-hop Router Journey */}
      <div
        style={{
          width: "100%",
          padding: "32px 28px",
          borderRadius: 28,
          background: "rgba(15, 23, 42, 0.85)",
          border: "1px solid rgba(56, 189, 248, 0.3)",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 26, color: "#94A3B8", fontWeight: 700 }}>
            MELOMPAT ANTAR ROUTER
          </span>
          <span
            style={{
              fontSize: 38,
              fontWeight: 900,
              color: "#38BDF8",
              fontFamily: "Consolas, monospace",
            }}
          >
            {distanceKm.toLocaleString("id-ID")} km
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
          }}
        >
          {hops.map((hop, idx) => {
            const reached = hopsProgress >= idx / (hops.length - 1);
            return (
              <div
                key={hop}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                  padding: "20px 10px",
                  borderRadius: 20,
                  background: reached
                    ? "rgba(52, 211, 153, 0.16)"
                    : "rgba(255,255,255,0.04)",
                  border: `1.5px solid ${reached ? "#34D399" : "rgba(255,255,255,0.1)"}`,
                }}
              >
                <Wifi size={36} color={reached ? "#34D399" : "#475569"} />
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: reached ? "#F8FAFC" : "#64748B",
                    textAlign: "center",
                  }}
                >
                  {hop}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: SERVER & PACKETS ---------------- */
export const ServerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const serverSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const packets = [
    { icon: FileCode2, label: "Paket HTML & Teks", color: "#38BDF8", delay: 28 },
    { icon: ImageIcon, label: "Paket Gambar", color: "#A855F7", delay: 52 },
    { icon: Play, label: "Paket Video", color: "#F43F5E", delay: 76 },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "170px 64px 420px",
        gap: 38,
      }}
    >
      <StepBadge label="STEP 03 • RESPON SERVER" color="#A855F7" />

      {/* Server Box */}
      <div
        style={{
          transform: `scale(${serverSpring})`,
          width: "100%",
          padding: "30px 36px",
          borderRadius: 30,
          background: "rgba(168, 85, 247, 0.15)",
          border: "2px solid #A855F7",
          boxShadow: "0 0 50px rgba(168, 85, 247, 0.3)",
          display: "flex",
          alignItems: "center",
          gap: 28,
        }}
      >
        <Server size={76} color="#C084FC" />
        <div>
          <div style={{ fontSize: 44, fontWeight: 900 }}>SERVER TUJUAN</div>
          <div style={{ fontSize: 26, color: "#CBD5E1" }}>
            Memecah data jadi ratusan paket kecil
          </div>
        </div>
      </div>

      {/* Animated Packet Stream */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {packets.map((pkt) => {
          const s = spring({
            frame: frame - pkt.delay,
            fps,
            config: { damping: 12, stiffness: 160 },
          });
          const travel = ((frame - pkt.delay) * 14) % 240;
          const Icon = pkt.icon;

          return (
            <div
              key={pkt.label}
              style={{
                opacity: s,
                transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
                padding: "24px 30px",
                borderRadius: 24,
                background: "rgba(15, 23, 42, 0.9)",
                border: `1.5px solid ${pkt.color}66`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 18,
                    background: `${pkt.color}22`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={36} color={pkt.color} />
                </div>
                <span style={{ fontSize: 34, fontWeight: 800 }}>
                  {pkt.label}
                </span>
              </div>

              {/* Moving mini packet bars */}
              <div
                style={{
                  position: "relative",
                  width: 140,
                  height: 16,
                  borderRadius: 99,
                  background: "rgba(255,255,255,0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: travel - 60,
                    width: 54,
                    height: "100%",
                    borderRadius: 99,
                    background: pkt.color,
                    boxShadow: `0 0 16px ${pkt.color}`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Destination Smartphone indicator */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "16px 32px",
          borderRadius: 999,
          background: "rgba(56, 189, 248, 0.14)",
          border: "1px solid rgba(56, 189, 248, 0.4)",
          color: "#7DD3FC",
          fontSize: 28,
          fontWeight: 800,
        }}
      >
        <Smartphone size={32} />
        Meluncur Balik ke HP Kamu →
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: RENDER & CTA ---------------- */
export const RenderScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const part1 = spring({ frame: frame - 10, fps, config: { damping: 14 } });
  const part2 = spring({ frame: frame - 32, fps, config: { damping: 14 } });
  const part3 = spring({ frame: frame - 54, fps, config: { damping: 14 } });
  const badgePop = spring({
    frame: frame - 105,
    fps,
    config: { damping: 11, stiffness: 170 },
  });
  const ctaSpring = spring({
    frame: frame - 210,
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "170px 64px 420px",
        gap: 34,
      }}
    >
      <StepBadge label="STEP 04 • BROWSER RENDER" color="#38BDF8" />

      {/* Phone UI assembling */}
      <div
        style={{
          width: 540,
          padding: 28,
          borderRadius: 42,
          background: "rgba(15, 23, 42, 0.92)",
          border: "3px solid rgba(56, 189, 248, 0.55)",
          boxShadow: "0 24px 70px rgba(56, 189, 248, 0.25)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* Top Navbar */}
        <div
          style={{
            opacity: part1,
            transform: `translateY(${interpolate(part1, [0, 1], [-24, 0])}px)`,
            height: 54,
            borderRadius: 16,
            background: "linear-gradient(90deg, #38BDF8, #818CF8)",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            fontWeight: 900,
            fontSize: 24,
            color: "#050814",
          }}
        >
          belajar-tjkt.id ✓
        </div>

        {/* Hero Image Block */}
        <div
          style={{
            opacity: part2,
            transform: `scale(${0.85 + part2 * 0.15})`,
            height: 180,
            borderRadius: 22,
            background:
              "linear-gradient(135deg, rgba(168,85,247,0.35), rgba(56,189,248,0.35))",
            border: "1px solid rgba(255,255,255,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <Sparkles size={48} color="#FACC15" />
          <span style={{ fontSize: 34, fontWeight: 900 }}>Website Utuh!</span>
        </div>

        {/* Content lines */}
        <div
          style={{
            opacity: part3,
            transform: `translateY(${interpolate(part3, [0, 1], [24, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ height: 20, width: "90%", borderRadius: 10, background: "rgba(255,255,255,0.2)" }} />
          <div style={{ height: 20, width: "70%", borderRadius: 10, background: "rgba(255,255,255,0.12)" }} />
        </div>
      </div>

      {/* < 1 Second Highlight */}
      <div
        style={{
          transform: `scale(${badgePop})`,
          opacity: badgePop,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "18px 36px",
          borderRadius: 24,
          background: "linear-gradient(90deg, #0EA5E9, #10B981)",
          color: "#04101A",
          fontSize: 38,
          fontWeight: 900,
          boxShadow: "0 14px 40px rgba(16, 185, 129, 0.4)",
        }}
      >
        <Zap size={40} fill="#04101A" />
        SEMUA &lt; 1 DETIK!
      </div>

      {/* Guru TJKT Follow CTA */}
      <div
        style={{
          opacity: ctaSpring,
          transform: `translateY(${interpolate(ctaSpring, [0, 1], [30, 0])}px)`,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "20px 34px",
          borderRadius: 24,
          background: "rgba(255, 255, 255, 0.08)",
          border: "1.5px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <CheckCircle2 size={40} color="#34D399" />
        <span style={{ fontSize: 30, fontWeight: 800, color: "#F8FAFC" }}>
          Follow untuk Ilmu TJKT &amp; Tech!
        </span>
      </div>
    </div>
  );
};
