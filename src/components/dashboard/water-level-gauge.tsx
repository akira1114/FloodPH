'use client';

import { motion } from 'framer-motion';
import { WATER_LEVEL_THRESHOLDS, getWaterLevelColor } from '@/lib/flood-utils';

interface WaterLevelGaugeProps {
  level: number;
  maxLevel?: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function WaterLevelGauge({ 
  level, 
  maxLevel = 150, 
  showLabel = true,
  size = 'md' 
}: WaterLevelGaugeProps) {
  const percentage = Math.min((level / maxLevel) * 100, 100);
  const status = level < 30 ? 'NORMAL' : level < 50 ? 'ELEVATED' : level < 80 ? 'WARNING' : 'CRITICAL';
  const color = getWaterLevelColor(status);
  
  const sizeClasses = {
    sm: 'h-24 w-8',
    md: 'h-32 w-10',
    lg: 'h-40 w-12',
  };

  const getLevelColor = (threshold: keyof typeof WATER_LEVEL_THRESHOLDS) => {
    return WATER_LEVEL_THRESHOLDS[threshold].color;
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`relative ${sizeClasses[size]} rounded-full bg-muted border-2 border-border overflow-hidden`}>
        {/* Threshold markers */}
        <div className="absolute inset-0 flex flex-col justify-between py-1 pointer-events-none">
          <div className="h-[20%] w-full border-b border-dashed border-red-400/30" />
          <div className="h-[26.67%] w-full border-b border-dashed border-orange-400/30" />
          <div className="h-[13.33%] w-full border-b border-dashed border-yellow-400/30" />
        </div>
        
        {/* Water level fill */}
        <div className="absolute bottom-0 left-0 right-0">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-full rounded-full"
            style={{ 
              backgroundColor: color,
              boxShadow: `0 0 20px ${color}40`,
            }}
          >
            {/* Wave animation */}
            <div className="absolute top-0 left-0 right-0 h-2 overflow-hidden">
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                style={{ width: '200%' }}
              />
            </div>
          </motion.div>
        </div>
        
        {/* Level indicator line */}
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute left-0 right-0 h-0.5 bg-white/80"
          style={{ bottom: `${percentage}%` }}
        />
      </div>
      
      {showLabel && (
        <div className="text-center">
          <div className="text-lg font-bold" style={{ color }}>
            {level.toFixed(0)} cm
          </div>
          <div className="text-xs text-muted-foreground">
            {WATER_LEVEL_THRESHOLDS[status].label}
          </div>
        </div>
      )}
    </div>
  );
}
