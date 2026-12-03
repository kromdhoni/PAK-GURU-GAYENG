import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AlertTriangle,
  BatteryCharging,
  Cable,
  CheckCircle2,
  Cpu,
  ShieldAlert,
  ShieldCheck,
  Usb,
  XCircle,
  Zap,
} from "lucide-react";
import juiceJackingData from "../data/juiceJackingData.json";
import { FONT_MONO, FONT_SANS } from "../lib/fonts";
import { SfxCue } from "../lib/sfx";
import { Captions } from "../components/Captions";
import { AirportLounge3DStage } from "./juice-jacking-3d/AirportLounge3DStage";

const CORAL = "#FB7185";
const EMERALD = "#34D399";
const AMBER = "#FBBF24";
const CYAN = "#38BDF8";

const StagePill: React.FC<{ label: string; accent?: string }> = ({
  label,
  accent = CORAL,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });

  return (
    <div
      style={{
        transform: `scale(${s})`,
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 24px",
        borderRadius: 999,
        background: "rgba(9, 15, 26, 0.9)",
        border: `2px solid ${accent}`,
        color: "#F8FAFC",
        fontSize: 23,
        fontWeight: 900,
        letterSpacing: 1.4,
        textTransform: "uppercase",
        boxShadow: "0 10px 26px rgba(0, 0, 0, 0.45)",
      }}
    >
      <span
        style={{
          width: 11,
          height: 11,
          borderRadius: "50%",
          backgroundColor: accent,
        }}
      />
      {label}
    </div>
  );
};

