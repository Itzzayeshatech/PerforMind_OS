'use client';

import { AIEngineOutput } from '@/lib/ai-engine';
import { Card } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, ShieldCheck, AlertTriangle, Zap } from 'lucide-react';
import { AnimatedNumber } from '@/components/ui/animated-number';

interface KPICardsProps {
  result: AIEngineOutput | null;
  isAnalyzing: boolean;
  previousScore?: number;
  snapshot?: AIEngineOutput | null;
  teamImpact?: number;
}

export function KPICards({ result, isAnalyzing, previousScore, snapshot, teamImpact }: KPICardsProps) {
  const delta = (result?.score || 0) - (previousScore || 0);
  const snapshotDelta = snapshot ? (result?.score || 0) - snapshot.score : 0;

  const cards = [
    {
      label: 'Performance Score',
      value: result?.score || 0,
      icon: <Zap className="h-4 w-4 text-yellow-400" />,
      color: 'text-yellow-400',
      unit: '',
    },
    {
      label: 'Intelligence Rating',
      value: result?.rating || 'Calculating...',
      icon: <ShieldCheck className="h-4 w-4 text-primary" />,
      color: 'text-primary',
      unit: '',
      isString: true,
    },
    {
      label: 'Confidence Index',
      value: result?.confidence ? Math.round(result.confidence * 100) : 0,
      icon: <TrendingUp className="h-4 w-4 text-emerald-400" />,
      color: 'text-emerald-400',
      unit: '%',
    },
    {
      label: 'Risk Level',
      value: result?.riskLevel || 'Stable',
      icon: <AlertTriangle className="h-4 w-4 text-red-400" />,
      color: result?.riskLevel === 'Low' ? 'text-emerald-400' : 
             result?.riskLevel === 'Medium' ? 'text-yellow-400' : 'text-red-400',
      unit: '',
      isString: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <Card key={card.label} className="glass p-4 relative overflow-hidden group hover:border-primary/50 transition-all hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:-translate-y-1 duration-300">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {card.label}
            </span>
            <div className={`p-1.5 rounded-lg bg-white/5 ${card.color}`}>
              {card.icon}
            </div>
          </div>
          <div className="flex items-baseline gap-1">
            <AnimatePresence mode="wait">
              {card.isString ? (
                <motion.span
                  key={card.value.toString() + (isAnalyzing ? '-loading' : '')}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`text-2xl font-bold font-mono ${card.color} ${isAnalyzing ? 'animate-pulse' : ''}`}
                >
                  {card.value}
                </motion.span>
              ) : (
                <AnimatedNumber 
                  value={card.value as number}
                  className={`text-2xl font-bold font-mono ${card.color} ${isAnalyzing ? 'animate-pulse' : ''}`}
                />
              )}
            </AnimatePresence>
            <span className="text-xs text-muted-foreground font-mono">{card.unit}</span>
            {card.label === 'Performance Score' && delta !== 0 && !isAnalyzing && (
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ml-2 ${delta > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}
              >
                {delta > 0 ? '+' : ''}{delta}
              </motion.span>
            )}
            {snapshot && card.label === 'Performance Score' && snapshotDelta !== 0 && !isAnalyzing && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[9px] font-mono text-muted-foreground ml-2 border border-white/10 px-1.5 py-0.5 rounded bg-white/5"
              >
                vs Saved: <span className={snapshotDelta > 0 ? 'text-emerald-400' : 'text-red-400'}>{snapshotDelta > 0 ? '+' : ''}{snapshotDelta}</span>
              </motion.span>
            )}
          </div>
          
          {card.label === 'Performance Score' && teamImpact !== undefined && teamImpact !== 0 && (
            <div className={`mt-2 text-[10px] flex items-center gap-1 font-bold ${teamImpact > 0 ? 'text-emerald-400/70' : 'text-red-400/70'}`}>
              <Zap className="h-3 w-3" />
              <span>Org Avg Shift: {teamImpact > 0 ? '+' : ''}{teamImpact.toFixed(2)} pts</span>
            </div>
          )}

          
          {/* Subtle progress bar at bottom */}
          {!card.isString && (
            <div className="absolute bottom-0 left-0 h-0.5 bg-white/5 w-full">
              <motion.div 
                className={`h-full opacity-50 bg-current ${card.color}`}
                initial={{ width: 0 }}
                animate={{ width: `${(card.value as number)}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
