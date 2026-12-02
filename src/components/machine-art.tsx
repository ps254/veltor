import type { ArtKind } from "@/lib/content"

type Props = {
  kind: ArtKind
  tone?: "light" | "dark"
  className?: string
}

export function MachineArt({ kind, tone = "light", className }: Props) {
  const ink = tone === "dark" ? "#f6f1ea" : "#1c2430"
  const muted = tone === "dark" ? "rgba(246,241,234,0.35)" : "#c9bfb2"
  const beam = "#d4652d"

  return (
    <svg
      viewBox="0 0 640 420"
      className={className}
      role="img"
      aria-hidden="true"
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M48 360 H592" stroke={muted} strokeWidth="2" />
        <path d="M70 48 V360 M570 48 V360" stroke={muted} strokeWidth="1" />
        {kind === "co2" && <Co2 ink={ink} beam={beam} />}
        {kind === "router" && <Router ink={ink} beam={beam} />}
        {kind === "marker" && <Marker ink={ink} beam={beam} />}
        {kind === "fiber" && <Fiber ink={ink} beam={beam} />}
        {kind === "weld" && <Weld ink={ink} beam={beam} />}
        {kind === "clean" && <Clean ink={ink} beam={beam} />}
        {kind === "tube" && <Tube ink={ink} beam={beam} />}
      </g>
    </svg>
  )
}

function Co2({ ink, beam }: { ink: string; beam: string }) {
  return (
    <>
      <rect x="90" y="250" width="460" height="78" stroke={ink} strokeWidth="2.4" />
      <path d="M120 328 V364 M520 328 V364" stroke={ink} strokeWidth="2.4" />
      <path d="M130 274 H510" stroke={ink} strokeWidth="1.4" />
      <path d="M150 140 V250 M490 140 V250" stroke={ink} strokeWidth="2.4" />
      <path d="M140 140 H500" stroke={ink} strokeWidth="3" />
      <rect x="292" y="128" width="56" height="36" stroke={ink} strokeWidth="2.2" />
      <path d="M320 164 V238" stroke={beam} strokeWidth="2.2" strokeDasharray="3 6" />
      <path d="M286 242 H354" stroke={beam} strokeWidth="2.4" />
      <path d="M170 292 H470" stroke={ink} strokeWidth="1.2" />
    </>
  )
}

function Router({ ink, beam }: { ink: string; beam: string }) {
  return (
    <>
      <path d="M80 300 H560 V348 H80 Z" stroke={ink} strokeWidth="2.4" />
      <path d="M110 348 V372 M530 348 V372" stroke={ink} strokeWidth="2.4" />
      <path d="M150 168 V300 M490 168 V300" stroke={ink} strokeWidth="2.4" />
      <path d="M138 168 H502" stroke={ink} strokeWidth="3" />
      <rect x="300" y="150" width="48" height="28" stroke={ink} strokeWidth="2.2" />
      <rect x="312" y="178" width="24" height="70" stroke={ink} strokeWidth="2.2" />
      <path d="M318 248 V286" stroke={beam} strokeWidth="2" />
      <path d="M150 286 C220 250 280 300 340 262 C410 220 470 290 520 250" stroke={beam} strokeWidth="2" />
    </>
  )
}

function Marker({ ink, beam }: { ink: string; beam: string }) {
  return (
    <>
      <rect x="150" y="168" width="340" height="170" stroke={ink} strokeWidth="2.4" />
      <path d="M180 338 V362 M460 338 V362" stroke={ink} strokeWidth="2.4" />
      <rect x="286" y="96" width="68" height="72" stroke={ink} strokeWidth="2.2" />
      <path d="M300 168 V210" stroke={beam} strokeWidth="1.6" />
      <path d="M340 168 V210" stroke={beam} strokeWidth="1.6" />
      <rect x="250" y="230" width="140" height="70" stroke={ink} strokeWidth="1.6" />
      <path d="M268 248 H300 M268 264 H330 M268 280 H290" stroke={beam} strokeWidth="2" />
      <rect x="430" y="210" width="36" height="24" stroke={ink} strokeWidth="1.6" />
    </>
  )
}

