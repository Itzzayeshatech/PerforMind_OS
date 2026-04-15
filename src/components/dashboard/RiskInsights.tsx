'use client';

import { AIEngineOutput } from '@/lib/ai-engine';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Zap, Target, Lightbulb, AlertTriangle, TrendingUp } from 'lucide-react';

interface RiskInsightsProps {
  result: AIEngineOutput | null;
  isAnalyzing: boolean;
}

export function RiskInsights({ result, isAnalyzing }: RiskInsightsProps) {
  if (!result) return null;

  return (
    <div className="space-y-6">
      {/* Future Prediction Visibility */}
      <AnimatePresence>
        {!isAnalyzing && result.prediction !== result.score && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.9 }}
            animate={{ opacity: 1, height: 'auto', scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.9 }}
            className="mb-6"
          >
            <Card className={`glass p-4 border flex items-center gap-3 relative overflow-hidden ${
              result.prediction < result.score 
                ? 'border-red-500/50 bg-red-500/10' 
                : 'border-emerald-500/50 bg-emerald-500/10'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
              {result.prediction < result.score ? (
                <AlertTriangle className="h-6 w-6 text-red-500 shrink-0" />
              ) : (
                <TrendingUp className="h-6 w-6 text-emerald-500 shrink-0" />
              )}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider">Predictive Trend Alert</h3>
                <p className="text-xs text-white/80 mt-1">
                  At current trajectory, performance is forecasted to {result.prediction < result.score ? 'drop' : 'rise'} to <span className="font-bold text-lg font-mono px-1">{result.prediction}</span> in the next period.
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DecisionGuard Bias Detection */}
      <Card className={`glass p-5 border-l-4 transition-all relative overflow-hidden group ${result.biasFlag ? 'border-l-yellow-500 hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]' : 'border-l-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]'}`}>
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none group-hover:scale-110 transition-transform">
           <ShieldCheck className="w-24 h-24" />
        </div>
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-2">
            <ShieldCheck className={`h-5 w-5 ${result.biasFlag ? 'text-yellow-500' : 'text-emerald-500'}`} />
            <h3 className="font-bold text-sm uppercase tracking-wider">DecisionGuard™</h3>
          </div>
          <Badge variant={result.biasFlag ? "outline" : "default"} className={`px-3 py-1 text-[10px] tracking-wider font-bold ${result.biasFlag ? "border-yellow-500 bg-yellow-500/10 text-yellow-500 animate-pulse" : "bg-emerald-500/20 text-emerald-400 border-none"}`}>
            {result.biasFlag ? '🚨 BIAS DETECTED' : '🛡️ BIAS-FREE'}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed relative z-10">
          {result.biasFlag 
            ? "Warning: Single metric dominance detected. The AI system has flagged potential bias in this evaluation. We recommend investigating the skewed data."
            : "✓ Evaluation is balanced across all tracked signals. No systemic bias detected in the current simulation constraints."}
        </p>
      </Card>

      {/* Strengths & Weaknesses */}
      <Card className="glass p-5 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider">Top Signals</h3>
          </div>
          <div className="space-y-2">
            {result.strengths.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10"
              >
                <Zap className="h-3 w-3 text-emerald-400 mt-1 shrink-0" />
                <span className="text-xs text-emerald-100/80 leading-snug">{s}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-4 w-4 text-red-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider">Risk Factors</h3>
          </div>
          <div className="space-y-2">
            {result.weaknesses.map((w, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="flex items-start gap-3 p-2 rounded-lg bg-red-500/5 border border-red-500/10"
              >
                <ShieldAlert className="h-3 w-3 text-red-400 mt-1 shrink-0" />
                <span className="text-xs text-red-100/80 leading-snug">{w}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </Card>

      {/* Adaptive Recommendations */}
      <Card className="glass p-5 bg-primary/5 border-primary/20">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary">AI Recommendations</h3>
        </div>
        <div className="space-y-4">
          {result.recommendations.map((r, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-mono text-muted-foreground uppercase">
                <span>Action Item {i + 1}</span>
                <span className="text-primary">High Priority</span>
              </div>
              <p className="text-xs font-medium text-white/90 leading-relaxed border-l-2 border-primary/40 pl-3">
                {r}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
