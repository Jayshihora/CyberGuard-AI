'use client';

/**
 * CyberGuard AI — Animated Progress Bar
 * Framer-motion width animation with configurable color.
 */

import { motion } from 'framer-motion';

const COLOR_MAP = {
  green: '#00FF41',
  cyan: '#00D4FF',
  red: '#ef4444',
  yellow: '#facc15',
  orange: '#f97316',
} as const;

type ColorKey = keyof typeof COLOR_MAP;

interface ProgressBarProps {
  value: number;
  color?: ColorKey;
  label?: string;
  showValue?: boolean;
  className?: string;
  animated?: boolean;
}

export function ProgressBar({
  value,
  color = 'green',
  label,
  showValue = true,
  className = '',
  animated = true,
}: ProgressBarProps) {
  const hex = COLOR_MAP[color];
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && (
            <span style={{ fontSize: '0.8125rem', color: '#8888a8', fontWeight: 500 }}>
              {label}
            </span>
          )}
          {showValue && (
            <span
              style={{
                fontSize: '0.8125rem',
                fontWeight: 700,
                color: hex,
                marginLeft: label ? 'auto' : undefined,
              }}
            >
              {clamped}%
            </span>
          )}
        </div>
      )}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{
          height: 6,
          background: 'rgba(255,255,255,0.07)',
        }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={animated ? { width: '0%' } : { width: `${clamped}%` }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
          style={{
            background: `linear-gradient(90deg, ${hex}cc, ${hex})`,
            boxShadow: `0 0 8px ${hex}66`,
          }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