function Fiber({ ink, beam }: { ink: string; beam: string }) {
  return (
    <>
      <rect x="110" y="86" width="420" height="250" stroke={ink} strokeWidth="2.6" />
      <path d="M140 336 V368 M500 336 V368" stroke={ink} strokeWidth="2.4" />
      <path d="M150 250 H430" stroke={ink} strokeWidth="1.6" />
      <path d="M170 268 H410" stroke={beam} strokeWidth="2.4" />
      <path d="M250 150 V250 M390 150 V250" stroke={ink} strokeWidth="2" />
      <path d="M230 150 H410" stroke={ink} strokeWidth="2.4" />
      <rect x="300" y="138" width="36" height="22" stroke={ink} strokeWidth="2" />
      <path d="M318 160 V268" stroke={beam} strokeWidth="1.6" strokeDasharray="3 5" />
      <path d="M450 120 V286" stroke={ink} strokeWidth="2" />
      <circle cx="478" cy="200" r="12" stroke={ink} strokeWidth="2" />
      <path d="M150 300 H490" stroke={ink} strokeWidth="1.2" />
    </>
  )
}

function Weld({ ink, beam }: { ink: string; beam: string }) {
  return (
    <>
      <rect x="78" y="150" width="150" height="180" stroke={ink} strokeWidth="2.4" />
      <circle cx="112" cy="346" r="16" stroke={ink} strokeWidth="2" />
      <circle cx="194" cy="346" r="16" stroke={ink} strokeWidth="2" />
      <path d="M228 210 C320 120 390 150 430 196" stroke={ink} strokeWidth="2.2" />
      <path d="M424 168 L456 214 L418 214 Z" stroke={ink} strokeWidth="2" />
      <path d="M360 250 H560" stroke={ink} strokeWidth="2.2" />
      <path d="M360 274 H560" stroke={ink} strokeWidth="2.2" />
      <path d="M400 262 H500" stroke={beam} strokeWidth="2.4" />
    </>
  )
}

function Clean({ ink, beam }: { ink: string; beam: string }) {
  return (
    <>
      <rect x="86" y="160" width="140" height="168" stroke={ink} strokeWidth="2.4" />
      <circle cx="120" cy="348" r="14" stroke={ink} strokeWidth="2" />
      <circle cx="196" cy="348" r="14" stroke={ink} strokeWidth="2" />
      <path d="M226 220 C330 140 400 170 450 210" stroke={ink} strokeWidth="2.2" />
      <rect x="430" y="188" width="46" height="28" stroke={ink} strokeWidth="2" />
      <path d="M360 280 H580" stroke={ink} strokeWidth="2.4" />
      <path d="M390 250 L430 280 M420 242 L460 280 M450 246 L490 280 M480 250 L520 280" stroke={beam} strokeWidth="1.8" />
    </>
  )
}

function Tube({ ink, beam }: { ink: string; beam: string }) {
  return (
    <>
      <path d="M70 300 H590" stroke={ink} strokeWidth="2.4" />
      <path d="M96 300 V346 M560 300 V346" stroke={ink} strokeWidth="2.2" />
      <ellipse cx="150" cy="250" rx="28" ry="48" stroke={ink} strokeWidth="2.2" />
      <path d="M150 202 H470 M150 298 H470" stroke={ink} strokeWidth="2" />
      <ellipse cx="470" cy="250" rx="22" ry="40" stroke={ink} strokeWidth="2" />
      <rect x="500" y="150" width="70" height="120" stroke={ink} strokeWidth="2.2" />
      <path d="M500 230 H470" stroke={beam} strokeWidth="2.2" />
      <path d="M430 214 L470 250 L430 286" stroke={beam} strokeWidth="1.8" />
    </>
  )
}
