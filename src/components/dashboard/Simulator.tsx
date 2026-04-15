'use client';

import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AIEngineInput } from '@/lib/ai-engine';
import { Sparkles, Terminal, Activity, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface SimulatorProps {
  inputs: AIEngineInput;
  onInputChange: (key: keyof AIEngineInput, value: number) => void;
  isAnalyzing: boolean;
}

export function Simulator({ inputs, onInputChange, isAnalyzing }: SimulatorProps) {
  return (
    <Card className="glass h-full overflow-hidden border-primary/20">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 text-primary mb-1">
          <Terminal className="h-4 w-4" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Input Simulator</span>
        </div>
        <CardTitle className="text-xl flex items-center justify-between">
          What-If Engine
          {isAnalyzing && (
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Sparkles className="h-4 w-4 text-primary" />
            </motion.div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-400" />
              Tasks Completed
            </Label>
            <span className="text-xs font-mono bg-blue-400/10 text-blue-400 px-2 py-0.5 rounded">{inputs.tasks}</span>
          </div>
          <Slider
            value={[inputs.tasks]}
            min={0}
            max={100}
            step={1}
            onValueChange={(val) => onInputChange('tasks', Array.isArray(val) ? val[0] : val)}
            className="[&_[role=slider]]:bg-blue-400"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Terminal className="h-4 w-4 text-purple-400" />
              PR Reviews
            </Label>
            <span className="text-xs font-mono bg-purple-400/10 text-purple-400 px-2 py-0.5 rounded">{inputs.prs}</span>
          </div>
          <Slider
            value={[inputs.prs]}
            min={0}
            max={100}
            step={1}
            onValueChange={(val) => onInputChange('prs', Array.isArray(val) ? val[0] : val)}
            className="[&_[role=slider]]:bg-purple-400"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4 text-emerald-400" />
              Attendance
            </Label>
            <span className="text-xs font-mono bg-emerald-400/10 text-emerald-400 px-2 py-0.5 rounded">{inputs.attendance}%</span>
          </div>
          <Slider
            value={[inputs.attendance]}
            min={0}
            max={100}
            step={1}
            onValueChange={(val) => onInputChange('attendance', Array.isArray(val) ? val[0] : val)}
            className="[&_[role=slider]]:bg-emerald-400"
          />
        </div>

        <div className="pt-6 border-t border-white/5 mt-4">
          <div className="rounded-xl bg-white/5 p-4 text-[10px] space-y-2 opacity-60 font-mono">
            <p className="text-primary font-bold">// ANALYTIC PARAMETERS</p>
            <p>Normalization: min-max_scaled</p>
            <p>Processing: rule_based_inference</p>
            <p>Wait state: {isAnalyzing ? 'ACTIVE' : 'IDLE'}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
