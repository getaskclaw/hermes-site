export function HeroStarburstSvg() {
  const rays = Array.from({ length: 36 }, (_, i) => (i * 360) / 36);
  const ticks = Array.from({ length: 72 }, (_, i) => (i * 360) / 72);

  return (
    <svg
      className="hero-starburst"
      viewBox="0 0 1200 720"
      fill="none"
      aria-hidden="true"
    >
      <g transform="translate(600 260)" stroke="currentColor">
        {rays.map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-140"
            x2="0"
            y2="-680"
            strokeWidth={deg % 30 === 0 ? "1.1" : "0.65"}
            strokeOpacity={deg % 30 === 0 ? "0.22" : "0.11"}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="245" strokeWidth="0.9" strokeOpacity="0.18" />
        <circle r="480" strokeWidth="0.7" strokeOpacity="0.10" />
        <g className="astrolabe-orbit">
          <circle r="158" strokeWidth="0.9" strokeOpacity="0.24" strokeDasharray="3 5" />
          <circle r="355" strokeWidth="0.75" strokeOpacity="0.16" strokeDasharray="6 6" />
          {ticks.map((deg) => (
            <line
              key={`t-${deg}`}
              x1="0"
              y1="-239"
              x2="0"
              y2={deg % 15 === 0 ? "-251" : "-246"}
              strokeWidth="0.9"
              strokeOpacity={deg % 15 === 0 ? "0.32" : "0.15"}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        <g fill="var(--brass)" stroke="none" fontFamily="'JetBrains Mono', monospace" fontSize="10" opacity="0.58" textAnchor="middle">
          <text x="0" y="-264">0°</text>
          <text x="272" y="4">90°</text>
          <text x="0" y="274">180°</text>
          <text x="-274" y="4">270°</text>
        </g>
        {/* Classical stylized wing / orbit seal flanking the zenith */}
        <path
          d="M-210 -6c42-48 112-86 210-102M210 -6c-42-48-112-86-210-102"
          strokeWidth="1"
          strokeOpacity="0.16"
        />
      </g>
    </svg>
  );
}

export function ClosingRaysSvg() {
  const rays = Array.from({ length: 24 }, (_, i) => -75 + i * 6.5);
  return (
    <svg
      className="closing-rays"
      viewBox="0 0 720 360"
      fill="none"
      aria-hidden="true"
    >
      <g transform="translate(560 290)" stroke="currentColor">
        {rays.map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-60"
            x2="0"
            y2="-560"
            strokeWidth="0.85"
            strokeOpacity="0.18"
            transform={`rotate(${deg})`}
          />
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
      <span className="plate-mark tl" aria-hidden="true">+</span>
      <span className="plate-mark tr" aria-hidden="true">+</span>
      <span className="plate-mark bl" aria-hidden="true">+</span>
      <span className="plate-mark br" aria-hidden="true">+</span>
    </>
  );
}