const SceneOverlay: React.FC<{ id: string }> = ({ id }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;
  const s = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14 } });

  if (id === "hook") {
    const alertPop = spring({
      frame: Math.max(0, frame - 52),
      fps,
      config: { damping: 12, stiffness: 160 },
    });

    return (
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 48,
          right: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <SfxCue name="click" from={52} volume={0.32} />
        <SfxCue name="pop" from={135} volume={0.26} />
        <StagePill label="FULL 3D • BAHAYA JUICE JACKING" accent={CORAL} />

        <div
          style={{
            opacity: s,
            transform: `translateY(${interpolate(s, [0, 1], [22, 0])}px)`,
            padding: "18px 28px",
            borderRadius: 26,
            background: "rgba(10, 18, 30, 0.88)",
            border: "2px solid rgba(251, 113, 133, 0.65)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 46, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.12 }}>
            CHARGER UMUM BANDARA
          </div>
          <div style={{ fontSize: 54, fontWeight: 900, color: CORAL, lineHeight: 1.1 }}>
            BISA NYEDOT DATA HP?!
          </div>
        </div>

        {frame >= 52 && (
          <div
            style={{
              marginTop: 6,
              padding: "12px 24px",
              borderRadius: 18,
              background: "rgba(136, 19, 55, 0.92)",
              border: "2px solid #FB7185",
              display: "flex",
              alignItems: "center",
              gap: 12,
              opacity: alertPop,
              transform: `scale(${interpolate(alertPop, [0, 1], [0.85, 1])})`,
            }}
          >
            <ShieldAlert size={30} color="#FDA4AF" />
            <span style={{ fontSize: 25, fontWeight: 900, color: "#FFF1F2", fontFamily: FONT_MONO }}>
              USB TERCOLOK → TRANSFER DATA AKTIF!
            </span>
          </div>
        )}
      </div>
    );
  }

  if (id === "usb_anatomy") {
    return (
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 48,
          right: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <SfxCue name="whoosh" from={2} volume={0.22} />
        <SfxCue name="pop" from={78} volume={0.24} />
        <SfxCue name="pop" from={168} volume={0.26} />
        <StagePill label="X-RAY KABEL USB • 4 KAWAT" accent={CYAN} />

        <div
          style={{
            display: "flex",
            gap: 16,
            width: "100%",
            opacity: s,
            transform: `translateY(${interpolate(s, [0, 1], [20, 0])}px)`,
          }}
        >
          {/* Power Wires Legend */}
          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              borderRadius: 22,
              background: "rgba(10, 18, 30, 0.9)",
              border: "2px solid rgba(251, 191, 36, 0.65)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <Zap size={26} color={AMBER} />
              <span style={{ fontSize: 24, fontWeight: 900, color: AMBER }}>
                2 KAWAT LISTRIK
              </span>
            </div>
            <div style={{ fontSize: 20, color: "#E2E8F0", fontWeight: 700, fontFamily: FONT_MONO }}>
              🔴 Merah (+5V) • ⚫ Hitam (GND)
            </div>
          </div>

          {/* Data Wires Legend */}
          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              borderRadius: 22,
              background: "rgba(10, 18, 30, 0.9)",
              border: "2px solid rgba(244, 63, 94, 0.65)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <Cable size={26} color={CORAL} />
              <span style={{ fontSize: 24, fontWeight: 900, color: CORAL }}>
                2 KAWAT DATA!
              </span>
            </div>
            <div style={{ fontSize: 20, color: "#E2E8F0", fontWeight: 700, fontFamily: FONT_MONO }}>
              🟢 Hijau (D+) • ⚪ Putih (D-)
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "hidden_chip") {
    return (
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 48,
          right: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <SfxCue name="whoosh" from={2} volume={0.22} />
        <SfxCue name="click" from={32} volume={0.28} />
        <SfxCue name="pop" from={160} volume={0.26} />
        <StagePill label="DI BALIK PORT USB PUBLIK" accent={CORAL} />

        <div
          style={{
            width: "100%",
            padding: "18px 26px",
            borderRadius: 24,
            background: "rgba(40, 10, 22, 0.92)",
            border: "2px solid #F43F5E",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            opacity: s,
            transform: `translateY(${interpolate(s, [0, 1], [20, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Cpu size={44} color="#FB7185" />
            <div>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#FFF1F2" }}>
                CHIP MINI HACKER TERSEMBUNYI
              </div>
              <div style={{ fontSize: 21, fontWeight: 700, color: "#FDA4AF" }}>
                Sedot Foto &amp; Kontak + Susupkan Malware!
              </div>
            </div>
          </div>
          <span
            style={{
              padding: "8px 14px",
              borderRadius: 12,
              background: "#F43F5E",
              color: "#FFFFFF",
              fontFamily: FONT_MONO,
              fontSize: 19,
              fontWeight: 900,
            }}
          >
            BAHAYA
          </span>
        </div>
      </div>
    );
  }

  if (id === "quiz") {
    // Exact word timestamps from juiceJackingData.json (fps=30):
    // A: 5739ms (f=172), B: 9431ms (f=283)
    // Tiga: 14143ms (f=424), dua: 14891ms (f=447), satu: 15572ms (f=467)
    // Betul: 16878ms (f=506)
    const showA = currentMs >= 5650;
    const showB = currentMs >= 9350;
    const isCounting = currentMs >= 14100 && currentMs < 16850;
    const isRevealed = currentMs >= 16850;

    const countText =
      currentMs >= 15550 ? "1" : currentMs >= 14850 ? "2" : "3";

    return (
      <div
        style={{
          position: "absolute",
          top: 162,
          left: 48,
          right: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <SfxCue name="whoosh" from={2} volume={0.2} />
        <SfxCue name="pop" from={172} volume={0.24} />
        <SfxCue name="pop" from={283} volume={0.24} />
        <SfxCue name="click" from={424} volume={0.34} />
        <SfxCue name="click" from={447} volume={0.34} />
        <SfxCue name="click" from={467} volume={0.34} />
        <SfxCue name="ding" from={506} volume={0.38} />

        <StagePill label="⚡ TES CEPAT 3 DETIK" accent={AMBER} />

        <div
          style={{
            width: "100%",
            padding: "16px 24px",
            borderRadius: 22,
            background: "rgba(10, 18, 30, 0.9)",
            border: "2px solid rgba(251, 191, 36, 0.55)",
            textAlign: "center",
            fontSize: 32,
            fontWeight: 900,
            color: "#FFFFFF",
          }}
        >
          Baterai sekarat di bandara, mana yang paling aman?
        </div>

        {/* Option A */}
        {showA && (
          <div
            style={{
              width: "100%",
              padding: "16px 22px",
              borderRadius: 20,
              background: isRevealed
                ? "rgba(45, 14, 24, 0.85)"
                : "rgba(15, 23, 42, 0.9)",
              border: isRevealed
                ? "2px solid #F43F5E"
                : "2px solid rgba(148,163,184,0.35)",
              opacity: isRevealed ? 0.65 : 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: isRevealed ? "#F43F5E" : "#334155",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                A
              </div>
              <span style={{ fontSize: 25, fontWeight: 800, color: "#F1F5F9" }}>
                Colok kabel USB langsung ke port USB tembok
              </span>
            </div>
            {isRevealed && <XCircle size={38} color="#FB7185" />}
          </div>
        )}

        {/* Option B */}
        {showB && (
          <div
            style={{
              width: "100%",
              padding: "16px 22px",
              borderRadius: 20,
              background: isRevealed
                ? "rgba(6, 78, 59, 0.94)"
                : "rgba(15, 23, 42, 0.9)",
              border: isRevealed
                ? "3px solid #34D399"
                : "2px solid rgba(148,163,184,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: isRevealed ? "#10B981" : "#334155",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                B
              </div>
              <span style={{ fontSize: 25, fontWeight: 800, color: "#F1F5F9" }}>
                Pakai adaptor sendiri ke stopkontak / Powerbank
              </span>
            </div>
            {isRevealed && <CheckCircle2 size={40} color="#34D399" />}
          </div>
        )}

        {/* Countdown Badge OR Correct Reveal */}
        {isCounting && (
          <div
            style={{
              marginTop: 6,
              padding: "12px 34px",
              borderRadius: 999,
              background: "rgba(251, 191, 36, 0.95)",
              color: "#0F172A",
              fontSize: 42,
              fontWeight: 900,
              fontFamily: FONT_MONO,
            }}
          >
            ⏱ {countText}
          </div>
        )}

        {isRevealed && (
          <div
            style={{
              marginTop: 4,
              padding: "14px 28px",
              borderRadius: 20,
              background: "rgba(16, 185, 129, 0.92)",
              color: "#052E16",
              fontSize: 28,
              fontWeight: 900,
            }}
          >
            ✅ BETUL! STOP-KONTAK LISTRIK = 0% JALUR DATA!
          </div>
        )}
      </div>
    );
  }

  if (id === "defense") {
    // Exact word timestamps: Satu=3753ms (f=113), Dua=7838ms (f=235), Tiga=11685ms (f=351)
    const show1 = currentMs >= 3700;
    const show2 = currentMs >= 7800;
    const show3 = currentMs >= 11650;

    return (
      <div
        style={{
          position: "absolute",
          top: 162,
          left: 48,
          right: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <SfxCue name="whoosh" from={2} volume={0.2} />
        <SfxCue name="pop" from={113} volume={0.26} />
        <SfxCue name="ding" from={235} volume={0.28} />
        <SfxCue name="ding" from={351} volume={0.3} />
        <StagePill label="🛡️ 3 JURUS ANTI JUICE JACKING" accent={EMERALD} />

        {show1 && (
          <div
            style={{
              width: "100%",
              padding: "14px 22px",
              borderRadius: 20,
              background: "rgba(10, 24, 34, 0.92)",
              border: "2px solid rgba(52, 211, 153, 0.65)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <BatteryCharging size={34} color={EMERALD} />
            <span style={{ fontSize: 25, fontWeight: 800, color: "#ECFDF5" }}>
              1. Pakai Powerbank / Kepala Adaptor Sendiri
            </span>
          </div>
        )}

        {show2 && (
          <div
            style={{
              width: "100%",
              padding: "14px 22px",
              borderRadius: 20,
              background: "rgba(10, 24, 34, 0.92)",
              border: "2px solid rgba(56, 189, 248, 0.65)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <Usb size={34} color={CYAN} />
            <span style={{ fontSize: 25, fontWeight: 800, color: "#E0F2FE" }}>
              2. Pasang USB Data Blocker (Putus Jalur Data)
            </span>
          </div>
        )}

        {show3 && (
          <div
            style={{
              width: "100%",
              padding: "14px 22px",
              borderRadius: 20,
              background: "rgba(10, 24, 34, 0.92)",
              border: "2px solid rgba(251, 191, 36, 0.65)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <ShieldCheck size={34} color={AMBER} />
            <span style={{ fontSize: 25, fontWeight: 800, color: "#FEF3C7" }}>
              3. Muncul Izin Akses Data? Langsung Pilih TOLAK!
            </span>
          </div>
        )}
      </div>
    );
  }

  if (id === "cta") {
    const pulse = 1 + Math.sin(frame / 6) * 0.03;
    return (
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 48,
          right: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <SfxCue name="ding" from={6} volume={0.28} />
        <StagePill label="📌 CONTEKAN TRAVELING AMAN" accent={EMERALD} />

        <div
          style={{
            width: "100%",
            padding: "20px 26px",
            borderRadius: 24,
            background: "rgba(9, 18, 30, 0.92)",
            border: "2.5px solid #34D399",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: "#FDA4AF" }}>
            <AlertTriangle size={26} color={CORAL} />
            Hindari Port USB Umum Tanpa Adaptor
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 800, color: "#6EE7B7" }}>
            <CheckCircle2 size={26} color={EMERALD} />
            Powerbank / Adaptor AC / USB Data Blocker
          </div>
          <div
            style={{
              marginTop: 6,
              padding: "14px 20px",
              borderRadius: 16,
              background: "linear-gradient(90deg, #10B981, #38BDF8)",
              textAlign: "center",
              fontSize: 25,
              fontWeight: 900,
              color: "#06121A",
              transform: `scale(${pulse})`,
            }}
          >
            💾 SIMPAN &amp; SHARE KE TEMAN TRAVELING!
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export const JuiceJacking3DVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const overallProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Compute exact start frame of each scene for the continuous 3D camera & props
  const sceneStarts = juiceJackingData.scenes.reduce<Record<string, number>>(
    (acc, scene) => {
      acc[scene.id] = Math.round((scene.startMs / 1000) * fps);
      return acc;
    },
    {}
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#93C5FD",
        fontFamily: FONT_SANS,
        color: "#F8FAFC",
        overflow: "hidden",
      }}
    >
      {/* Continuous Living 3D Airport Lounge World */}
      <AirportLounge3DStage
        anatomyFrame={sceneStarts.usb_anatomy ?? 264}
        chipFrame={sceneStarts.hidden_chip ?? 682}
        quizFrame={sceneStarts.quiz ?? 1049}
        defenseFrame={sceneStarts.defense ?? 1623}
        ctaFrame={sceneStarts.cta ?? 2099}
      />

      {/* Persistent Top HUD Branding Bar */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 52,
          right: 52,
          zIndex: 30,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 20px",
            borderRadius: 16,
            background: "rgba(9, 15, 26, 0.78)",
            border: "1px solid rgba(148, 163, 184, 0.25)",
          }}
        >
          <span
            style={{
              fontSize: 23,
              fontWeight: 900,
              color: "#F1F5F9",
              letterSpacing: 1.4,
            }}
          >
            @PAKGURUGAYENG
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#FB7185",
              letterSpacing: 1.1,
            }}
          >
            FULL 3D • JUICE JACKING
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 99,
            background: "rgba(15, 23, 42, 0.75)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${overallProgress * 100}%`,
              height: "100%",
              borderRadius: 99,
              background: "linear-gradient(90deg, #FB7185, #FBBF24, #34D399)",
            }}
          />
        </div>
      </div>

      {/* Synchronized Audio, Scene Overlays & Karaoke Captions */}
      {juiceJackingData.scenes.map((scene) => {
        const fromFrame = Math.round((scene.startMs / 1000) * fps);
        const durFrames = Math.ceil((scene.durationMs / 1000) * fps);
        return (
          <Sequence
            key={scene.id}
            from={fromFrame}
            durationInFrames={durFrames}
          >
            <Audio src={staticFile(scene.audioFile)} />
            <SceneOverlay id={scene.id} />
            <Captions words={scene.words} accentColor="#FB7185" />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
