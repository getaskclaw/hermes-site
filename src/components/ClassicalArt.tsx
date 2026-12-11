export function HeroStarburstSvg() {
  const rays = Array.from({ length: 36 }, (_, i) => i * 10);
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <svg className="hero-starburst" viewBox="0 0 1200 720" fill="none" aria-hidden="true">
      <g transform="translate(600 260)" stroke="currentColor">
        {rays.map((deg) => (
          <line key={deg} x1="0" y1="-140" x2="0" y2="-680" strokeWidth={deg % 30 ? "0.65" : "1.1"} strokeOpacity={deg % 30 ? "0.11" : "0.22"} transform={`rotate(${deg})`} />
        ))}
        <circle r="245" strokeWidth="0.9" strokeOpacity="0.18" />
        <circle r="480" strokeWidth="0.7" strokeOpacity="0.10" />
        <g className="astrolabe-orbit">
          <circle r="158" strokeWidth="0.9" strokeOpacity="0.24" strokeDasharray="3 5" />
          <circle r="355" strokeWidth="0.75" strokeOpacity="0.16" strokeDasharray="6 6" />
          {ticks.map((deg) => (
            <line key={deg} x1="0" y1="-239" x2="0" y2={deg % 15 ? "-246" : "-251"} strokeWidth="0.9" strokeOpacity={deg % 15 ? "0.15" : "0.32"} transform={`rotate(${deg})`} />
          ))}
        </g>
        <path d="M-210 -6c42-48 112-86 210-102M210 -6c-42-48-112-86-210-102" strokeWidth="1" strokeOpacity="0.16" />
      </g>
    </svg>
  );
}

export function ClosingRaysSvg() {
  return (
    <svg className="closing-rays" viewBox="0 0 720 360" fill="none" aria-hidden="true">
      <g transform="translate(560 290)" stroke="currentColor">
        {Array.from({ length: 24 }, (_, i) => -75 + i * 6.5).map((deg) => (
          <line key={deg} x1="0" y1="-60" x2="0" y2="-560" strokeWidth="0.85" strokeOpacity="0.18" transform={`rotate(${deg})`} />
        ))}
        <circle r="110" strokeWidth="0.9" strokeOpacity="0.22" />
        <circle r="200" strokeWidth="0.8" strokeOpacity="0.16" strokeDasharray="4 6" />
        <circle r="310" strokeWidth="0.7" strokeOpacity="0.12" />
      </g>
    </svg>
  );
}

export function PlateMarks() {
  return (
    <>
      {(["tl", "tr", "bl", "br"] as const).map((pos) => (
        <svg key={pos} className={`plate-mark ${pos}`} width="7" height="7" viewBox="0 0 7 7" fill="none" aria-hidden="true">
          <path d="M3.5 0V7M0 3.5H7" stroke="currentColor" strokeWidth="1" />
        </svg>
      ))}
    </>
  );
}
