'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Brain,
  CloudRain,
  Droplets,
  TrendingDown,
  TrendingUp,
  Minus,
  Activity,
  Clock,
  Target,
  Info,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  ComposedChart,
  ReferenceLine,
  Legend,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HistoricalData } from '@/lib/flood-store';

interface PredictiveAnalysisProps {
  historicalData: HistoricalData[];
  currentWaterLevel?: number;
  currentRainfall?: number;
}

// Simple linear regression for prediction
function linearRegression(data: number[]): { slope: number; intercept: number } {
  const n = data.length;
  const xMean = (n - 1) / 2;
  const yMean = data.reduce((a, b) => a + b, 0) / n;
  
  let numerator = 0;
  let denominator = 0;
  
  for (let i = 0; i < n; i++) {
    numerator += (i - xMean) * (data[i] - yMean);
    denominator += (i - xMean) ** 2;
  }
  
  const slope = denominator === 0 ? 0 : numerator / denominator;
  const intercept = yMean - slope * xMean;
  
  return { slope, intercept };
}

// Generate predictions based on historical data
function generatePredictions(historicalData: HistoricalData[]): {
  predictions: Array<{ hour: number; predicted: number; upper: number; lower: number }>;
  trend: 'rising' | 'stable' | 'falling';
  riskLevel: 'low' | 'moderate' | 'high' | 'critical';
  confidence: number;
  peakPrediction: { time: string; level: number };
  recommendations: string[];
} {
  // Extract water levels
  const waterLevels = historicalData.map(d => d.waterLevel);
  const rainfall = historicalData.map(d => d.rainfall);
  
  // Calculate regression
  const { slope, intercept } = linearRegression(waterLevels.slice(-12)); // Last 12 hours
  
  // Generate predictions for next 6 hours
  const predictions = [];
  const currentLevel = waterLevels[waterLevels.length - 1] || 40;
  const avgRainfall = rainfall.slice(-6).reduce((a, b) => a + b, 0) / 6;
  
  for (let i = 1; i <= 6; i++) {
    const basePrediction = slope * (waterLevels.length + i) + intercept;
    
    // Add rainfall influence
    const rainfallFactor = avgRainfall > 20 ? 1.1 : avgRainfall > 10 ? 1.05 : 1;
    const predicted = basePrediction * rainfallFactor;
    
    // Confidence interval
    const uncertainty = (i * 3) + (avgRainfall > 20 ? 10 : 5);
    
    predictions.push({
      hour: i,
      predicted: Math.max(0, Math.min(150, predicted)),
      upper: Math.max(0, Math.min(150, predicted + uncertainty)),
      lower: Math.max(0, Math.min(150, predicted - uncertainty)),
    });
  }
  
  // Determine trend
  const trend = slope > 1 ? 'rising' : slope < -1 ? 'falling' : 'stable';
  
  // Calculate risk level
  const maxPredicted = Math.max(...predictions.map(p => p.predicted));
  let riskLevel: 'low' | 'moderate' | 'high' | 'critical' = 'low';
  if (maxPredicted >= 80) riskLevel = 'critical';
  else if (maxPredicted >= 50) riskLevel = 'high';
  else if (maxPredicted >= 30) riskLevel = 'moderate';
  
  // Confidence based on data consistency
  const variance = waterLevels.slice(-6).reduce((sum, val, _, arr) => {
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    return sum + (val - mean) ** 2;
  }, 0) / 6;
  
  const confidence = Math.max(60, Math.min(95, 100 - Math.sqrt(variance) * 2));
  
  // Peak prediction
  const peakIndex = predictions.findIndex(p => p.predicted === maxPredicted);
  const peakPrediction = {
    time: `+${predictions[peakIndex]?.hour || 1} hour(s)`,
    level: Math.round(maxPredicted),
  };
  
  // Generate recommendations
  const recommendations: string[] = [];
  if (riskLevel === 'critical') {
    recommendations.push('Evacuate residents in low-lying areas immediately');
    recommendations.push('Activate emergency response teams');
    recommendations.push('Issue community-wide alert via all channels');
  } else if (riskLevel === 'high') {
    recommendations.push('Prepare evacuation centers');
    recommendations.push('Alert barangay officials in flood-prone areas');
    recommendations.push('Monitor situation continuously');
  } else if (riskLevel === 'moderate') {
    recommendations.push('Increase monitoring frequency');
    recommendations.push('Pre-position rescue equipment');
    recommendations.push('Issue advisory to residents');
  } else {
    recommendations.push('Continue regular monitoring');
    recommendations.push('Update weather forecast');
  }
  
  if (avgRainfall > 20) {
    recommendations.push('Heavy rainfall expected - prepare for rapid water level rise');
  }
  
  return {
    predictions,
    trend,
    riskLevel,
    confidence,
    peakPrediction,
    recommendations,
  };
}

