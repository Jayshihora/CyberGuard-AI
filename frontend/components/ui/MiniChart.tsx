'use client';

/**
 * CyberGuard AI — Mini Sparkline Chart
 * Recharts AreaChart with gradient fill and no axes.
 */

import { ResponsiveContainer, AreaChart, Area, Tooltip } from 'recharts';
import { useId } from 'react';

interface MiniChartProps {
  data: number[];
  color?: string;
  height?: number;
  className?: string;
}

export function MiniChart({
  data,
  color = '#00FF41',
  height = 60,
  className = '',
}: MiniChartProps) {
  const reactId = useId();
  const chartData = data.map((value, index) => ({ index, value }));
  const gradientId = `grad-${color.replace('#', '')}-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className={className} style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            contentStyle={{
              background: '#111118',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 8,
              fontSize: 11,
              color: '#e8e8f0',
            }}
            itemStyle={{ color }}
            cursor={{ stroke: color, strokeWidth: 1, strokeOpacity: 0.4 }}
            formatter={(val) => [val ?? '', 'Value']}
            labelFormatter={() => ''}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#${gradientId})`}
            dot={false}
            activeDot={{ r: 3, fill: color, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MiniChart;
