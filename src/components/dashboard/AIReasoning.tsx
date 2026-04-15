'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Brain, CheckCircle2, Loader2, Sparkles, Database, Search, ShieldCheck, BarChart3, Activity } from 'lucide-react';
import { useEffect, useState } from 'react';

interface AIReasoningProps {
  explanation: string[];
  isAnalyzing: boolean;
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  return <span>{displayedText}</span>;
}

export function AIReasoning({ explanation, isAnalyzing }: AIReasoningProps) {
  const [visibleSteps, setVisibleSteps] = useState<number>(0);

  useEffect(() => {
    if (isAnalyzing) {
      setVisibleSteps(0);
    } else {
      let current = 0;
      const timeouts: NodeJS.Timeout[] = [];

      const showNextStep = () => {
        if (current < explanation.length) {
          const delay = Math.random() * 600 + 400; // Realistic random delay 400ms-1000ms
          const timeout = setTimeout(() => {
            current++;
            setVisibleSteps(current);
            showNextStep();
          }, delay);
          timeouts.push(timeout);
        }
      };

      showNextStep();
      return () => timeouts.forEach(t => clearTimeout(t));
    }
  }, [isAnalyzing, explanation]);

  const getIcon = (index: number) => {
    const icons = [
      <Database className="h-4 w-4 text-primary" />,
      <Search className="h-4 w-4 text-purple-400" />,
      <BarChart3 className="h-4 w-4 text-blue-400" />,
      <Brain className="h-4 w-4 text-primary" />,
      <Activity className="h-4 w-4 text-emerald-400" />,
      <Sparkles className="h-4 w-4 text-yellow-500" />,
      <ShieldCheck className="h-4 w-4 text-emerald-400" />
    ];
    return icons[index % icons.length];
  };

  const polishedExplanation = (steps: string[]) => {
    if (steps.length === 0) return [];
    const meshSteps = ["SYNCHRONIZING_ORGANIZATIONAL_MESH", "DECODING_PRODUCTIVITY_SIGNALS", ...steps, "MODEL_CONFIDENCE_STABILIZED"];
    const labels: Record<string, string> = {
      "SYNCHRONIZING_ORGANIZATIONAL_MESH": "Syncing System to Enterprise Neural Mesh",
      "DECODING_PRODUCTIVITY_SIGNALS": "Decoding Productivity Sensory Signals",
      "MODEL_CONFIDENCE_STABILIZED": "Confidence Vector Stabilized • Analysis Finalized",
      "EVAL_TASKS": "Synthesizing Output Velocity & Task Complexity",
      "EVAL_PRS": "Analyzing Peer Review Delta & Code Quality Signals",
      "EVAL_ATTENDANCE": "Mapping Attendance Continuity Vectors",
      "TREND_POSITIVE": "System Detects Positive Performance Trajectory",
      "TREND_NEGATIVE": "Anomaly Detected: Negative Velocity Deviation",
      "BURNOUT_RISK": "Critical Safeguard: Burnout Probability Elevated",
      "STABLE": "Signals Indicate High Equilibrium & Stability"
    };
    return meshSteps.map(s => labels[s] || s);
  };

  const finalSteps = polishedExplanation(explanation);

  return (
    <Card className="glass overflow-hidden border-primary/10">
      <div className="bg-primary/5 p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Intelligence Chain</h3>
        </div>
        {isAnalyzing && (
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground animate-pulse">
            <Loader2 className="h-3 w-3 animate-spin" />
            SYNCHRONIZING SIGNALS
          </div>
        )}
      </div>
      <div className="p-4 space-y-4">
        <div className="relative">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-white/5" />
          
          <div className="space-y-6">
            <AnimatePresence>
              {(isAnalyzing ? finalSteps.slice(0, 2) : finalSteps.slice(0, visibleSteps)).map((step, i) => (
                <motion.div
                  key={step + i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-4 relative z-10"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl glass flex items-center justify-center border-white/10 ring-4 ring-black">
                    {i < visibleSteps - 1 || (!isAnalyzing && i === finalSteps.length - 1) ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                    ) : (
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      >
                        {getIcon(i)}
                      </motion.div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-sm font-medium text-white/90">
                      <TypewriterText text={step} />
                    </p>
                    <p className="text-[10px] text-muted-foreground font-mono mt-1">
                      {isAnalyzing && (i === visibleSteps || (i === 1 && isAnalyzing)) ? 'PROCESSING...' : 'VERIFIED • SECURE'}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Card>
  );
}

