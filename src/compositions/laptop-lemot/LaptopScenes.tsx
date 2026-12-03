import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Bookmark,
  CheckCircle2,
  Cpu,
  FolderOpen,
  Gauge,
  Laptop,
  RefreshCw,
  Sliders,
  Sparkles,
  Terminal,
  Trash2,
  Zap,
} from "lucide-react";
import { PakGuruMascot } from "../../components/PakGuruMascot";

const EMERALD = "#34D399";
const MINT = "#6EE7B7";
const SURFACE = "#121D19";
const TEXT_MAIN = "#F1F5F9";
const TEXT_MUTED = "#9CB3A8";
const CORAL = "#FB7185";

const PillBadge: React.FC<{ label: string; color?: string }> = ({
  label,
  color = EMERALD,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });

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
        fontSize: 25,
        fontWeight: 800,
        letterSpacing: 1.5,
        textTransform: "uppercase",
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

/* Tactile Eye-Friendly 3D Keycap */
const KeyCap: React.FC<{ label: string; pressed?: boolean; wide?: boolean }> = ({
  label,
  pressed = false,
  wide = false,
}) => (
  <div
    style={{
      minWidth: wide ? 156 : 112,
      padding: "20px 24px",
      borderRadius: 20,
      background: pressed
        ? "linear-gradient(180deg, #34D399, #10B981)"
        : "#1A2923",
      border: `2px solid ${pressed ? MINT : "rgba(110,231,183,0.28)"}`,
      boxShadow: pressed
        ? "0 4px 0 #065F46"
        : "0 10px 0 #0B1411",
      transform: pressed ? "translateY(6px)" : "translateY(0)",
      color: pressed ? "#052016" : TEXT_MAIN,
      fontSize: 34,
      fontWeight: 900,
      textAlign: "center",
      fontFamily: "Consolas, monospace",
    }}
  >
    {label}
  </div>
);

/* ---------------- SCENE 1: HOOK ---------------- */
export const LaptopHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const cardSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const cpuVal = Math.round(
    interpolate(frame, [20, 95], [64, 99], {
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
        padding: "160px 60px 405px",
        gap: 28,
      }}
    >
      <PillBadge label="TIPS TECH #01 • PAK GURU GAYENG" color={EMERALD} />

      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [36, 0])}px)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.08, color: TEXT_MAIN }}>
          LAPTOP LEMOT?
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.1,
            color: MINT,
          }}
        >
          3 TRIK CEPAT
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, color: TEXT_MUTED, marginTop: 8 }}>
          Tanpa Install Aplikasi Tambahan
        </div>
      </div>

      {/* Calm CPU Load Meter Card */}
      <div
        style={{
          transform: `scale(${cardSpring})`,
          width: "100%",
          padding: "28px 34px",
          borderRadius: 28,
          background: SURFACE,
          border: "1.5px solid rgba(251, 113, 133, 0.4)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Cpu size={36} color={CORAL} />
            <span style={{ fontSize: 30, fontWeight: 800, color: TEXT_MAIN }}>
              Beban CPU &amp; RAM
            </span>
          </div>
          <span
            style={{
              fontSize: 40,
              fontWeight: 900,
              color: CORAL,
              fontFamily: "Consolas, monospace",
            }}
          >
            {cpuVal}%
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 18,
            borderRadius: 99,
            background: "rgba(255,255,255,0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${cpuVal}%`,
              height: "100%",
              borderRadius: 99,
              background: "linear-gradient(90deg, #F59E0B, #FB7185)",
            }}
          />
        </div>
      </div>

      <PakGuruMascot
        mode="hero"
        pose="curious"
        size={310}
        delayFrames={10}
        accentColor={EMERALD}
      />
    </div>
  );
};

