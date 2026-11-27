"use client";
// Original vector "camera feeds" with AI detection overlays. No stock footage or photos.
import { useEffect, useState } from "react";

export type Scene = "driveway" | "lobby" | "dock" | "parking" | "gate" | "backyard";
type Box = { x: number; y: number; w: number; h: number; label: string; tone: "sig" | "alert" | "info" | "mute" };
const C = { sig: "#3cf0a0", alert: "#ff4f64", info: "#5b9dff", mute: "#6b7a90" };

function Det({ b }: { b: Box }) {
  const c = C[b.tone];
  return (
    <g>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke={c} strokeWidth="1.2" />
      {[[b.x, b.y, 1, 1], [b.x + b.w, b.y, -1, 1], [b.x, b.y + b.h, 1, -1], [b.x + b.w, b.y + b.h, -1, -1]].map(([x, y, sx, sy], i) => (
        <path key={i} d={`M${x} ${y + 5 * sy}V${y}H${x + 5 * sx}`} fill="none" stroke={c} strokeWidth="2.4" />
      ))}
      <rect x={b.x} y={b.y - 10} width={b.label.length * 4.1 + 6} height="9" fill={c} />
      <text x={b.x + 3} y={b.y - 3.2} fontSize="6.4" fontFamily="monospace" fill="#060a12" fontWeight="700">{b.label}</text>
    </g>
  );
}

const Person = ({ x, y, s = 1, c = "#9fb0c6" }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <circle cx="0" cy="-34" r="6" /><rect x="-8" y="-27" width="16" height="22" rx="5" /><rect x="-7" y="-6" width="6" height="18" rx="2" /><rect x="1" y="-6" width="6" height="18" rx="2" />
  </g>
);
const Car = ({ x, y, s = 1, c = "#3a4a62" }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-36 0 L-32 -14 L-20 -24 H18 L30 -14 L38 -10 V0 Z" fill={c} /><path d="M-18 -21 H0 V-13 H-26 Z M3 -21 H16 L25 -13 H3 Z" fill="#7d93b3" opacity=".55" />
    <circle cx="-20" cy="0" r="6" fill="#0a0f18" /><circle cx="22" cy="0" r="6" fill="#0a0f18" /><rect x="32" y="-11" width="6" height="3" fill="#ffe9a8" />
  </g>
);

