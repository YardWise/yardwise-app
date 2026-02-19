import { useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import { theme } from "../../theme";

export type GaugeStatus = "idle" | "analyzing" | "revealed";

interface Props {
  status: GaugeStatus;
  score: number;
  category: string;
}

const CX = 130;
const CY = 130;
const R = 100;
const CIRCUMFERENCE = 2 * Math.PI * R; // 628.318
const ARC_LENGTH = (240 / 360) * CIRCUMFERENCE; // 418.879 — 240° sweep
const ROTATE_DEG = 150; // shifts start to lower-left, gap at bottom

function easeOutCubic(x: number): number {
  return 1 - Math.pow(1 - x, 3);
}

function getArcColor(score: number): string {
  if (score <= 40) return "#B94040"; // muted rust
  if (score <= 70) return "#C48A3A"; // muted amber
  return "#3E7A52"; // muted green
}

function getCategoryBg(score: number): string {
  if (score <= 40) return "rgba(185,64,64,0.1)";
  if (score <= 70) return "rgba(196,138,58,0.1)";
  return "rgba(62,122,82,0.1)";
}

let keyframesInjected = false;
function ensureKeyframes() {
  if (keyframesInjected || typeof document === "undefined") return;
  keyframesInjected = true;
  const s = document.createElement("style");
  s.textContent = `
    @keyframes yw-pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
    @keyframes yw-shimmer { 0%,100%{opacity:0.25} 50%{opacity:0.7} }
  `;
  document.head.appendChild(s);
}

export default function ScoreGauge({ status, score, category }: Props) {
  const [fill, setFill] = useState(0);
  const [displayNum, setDisplayNum] = useState(0);
  const [showCategory, setShowCategory] = useState(false);
  const raf = useRef<number>();

  useEffect(() => {
    if (Platform.OS === "web") ensureKeyframes();
  }, []);

  useEffect(() => {
    if (status !== "revealed") {
      if (raf.current) cancelAnimationFrame(raf.current);
      setFill(0);
      setDisplayNum(0);
      setShowCategory(false);
      return;
    }

    const target = (score / 100) * ARC_LENGTH;
    const duration = 1300;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = easeOutCubic(t);
      setFill(eased * target);
      setDisplayNum(Math.round(eased * score));
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setShowCategory(true), 300);
      }
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [status, score]);

  if (Platform.OS !== "web") return null;

  const tf = `rotate(${ROTATE_DEG}, ${CX}, ${CY})`;
  const bgDash = `${ARC_LENGTH} ${CIRCUMFERENCE - ARC_LENGTH}`;
  const fillDash = `${fill} ${CIRCUMFERENCE}`;

  return (
    <div style={{ position: "relative", width: 260, height: 260, flexShrink: 0 }}>
      <svg width="260" height="260" viewBox="0 0 260 260">
        {/* Background track arc */}
        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke="rgba(0,0,0,0.08)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={bgDash}
          transform={tf}
          style={
            status === "analyzing"
              ? { animation: "yw-shimmer 1.5s ease-in-out infinite" }
              : undefined
          }
        />
        {/* Fill arc — only during reveal */}
        {status === "revealed" && (
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke={getArcColor(score)}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={fillDash}
            transform={tf}
          />
        )}
      </svg>

      {/* Center overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        {status === "idle" && (
          <>
            <span
              style={{
                fontSize: 54,
                fontFamily: "Playfair Display, Georgia, serif",
                color: theme.colors.deepForest,
                letterSpacing: "-1px",
                lineHeight: "1",
                animation: "yw-pulse 2.5s ease-in-out infinite",
              }}
            >
              --
            </span>
            <span
              style={{
                marginTop: 8,
                fontSize: 11,
                color: theme.colors.muted,
                letterSpacing: "0.8px",
                textTransform: "uppercase",
              }}
            >
              Your Soil Score
            </span>
          </>
        )}

        {status === "analyzing" && (
          <span
            style={{
              fontSize: 12,
              color: theme.colors.muted,
              textAlign: "center",
              maxWidth: 120,
              lineHeight: "18px",
            }}
          >
            Analyzing regional soil data...
          </span>
        )}

        {status === "revealed" && (
          <>
            <span
              style={{
                fontSize: 54,
                fontFamily: "Playfair Display, Georgia, serif",
                color: getArcColor(score),
                letterSpacing: "-1px",
                lineHeight: "1",
              }}
            >
              {displayNum}
            </span>
            <div
              style={{
                marginTop: 8,
                opacity: showCategory ? 1 : 0,
                transition: "opacity 350ms ease",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  backgroundColor: getCategoryBg(score),
                  color: getArcColor(score),
                  padding: "3px 12px",
                  borderRadius: 99,
                  fontWeight: 600,
                  letterSpacing: "0.3px",
                }}
              >
                {category}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