// Custom tooltip for prediction chart
function PredictionTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border">
        <p className="text-sm font-medium">{label} hours from now</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm" style={{ color: p.color }}>
            {p.name}: <span className="font-bold">{p.value.toFixed(1)} cm</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export function PredictiveAnalysis({ 
  historicalData, 
  currentWaterLevel = 45,
  currentRainfall = 15 
}: PredictiveAnalysisProps) {
  const [selectedModel, setSelectedModel] = useState<'linear' | 'ml'>('linear');
  
  const analysis = useMemo(() => {
    return generatePredictions(historicalData);
  }, [historicalData]);

  // Prepare chart data
  const chartData = useMemo(() => {
    const historical = historicalData.slice(-12).map((d, i) => ({
      hour: i - 11,
      actual: d.waterLevel,
      predicted: null as number | null,
      upper: null as number | null,
      lower: null as number | null,
      label: `${i - 11}h ago`,
    }));
    
    const future = analysis.predictions.map((p, i) => ({
      hour: i + 1,
      actual: null as number | null,
      predicted: p.predicted,
      upper: p.upper,
      lower: p.lower,
      label: `+${i + 1}h`,
    }));
    
    return [...historical, ...future];
  }, [historicalData, analysis.predictions]);

  const getTrendIcon = () => {
    switch (analysis.trend) {
      case 'rising':
        return <TrendingUp className="w-5 h-5 text-red-500" />;
      case 'falling':
        return <TrendingDown className="w-5 h-5 text-green-500" />;
      default:
        return <Minus className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getRiskColor = () => {
    switch (analysis.riskLevel) {
      case 'critical':
        return 'text-red-500';
      case 'high':
        return 'text-orange-500';
      case 'moderate':
        return 'text-yellow-500';
      default:
        return 'text-green-500';
    }
  };

  const getRiskBadge = () => {
    switch (analysis.riskLevel) {
      case 'critical':
        return <Badge variant="destructive">Critical Risk</Badge>;
      case 'high':
        return <Badge variant="warning">High Risk</Badge>;
      case 'moderate':
        return <Badge variant="secondary">Moderate Risk</Badge>;
      default:
        return <Badge variant="default">Low Risk</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="w-6 h-6" />
            Predictive Flood Analysis
          </h2>
          <p className="text-muted-foreground">
            AI-powered flood prediction and risk assessment
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant={selectedModel === 'linear' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedModel('linear')}
          >
            Linear Model
          </Button>
          <Button 
            variant={selectedModel === 'ml' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedModel('ml')}
          >
            ML Enhanced
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {/* Trend */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              {getTrendIcon()}
              Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold capitalize">{analysis.trend}</div>
            <p className="text-xs text-muted-foreground">
              Water level is {analysis.trend}
            </p>
          </CardContent>
        </Card>

        {/* Risk Level */}
        <Card className={analysis.riskLevel === 'critical' ? 'border-red-500' : ''}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className={`w-4 h-4 ${getRiskColor()}`} />
              Risk Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            {getRiskBadge()}
            <p className="text-xs text-muted-foreground mt-2">
              Based on 6-hour forecast
            </p>
          </CardContent>
        </Card>

        {/* Peak Prediction */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-500" />
              Peak Prediction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">{analysis.peakPrediction.level} cm</div>
            <p className="text-xs text-muted-foreground">
              Expected at {analysis.peakPrediction.time}
            </p>
          </CardContent>
        </Card>

        {/* Confidence */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-500" />
              Confidence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">{analysis.confidence.toFixed(0)}%</div>
            <Progress value={analysis.confidence} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Prediction Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-blue-500" />
            Water Level Forecast
          </CardTitle>
          <CardDescription>
            Historical data and 6-hour prediction with confidence interval
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="predictionGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
              
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              
              <YAxis
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                domain={[0, 120]}
                tickFormatter={(value) => `${value}`}
              />
              
              <Tooltip content={<PredictionTooltip />} />
              
              <Legend />
              
              {/* Threshold lines */}
              <ReferenceLine y={30} stroke="#22c55e" strokeDasharray="5 5" strokeOpacity={0.5} />
              <ReferenceLine y={50} stroke="#eab308" strokeDasharray="5 5" strokeOpacity={0.5} />
              <ReferenceLine y={80} stroke="#f97316" strokeDasharray="5 5" strokeOpacity={0.5} />
              <ReferenceLine y={100} stroke="#ef4444" strokeDasharray="5 5" strokeOpacity={0.5} />
              
              {/* Now indicator */}
              <ReferenceLine x="12" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" />
              
              {/* Confidence interval */}
              <Area
                type="monotone"
                dataKey="upper"
                stroke="none"
                fill="url(#confidenceGradient)"
                fillOpacity={1}
              />
              
              {/* Prediction line */}
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="#8b5cf6"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#8b5cf6', strokeWidth: 2 }}
                name="Predicted"
              />
              
              {/* Actual line */}
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#3b82f6' }}
                name="Actual"
              />
            </ComposedChart>
          </ResponsiveContainer>
          
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-blue-500" />
              <span>Historical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-purple-500 border-dashed" style={{ borderStyle: 'dashed' }} />
              <span>Predicted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500/20 rounded" />
              <span>Confidence Interval</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-500" />
            Recommended Actions
          </CardTitle>
          <CardDescription>
            Based on current trends and predictions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {analysis.recommendations.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted"
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  analysis.riskLevel === 'critical' ? 'bg-red-500 text-white' :
                  analysis.riskLevel === 'high' ? 'bg-orange-500 text-white' :
                  analysis.riskLevel === 'moderate' ? 'bg-yellow-500 text-white' :
                  'bg-green-500 text-white'
                }`}>
                  {index + 1}
                </div>
                <p className="text-sm">{rec}</p>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Model Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Model Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 text-sm">
            <div>
              <div className="font-medium">Algorithm</div>
              <div className="text-muted-foreground">Linear Regression with Rainfall Adjustment</div>
            </div>
            <div>
              <div className="font-medium">Data Window</div>
              <div className="text-muted-foreground">12 hours historical data</div>
            </div>
            <div>
              <div className="font-medium">Update Frequency</div>
              <div className="text-muted-foreground">Every 5 minutes</div>
            </div>
          </div>
          <div className="mt-4 p-3 rounded bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 text-xs text-yellow-700 dark:text-yellow-400">
            <strong>Note:</strong> Predictions are based on historical patterns and may not account for sudden weather changes. Always verify with official weather forecasts.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
