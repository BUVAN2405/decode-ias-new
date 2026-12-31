import React from 'react';

/**
 * Architectural crimson line-art spiral/fan motif echoing the reference
 * video's signature geometric accents on the black and white transitions
 * (frames 6s, 18s–20s, 24s–26s, 30s).
 */
export function RadialFan({ className = '', stroke = '#C81B41', opacity = 0.72, count = 28 }) {
  const lines = Array.from({ length: count }, (_, i) => {
    const angle = (i / (count - 1)) * 105 - 10;
    const rad = (angle * Math.PI) / 180;
    const cx = 20;
    const cy = 220;
    const rOuter = 230;
    const x2 = cx + Math.cos(rad) * rOuter;
    const y2 = cy - Math.sin(rad) * rOuter;
    const ctrlX = cx + Math.cos(rad - 0.18) * (rOuter * 0.56);
    const ctrlY = cy - Math.sin(rad + 0.12) * (rOuter * 0.62);
    return (
      <path
        key={i}
        d={`M ${cx} ${cy} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
        fill="none"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity={opacity * (0.28 + (i / count) * 0.72)}
        vectorEffect="non-scaling-stroke"
      />
    );
  });

  return (
    <svg
      className={className}
      viewBox="0 0 260 240"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {lines}
    </svg>
  );
}

/**
 * Subtle geometric sunburst ring for the white News & Articles seam (frame 30s).
 */
export function SunburstArc({ className = '', stroke = '#9E0B2B', rays = 40 }) {
  const elements = Array.from({ length: rays }, (_, i) => {
    const angle = (i / rays) * Math.PI * 2;
    const cx = 140;
    const cy = 140;
    const inner = 22;
    const outer = 136;
    const x1 = cx + Math.cos(angle) * inner;
    const y1 = cy + Math.sin(angle) * inner;
    const x2 = cx + Math.cos(angle) * outer;
    const y2 = cy + Math.sin(angle) * outer;
    return (
      <line
        key={i}
        x1={x1.toFixed(1)}
        y1={y1.toFixed(1)}
        x2={x2.toFixed(1)}
        y2={y2.toFixed(1)}
        stroke={stroke}
        strokeWidth="0.7"
        strokeOpacity="0.34"
      />
    );
  });

  return (
    <svg
      className={className}
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {elements}
      <circle cx="140" cy="140" r="14" stroke={stroke} strokeOpacity="0.3" strokeWidth="0.7" />
    </svg>
  );
}

/**
 * Refined geometric academy crest (used in Navbar & Footer).
 */
export function AcademyCrest({ className = '', color = 'currentColor' }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M12 2L20 6V12C20 17.2 16.5 20.8 12 22C7.5 20.8 4 17.2 4 12V6L12 2Z" stroke={color} strokeWidth="1.5" />
      <path d="M12 6V18M8 10H16M9 14H15" stroke={color} strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}