/* ---------------- SCENE 2: TRIK #1 (WIN + CTRL + SHIFT + B) ---------------- */
export const Trick1DriverScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame: frame - 8, fps, config: { damping: 16 } });
  const isPressed = frame >= 70 && frame <= 170;
  const isRefreshed = frame > 155;

  // Soft calm shimmer sweep instead of harsh screen flash
  const shimmerX = interpolate(frame, [130, 175], [-260, 980], {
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
        padding: "165px 56px 410px",
        gap: 34,
        position: "relative",
      }}
    >
      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={148}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="TRIK 01 • REFRESH GRAFIK" color={EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 54, fontWeight: 900, color: TEXT_MAIN, lineHeight: 1.1 }}>
          Layar Freeze? Tekan 4 Tombol Ini
        </div>
      </div>

      {/* Keyboard Shortcut Block */}
      <div
        style={{
          width: "100%",
          transform: `scale(${cardSpring})`,
          padding: "36px 28px",
          borderRadius: 32,
          background: SURFACE,
          border: "1.5px solid rgba(110, 231, 183, 0.26)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: 16,
          }}
        >
          <KeyCap label="Win" pressed={isPressed} />
          <span style={{ fontSize: 32, color: TEXT_MUTED, fontWeight: 900 }}>+</span>
          <KeyCap label="Ctrl" pressed={isPressed} />
          <span style={{ fontSize: 32, color: TEXT_MUTED, fontWeight: 900 }}>+</span>
          <KeyCap label="Shift" pressed={isPressed} wide />
          <span style={{ fontSize: 32, color: TEXT_MUTED, fontWeight: 900 }}>+</span>
          <KeyCap label="B" pressed={isPressed} />
        </div>

        {/* Calm Mini Laptop Screen Preview */}
        <div
          style={{
            position: "relative",
            width: "100%",
            padding: "28px 32px",
            borderRadius: 24,
            background: isRefreshed
              ? "rgba(52, 211, 153, 0.14)"
              : "rgba(255, 255, 255, 0.04)",
            border: `1.5px solid ${isRefreshed ? EMERALD : "rgba(255,255,255,0.1)"}`,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
          }}
        >
          {/* Soft shimmer sweep */}
          {frame >= 130 && frame <= 178 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: shimmerX,
                width: 220,
                background:
                  "linear-gradient(90deg, transparent, rgba(110,231,183,0.35), transparent)",
              }}
            />
          )}

          {isRefreshed ? (
            <CheckCircle2 size={44} color={EMERALD} />
          ) : (
            <RefreshCw size={42} color={MINT} />
          )}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 32, fontWeight: 900, color: isRefreshed ? MINT : TEXT_MAIN }}>
              {isRefreshed ? "Driver Grafik Segar Lagi!" : "Refresh Driver GPU Instan"}
            </span>
            <span style={{ fontSize: 24, color: TEXT_MUTED }}>
              File &amp; aplikasi kerjamu tetap aman terbuka ✓
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 3: TRIK #2 (%temp%) ---------------- */
export const Trick2TempScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame: frame - 8, fps, config: { damping: 16 } });
  const typedText = "%temp%";
  const charsShown = Math.floor(
    interpolate(frame, [45, 90], [0, typedText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const cleanProgress = interpolate(frame, [160, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const remainingGb = (1.8 * (1 - cleanProgress)).toFixed(1);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "165px 56px 410px",
        gap: 32,
        position: "relative",
      }}
    >
      <PakGuruMascot
        mode="corner"
        pose="smile"
        size={148}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="TRIK 02 • BERSIHKAN SAMPAH" color={EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 54, fontWeight: 900, color: TEXT_MAIN, lineHeight: 1.1 }}>
          Hapus File Sampah Tersembunyi
        </div>
      </div>

      <div
        style={{
          width: "100%",
          transform: `scale(${cardSpring})`,
          padding: "32px 30px",
          borderRadius: 32,
          background: SURFACE,
          border: "1.5px solid rgba(110, 231, 183, 0.26)",
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        {/* Shortcut Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <KeyCap label="Win" pressed={frame >= 16 && frame <= 50} />
          <span style={{ fontSize: 32, color: TEXT_MUTED, fontWeight: 900 }}>+</span>
          <KeyCap label="R" pressed={frame >= 16 && frame <= 50} />
          <span style={{ fontSize: 28, color: MINT, fontWeight: 800, marginLeft: 12 }}>
            → Buka Run
          </span>
        </div>

        {/* Sleek Run Input Box */}
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 20,
            background: "#0B1411",
            border: `2px solid ${EMERALD}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Terminal size={36} color={EMERALD} />
            <span
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: MINT,
                fontFamily: "Consolas, monospace",
              }}
            >
              {typedText.slice(0, charsShown)}
              <span style={{ opacity: frame % 20 < 10 ? 1 : 0 }}>|</span>
            </span>
          </div>
          <span
            style={{
              padding: "10px 22px",
              borderRadius: 12,
              background: EMERALD,
              color: "#052016",
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            ENTER
          </span>
        </div>

        {/* Temp File Cleaner Bar */}
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 22,
            background: "rgba(52, 211, 153, 0.08)",
            border: "1px solid rgba(110, 231, 183, 0.2)",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {cleanProgress >= 0.95 ? (
                <FolderOpen size={34} color={EMERALD} />
              ) : (
                <Trash2 size={34} color={MINT} />
              )}
              <span style={{ fontSize: 28, fontWeight: 800, color: TEXT_MAIN }}>
                {cleanProgress >= 0.95 ? "Folder Temp Bersih!" : "Ctrl + A → Hapus Sampah"}
              </span>
            </div>
            <span
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: cleanProgress >= 0.95 ? EMERALD : "#FBBF24",
                fontFamily: "Consolas, monospace",
              }}
            >
              {remainingGb} GB
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: 14,
              borderRadius: 99,
              background: "rgba(255,255,255,0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${cleanProgress * 100}%`,
                height: "100%",
                borderRadius: 99,
                backgroundColor: EMERALD,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SCENE 4: TRIK #3 (STARTUP APPS) ---------------- */
export const Trick3StartupScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const apps = [
    { name: "Auto-Updater Berat", impact: "High Impact", offAt: 105 },
    { name: "Game Launcher", impact: "High Impact", offAt: 145 },
    { name: "Cloud Sync Background", impact: "Medium Impact", offAt: 185 },
  ];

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
      }}
    >
      <PakGuruMascot
        mode="corner"
        pose="explain"
        size={148}
        accentColor={EMERALD}
        style={{ position: "absolute", top: 150, right: 52, zIndex: 10 }}
      />

      <div style={{ alignSelf: "flex-start" }}>
        <PillBadge label="TRIK 03 • STARTUP APPS" color={EMERALD} />
      </div>

      <div style={{ alignSelf: "flex-start", maxWidth: 740 }}>
        <div style={{ fontSize: 52, fontWeight: 900, color: TEXT_MAIN, lineHeight: 1.1 }}>
          Matikan Aplikasi Startup Berat
        </div>
        <div style={{ fontSize: 28, color: MINT, fontWeight: 800, marginTop: 8 }}>
          Shortcut: Ctrl + Shift + Esc
        </div>
      </div>

      {/* Mini Task Manager Card */}
      <div
        style={{
          width: "100%",
          padding: "28px 28px",
          borderRadius: 32,
          background: SURFACE,
          border: "1.5px solid rgba(110, 231, 183, 0.26)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            paddingBottom: 14,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            fontSize: 26,
            fontWeight: 800,
            color: TEXT_MUTED,
          }}
        >
          <Sliders size={28} color={EMERALD} />
          Task Manager → Startup Apps
        </div>

        {apps.map((app, i) => {
          const rowSpring = spring({
            frame: frame - (16 + i * 16),
            fps,
            config: { damping: 16 },
          });
          const isOff = frame >= app.offAt;

          return (
            <div
              key={app.name}
              style={{
                opacity: rowSpring,
                padding: "22px 24px",
                borderRadius: 22,
                background: isOff
                  ? "rgba(52, 211, 153, 0.1)"
                  : "rgba(255, 255, 255, 0.04)",
                border: `1.5px solid ${isOff ? EMERALD : "rgba(255,255,255,0.1)"}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: 30, fontWeight: 800, color: TEXT_MAIN }}>
                  {app.name}
                </div>
                <div
                  style={{
                    fontSize: 22,
                    color: isOff ? MINT : CORAL,
                    fontWeight: 700,
                    marginTop: 4,
                  }}
                >
                  {isOff ? "Disabled — Booting Lebih Cepat ✓" : app.impact}
                </div>
              </div>

              {/* Smooth Toggle Pill */}
              <div
                style={{
                  width: 96,
                  height: 48,
                  borderRadius: 99,
                  background: isOff ? "#1E3A2F" : "rgba(251, 113, 133, 0.25)",
                  border: `2px solid ${isOff ? EMERALD : CORAL}`,
                  padding: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: isOff ? "flex-start" : "flex-end",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    backgroundColor: isOff ? EMERALD : CORAL,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SCENE 5: CHEAT SHEET + CTA ---------------- */
export const LaptopCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const cpuNow = Math.round(
    interpolate(frame, [0, 45], [99, 24], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const cheats = [
    { key: "Win + Ctrl + Shift + B", desc: "Refresh GPU" },
    { key: "Win + R → %temp%", desc: "Hapus Sampah" },
    { key: "Ctrl + Shift + Esc", desc: "Matikan Startup" },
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
      }}
    >
      <PillBadge label="SIMPAN CHEAT SHEET INI 📌" color={EMERALD} />

      {/* CPU Dropped + 3 Shortcut Summary */}
      <div
        style={{
          width: "100%",
          padding: "24px 28px",
          borderRadius: 28,
          background: SURFACE,
          border: "1.5px solid rgba(110, 231, 183, 0.35)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 900, color: MINT }}>
            <Gauge size={34} color={EMERALD} />
            Laptop Kembali Ngebut!
          </div>
          <span style={{ fontSize: 32, fontWeight: 900, color: EMERALD, fontFamily: "Consolas, monospace" }}>
            CPU {cpuNow}% ⚡
          </span>
        </div>

        {cheats.map((c) => (
          <div
            key={c.key}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 25,
            }}
          >
            <span style={{ fontFamily: "Consolas, monospace", fontWeight: 900, color: MINT }}>
              {c.key}
            </span>
            <span style={{ color: TEXT_MUTED, fontWeight: 700 }}>{c.desc}</span>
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
            "linear-gradient(135deg, rgba(52,211,153,0.18), rgba(16,185,129,0.1))",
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
          TRIK MANA YANG BARU KAMU TAHU? KOMEN!
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, color: TEXT_MAIN }}>
          PAK GURU GAYENG
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 25, fontWeight: 700, color: TEXT_MUTED }}>
          <Laptop size={26} color={EMERALD} />
          Tips &amp; Trik Teknologi Nyaman Dipahami
        </div>
      </div>
    </div>
  );
};
