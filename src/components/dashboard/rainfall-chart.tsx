'use client';

import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { HistoricalData } from '@/lib/flood-store';
import { RAINFALL_THRESHOLDS } from '@/lib/flood-utils';

interface RainfallChartProps {
  data: HistoricalData[];
  height?: number;
}

function getRainfallColor(rainfall: number): string {
  if (rainfall < RAINFALL_THRESHOLDS.LIGHT.max) return RAINFALL_THRESHOLDS.LIGHT.color;
  if (rainfall < RAINFALL_THRESHOLDS.MODERATE.max) return RAINFALL_THRESHOLDS.MODERATE.color;
  if (rainfall < RAINFALL_THRESHOLDS.HEAVY.max) return RAINFALL_THRESHOLDS.HEAVY.color;
  if (rainfall < RAINFALL_THRESHOLDS.INTENSE.max) return RAINFALL_THRESHOLDS.INTENSE.color;
  return RAINFALL_THRESHOLDS.TORRENTIAL.color;
}

// CustomTooltip component moved outside render
function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: { fullTime: string } }> }) {
  if (active && payload && payload.length) {
    const rainfall = payload[0].value ?? 0;
    let intensity = 'Light';
    if (rainfall >= 40) intensity = 'Torrential';
    else if (rainfall >= 20) intensity = 'Intense';
    else if (rainfall >= 10) intensity = 'Heavy';
    else if (rainfall >= 2.5) intensity = 'Moderate';
    
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border">
        <p className="text-sm font-medium">{payload[0].payload.fullTime}</p>
        <p className="text-sm text-cyan-600 dark:text-cyan-400">
          Rainfall: <span className="font-bold">{rainfall.toFixed(1)} mm/h</span>
        </p>
        <p className="text-xs text-muted-foreground">Intensity: {intensity}</p>
      </div>
    );
  }
  return null;
}

export function RainfallChart({ data, height = 300 }: RainfallChartProps) {
  const chartData = useMemo(() => {
    return data.map((d) => ({
      ...d,
      time: new Date(d.timestamp).toLocaleTimeString('en-PH', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      fullTime: new Date(d.timestamp).toLocaleString('en-PH'),
      intensity: getRainfallColor(d.rainfall),
    }));
  }, [data]);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
        
        <XAxis
          dataKey="time"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        
        <YAxis
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
          domain={[0, 50]}
        />
        
        <Tooltip content={<CustomTooltip />} />
        
        <Bar dataKey="rainfall" radius={[4, 4, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.intensity} fillOpacity={0.8} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