export default function Feed({ scene, name, className = "", alert = false, compact = false }: { scene: Scene; name: string; className?: string; alert?: boolean; compact?: boolean }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB"));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, []);
  return (
    <div className={`relative overflow-hidden bg-[#0b1119] ${alert ? "ring-2 ring-alert" : ""} ${className}`}>
      <svg viewBox="0 0 320 180" className="block h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${name} camera feed`}>
        <defs>
          <linearGradient id={`sky-${scene}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101a28" /><stop offset="1" stopColor="#0a1018" /></linearGradient>
        </defs>
        <rect width="320" height="180" fill={`url(#sky-${scene})`} />
        {scene === "driveway" && (<>
          <path d="M0 120 H320 V180 H0Z" fill="#111a26" />
          <path d="M150 120 L60 180 M200 120 L300 180" stroke="#24324a" strokeWidth="1.5" />
          <path d="M40 120 V58 L120 22 L200 58 V120Z" fill="#17233a" stroke="#2a3b58" />
          <rect x="60" y="70" width="34" height="24" fill="#f3d58a" opacity=".55" /><rect x="140" y="70" width="34" height="24" fill="#2a3b58" />
          <rect x="200" y="72" width="90" height="48" fill="#141f33" stroke="#2a3b58" />
          {[0, 1, 2, 3].map((i) => <line key={i} x1="206" x2="284" y1={80 + i * 10} y2={80 + i * 10} stroke="#22314b" />)}
          <Car x={245} y={160} s={1.1} />
          <g className="anim-walk" style={{ ["--walk" as string]: "70px" }}><Person x={110} y={158} s={1.05} /><Det b={{ x: 99, y: 112, w: 23, h: 60, label: "PERSON 98%", tone: alert ? "alert" : "sig" }} /></g>
          <Det b={{ x: 202, y: 133, w: 86, h: 36, label: "VEHICLE · PARKED", tone: "mute" }} />
        </>)}
        {scene === "lobby" && (<>
          <path d="M0 110 H320 V180 H0Z" fill="#121b28" />
          {Array.from({ length: 9 }, (_, i) => <line key={i} x1={160} y1={110} x2={-80 + i * 60} y2={180} stroke="#1d2a3e" />)}
          <rect x="30" y="30" width="80" height="80" fill="#15233a" stroke="#2a3b58" /><rect x="40" y="38" width="60" height="70" fill="#1b2d4a" />
          <rect x="180" y="88" width="110" height="28" fill="#1c2940" /><rect x="180" y="84" width="110" height="5" fill="#2e4266" />
          <circle cx="250" cy="45" r="14" fill="#1b2a42" />
          <Person x={225} y={86} s={0.8} c="#7e90aa" />
          <g className="anim-walk" style={{ ["--walk" as string]: "-60px" }}><Person x={140} y={165} s={1.1} /><Det b={{ x: 128, y: 117, w: 25, h: 61, label: "VISITOR · BADGE OK", tone: "sig" }} /></g>
        </>)}
        {scene === "dock" && (<>
          <path d="M0 120 H320 V180 H0Z" fill="#111925" />
          <rect x="0" y="30" width="320" height="90" fill="#141e2e" />
          {[20, 120, 220].map((x) => <g key={x}><rect x={x} y="50" width="80" height="70" fill="#0e1622" stroke="#2a3b58" />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={x} x2={x + 80} y1={58 + i * 10} y2={58 + i * 10} stroke="#1d2a3e" />)}</g>)}
          <rect x="120" y="70" width="80" height="60" fill="#22324c" />
          <g className="anim-walk" style={{ ["--walk" as string]: "90px" }}><rect x="30" y="140" width="34" height="22" rx="3" fill="#c9a44a" opacity=".8" /><rect x="60" y="130" width="3" height="32" fill="#c9a44a" /><circle cx="38" cy="164" r="5" fill="#0a0f18" /><circle cx="58" cy="164" r="5" fill="#0a0f18" />
            <Det b={{ x: 26, y: 126, w: 42, h: 44, label: "FORKLIFT", tone: "info" }} /></g>
          <Det b={{ x: 118, y: 68, w: 84, h: 64, label: "DOCK 2 · OPEN 14m", tone: "mute" }} />
        </>)}
        {scene === "parking" && (<>
          <rect width="320" height="180" fill="#0f1722" />
          {Array.from({ length: 8 }, (_, i) => <line key={i} x1={i * 45 - 20} y1="80" x2={i * 45 - 60} y2="180" stroke="#24324a" strokeWidth="1.5" />)}
          <rect x="0" y="40" width="320" height="40" fill="#121c2a" />
          <Car x={60} y={150} c="#2b3a52" /><Car x={240} y={152} c="#33435e" />
          <g className="anim-walk" style={{ ["--walk" as string]: "-40px" }}><Car x={160} y={120} s={0.9} c="#4a5d80" />
            <Det b={{ x: 124, y: 92, w: 74, h: 36, label: "PLATE 7KDX-482 ✓", tone: "info" }} /></g>
        </>)}
        {scene === "gate" && (<>
          <path d="M0 125 H320 V180 H0Z" fill="#101823" />
          {Array.from({ length: 33 }, (_, i) => <line key={i} x1={i * 10} y1="60" x2={i * 10} y2="125" stroke="#26354f" strokeWidth="1.5" />)}
          <line x1="0" x2="320" y1="64" y2="64" stroke="#2f4161" strokeWidth="2" /><line x1="0" x2="320" y1="120" y2="120" stroke="#2f4161" strokeWidth="2" />
          <rect x="130" y="56" width="60" height="70" fill="none" stroke="#3a4f75" strokeWidth="3" />
          <circle cx="60" cy="40" r="18" fill="#132034" /><rect x="56" y="40" width="8" height="85" fill="#132034" />
          <g className="anim-walk" style={{ ["--walk" as string]: "40px" }}><Person x={215} y={160} s={1.15} c="#a9b6c9" /><Det b={{ x: 203, y: 112, w: 25, h: 62, label: alert ? "UNKNOWN PERSON" : "PERSON 96%", tone: alert ? "alert" : "sig" }} /></g>
        </>)}
        {scene === "backyard" && (<>
          <path d="M0 115 H320 V180 H0Z" fill="#0f1a20" />
          {Array.from({ length: 17 }, (_, i) => <rect key={i} x={i * 20} y="70" width="14" height="45" fill="#162434" />)}
          <ellipse cx="200" cy="150" rx="70" ry="18" fill="#123047" stroke="#1d4d6e" />
          <circle cx="60" cy="60" r="28" fill="#13241f" /><rect x="56" y="70" width="8" height="50" fill="#13241f" />
          <g className="anim-walk" style={{ ["--walk" as string]: "50px" }}><ellipse cx="90" cy="160" rx="10" ry="5" fill="#8696ab" /><circle cx="99" cy="155" r="4" fill="#8696ab" />
            <Det b={{ x: 78, y: 148, w: 28, h: 18, label: "ANIMAL · IGNORED", tone: "mute" }} /></g>
        </>)}
      </svg>
      <div className="scanlines pointer-events-none absolute inset-0" />
      <div className="anim-scan pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-sig/[.04] to-transparent" />
      <div className={`absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded bg-ink/70 px-2 py-1 font-mono ${compact ? "text-[9px]" : "text-[11px]"} text-paper`}>
        <i className="anim-blink size-1.5 rounded-full bg-alert" />{name}
      </div>
      <div className={`absolute right-2.5 top-2.5 rounded bg-ink/70 px-2 py-1 font-mono ${compact ? "text-[9px]" : "text-[11px]"} text-paper/80`}>{t || "--:--:--"}</div>
    </div>
  );
}
