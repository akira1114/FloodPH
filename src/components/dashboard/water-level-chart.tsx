'use client';

import { useMemo } from 'react';
import {
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  ComposedChart,
} from 'recharts';
import { HistoricalData } from '@/lib/flood-store';
import { WATER_LEVEL_THRESHOLDS } from '@/lib/flood-utils';

interface WaterLevelChartProps {
  data: HistoricalData[];
  height?: number;
}

// CustomTooltip component moved outside render
function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: { fullTime: string } }> }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border">
        <p className="text-sm font-medium">{payload[0].payload.fullTime}</p>
        <p className="text-sm text-blue-600 dark:text-blue-400">
          Water Level: <span className="font-bold">{payload[0].value?.toFixed(1)} cm</span>
        </p>
        {payload[1] && (
          <p className="text-sm text-cyan-600 dark:text-cyan-400">
            Rainfall: <span className="font-bold">{payload[1].value?.toFixed(1)} mm/h</span>
          </p>
        )}
      </div>
    );
  }
  return null;
}

export function WaterLevelChart({ data, height = 300 }: WaterLevelChartProps) {
  const chartData = useMemo(() => {
    return data.map((d) => ({
      ...d,
      time: new Date(d.timestamp).toLocaleTimeString('en-PH', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      fullTime: new Date(d.timestamp).toLocaleString('en-PH'),
    }));
  }, [data]);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="waterLevelGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="rainfallGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
          </linearGradient>
        </defs>
        
        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
        
        <XAxis
          dataKey="time"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        
        <YAxis
          yAxisId="left"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          domain={[0, 100]}
          tickFormatter={(value) => `${value}`}
        />
        
        <YAxis
          yAxisId="right"
          orientation="right"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          domain={[0, 50]}
          tickFormatter={(value) => `${value}`}
        />
        
        <Tooltip content={<CustomTooltip />} />
        
        {/* Threshold reference lines */}
        <ReferenceLine
          yAxisId="left"
          y={WATER_LEVEL_THRESHOLDS.NORMAL.max}
          stroke="#22c55e"
          strokeDasharray="5 5"
          strokeOpacity={0.5}
        />
        <ReferenceLine
          yAxisId="left"
          y={WATER_LEVEL_THRESHOLDS.ELEVATED.max}
          stroke="#eab308"
          strokeDasharray="5 5"
          strokeOpacity={0.5}
        />
        <ReferenceLine
          yAxisId="left"
          y={WATER_LEVEL_THRESHOLDS.WARNING.max}
          stroke="#f97316"
          strokeDasharray="5 5"
          strokeOpacity={0.5}
        />
        
        {/* Rainfall bars */}
        <Area
          yAxisId="right"
          type="monotone"
          dataKey="rainfall"
          fill="url(#rainfallGradient)"
          stroke="#06b6d4"
          strokeWidth={1}
          fillOpacity={0.5}
        />
        
        {/* Water level area */}
        <Area
          yAxisId="left"
          type="monotone"
          dataKey="waterLevel"
          fill="url(#waterLevelGradient)"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
