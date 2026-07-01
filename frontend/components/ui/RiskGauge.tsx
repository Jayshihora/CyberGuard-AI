'use client';

/**
 * CyberGuard AI — Risk Gauge
 * SVG semicircular gauge with framer-motion arc animation.
 */

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface RiskGaugeProps {
  score: number;
  size?: number;
  label?: string;
}

function getColor(score: number): string {
  if (score <= 30) return '#00FF41';
  if (score <= 60) return '#facc15';
  if (score <= 80) return '#f97316';
  return '#ef4444';
}

function getRiskLabel(score: number): string {
  if (score <= 30) return 'Low';
  if (score <= 60) return 'Medium';
  if (score <= 80) return 'High';
  return 'Critical';
}

export function RiskGauge({ score, size = 180, label }: RiskGaugeProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  const clamped = Math.min(100, Math.max(0, score));
  const color = getColor(clamped);

  // Semicircle arc math
  const cx = size / 2;
  const cy = size / 2;
  const r = (size / 2) * 0.72;
  const strokeWidth = size * 0.085;

  // Full semicircle: from 180° to 0° (left to right)
  const startAngleDeg = 180;
  const totalArcDeg = 180;
  const endAngleDeg = startAngleDeg + (clamped / 100) * totalArcDeg;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const x1 = cx + r * Math.cos(toRad(startAngleDeg));
  const y1 = cy + r * Math.sin(toRad(startAngleDeg));
  const x2 = cx + r * Math.cos(toRad(endAngleDeg));
  const y2 = cy + r * Math.sin(toRad(endAngleDeg));

  // Full circumference of the semicircle
  const circumference = Math.PI * r;
  const dashArray = circumference;
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div style={{ position: 'relative', width: size, height: size * 0.6 + 10 }}>
        <svg
          ref={ref}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible' }}
        >
          {/* Background track */}
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Colored arc — uses stroke-dasharray trick on a full-circle path */}
          {isInView && (
            <motion.path
              d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: clamped / 100 }}
              transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
              style={{
                filter: `drop-shadow(0 0 6px ${color}99)`,
              }}
            />
          )}

          {/* Score text */}
          <text
            x={cx}
            y={cy + 8}
            textAnchor="middle"
            fill={color}
            fontSize={size * 0.22}
            fontWeight="800"
            fontFamily="'Inter', sans-serif"
            style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
          >
            {clamped}
          </text>
          <text
            x={cx}
            y={cy + size * 0.145}
            textAnchor="middle"
            fill={color}
            fontSize={size * 0.085}
            fontWeight="600"
            fontFamily="'Inter', sans-serif"
            opacity={0.8}
          >
            {getRiskLabel(clamped)}
          </text>
        </svg>
      </div>
      {label && (
        <span
          style={{
            fontSize: '0.8125rem',
            color: '#8888a8',
            fontWeight: 500,
            textAlign: 'center',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

export default RiskGauge;
