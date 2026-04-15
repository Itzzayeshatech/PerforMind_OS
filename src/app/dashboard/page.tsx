'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { calculatePerformance, AIEngineInput, AIEngineOutput } from '@/lib/ai-engine';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Settings, Users, LayoutDashboard, LogOut } from 'lucide-react';
import Link from 'next/link';

// Components
import { Simulator } from '@/components/dashboard/Simulator';
import { KPICards } from '@/components/dashboard/KPICards';
import { PerformanceChart } from '@/components/dashboard/PerformanceChart';
import { AIReasoning } from '@/components/dashboard/AIReasoning';
import { RiskInsights } from '@/components/dashboard/RiskInsights';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { AlertTriangle, TrendingUp, Sparkles } from 'lucide-react';
import { AnimatedNumber } from '@/components/ui/animated-number';

export default function DashboardPage() {
  const [inputs, setInputs] = useState<AIEngineInput>({
    tasks: 85,
    prs: 70,
    attendance: 95,
    trend: [70, 75, 80, 82, 85, 88, 85],
  });
  
  const [prevScore, setPrevScore] = useState<number>(80);

  const [aiResult, setAiResult] = useState<AIEngineOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [snapshot, setSnapshot] = useState<AIEngineOutput | null>(null);

  const teamAverage = 82.4; // Base team average
  const teamSize = 12;

  const teamImpact = useMemo(() => {
    if (!aiResult) return 0;
    const delta = aiResult.score - (snapshot?.score || 85);
    return delta / teamSize;
  }, [aiResult, snapshot]);

  // Demo Mode Automation
  useEffect(() => {
    if (!demoMode) return;

    const interval = setInterval(() => {
      const keys: (keyof AIEngineInput)[] = ['tasks', 'prs', 'attendance'];
      const randomKey = keys[Math.floor(Math.random() * keys.length)];
      
      setInputs(prev => {
        const currentVal = prev[randomKey] as number;
        const change = Math.random() > 0.5 ? 5 : -5;
        const nextVal = Math.max(0, Math.min(100, currentVal + change));
        
        return {
          ...prev,
          [randomKey]: nextVal
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [demoMode]);

  // Recalculate performance when inputs change
  useEffect(() => {
    setIsAnalyzing(true);
    const result = calculatePerformance(inputs);
    
    // Simulate AI "thinking" time for the initial load or significant changes
    const timer = setTimeout(() => {
      setAiResult(prev => {
        if (prev) setPrevScore(prev.score);
        return result;
      });
      setIsAnalyzing(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [inputs]);

  const handleInputChange = (key: keyof AIEngineInput, value: number) => {
    setInputs(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="flex h-screen overflow-hidden text-white">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 border-r border-white/10 bg-black/20 backdrop-blur-xl flex flex-col items-center lg:items-start p-4 py-8">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="bg-primary p-2 rounded-xl">
            <BrainCircuit className="h-6 w-6 text-white" />
          </div>
          <span className="font-bold text-xl hidden lg:block">PerforMind</span>
        </div>

        <nav className="flex-1 w-full space-y-2">
          <NavItem icon={<LayoutDashboard />} label="Dashboard" active />
          <Link href="/team" className="w-full">
            <NavItem icon={<Users />} label="Team Intelligence" />
          </Link>
          <NavItem icon={<Settings />} label="System Config" />
        </nav>

        <Link href="/login" className="w-full">
          <div className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer text-muted-foreground hover:text-white">
            <LogOut className="h-5 w-5" />
            <span className="font-medium hidden lg:block">Sign Out</span>
          </div>
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-transparent relative">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold">Performance Intelligence Dashboard</h1>
              <p className="text-muted-foreground mt-1">Real-time agentic evaluation for Engineering Team</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                <div className="flex flex-col items-end">
                  <Label htmlFor="demo-mode" className="text-[10px] font-bold uppercase tracking-wider cursor-pointer">Live Demo Mode</Label>
                  <span className="text-[9px] text-muted-foreground uppercase">{demoMode ? 'Automated' : 'Manual Control'}</span>
                </div>
                <Switch 
                  id="demo-mode" 
                  checked={demoMode} 
                  onCheckedChange={setDemoMode} 
                  className="data-[state=checked]:bg-primary"
                />
              </div>
              <div className="hidden md:flex items-center gap-3">
                <div className="px-4 py-2 rounded-full glass border-white/10 text-xs font-mono">
                  System Status: <span className="text-green-400">OPTIMAL</span>
                </div>
                <div className="px-4 py-2 rounded-full glass border-white/10 text-xs font-mono">
                  Confidence: <span className="text-primary"><AnimatedNumber value={aiResult?.confidence ? Math.round(aiResult.confidence * 100) : 0} />%</span>
                </div>
                {snapshot && (
                   <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSnapshot(null)}
                    className="h-8 text-[10px] uppercase font-bold text-red-400 hover:text-red-300 hover:bg-red-400/10 border border-red-400/20 px-3 rounded-full"
                  >
                    Clear Comparison
                  </Button>
                )}
              </div>
            </div>
          </header>

          {/* High-Impact Prediction Banner */}
          <AnimatePresence>
            {!isAnalyzing && aiResult && aiResult.prediction < aiResult.score && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                className="mb-8"
              >
                <div className="relative overflow-hidden group rounded-2xl bg-red-500/10 border border-red-500/30 p-4 flex items-center justify-between">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite]" />
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="p-3 bg-red-500/20 rounded-xl">
                      <AlertTriangle className="h-6 w-6 text-red-500 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-red-400 tracking-wide uppercase">Critical Trend Prediction</h4>
                      <p className="text-xs text-red-100/70 mt-1 italic">
                        ⚠️ At current trend, performance is predicted to drop to <span className="font-bold text-white text-lg font-mono">{aiResult.prediction}</span> within 2 weeks if no intervention occurs.
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="hidden sm:flex border-red-500/30 text-red-400 hover:bg-red-500/20 glass relative z-10 transition-all hover:scale-105">
                    Mitigate Risk
                  </Button>
                </div>
              </motion.div>
            )}
            
            {!isAnalyzing && aiResult && aiResult.prediction >= aiResult.score && demoMode && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-8"
              >
                <div className="glass border-emerald-500/20 p-3 rounded-2xl flex items-center justify-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/80">Demo Mode Active: Simulating Real-time Signal Flux</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Zone 1: What-If Simulator (Left - 3 columns) */}
            <div className="lg:col-span-3 space-y-6">
              <Simulator 
                inputs={inputs} 
                onInputChange={handleInputChange} 
                isAnalyzing={isAnalyzing}
              />
              <Button 
                onClick={() => setSnapshot(aiResult)}
                disabled={!aiResult || isAnalyzing}
                className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-xs uppercase font-bold tracking-widest py-6 flex items-center gap-2 group"
              >
                <motion.div whileHover={{ scale: 1.2 }}><Sparkles className="h-4 w-4 text-primary" /></motion.div>
                {snapshot ? "Update Comparison Snapshot" : "Capture Current Scenario"}
              </Button>
            </div>

            {/* Zone 2: KPI & Charts (Center - 6 columns) */}
            <div className="lg:col-span-6 space-y-6">
              <KPICards 
                result={aiResult} 
                isAnalyzing={isAnalyzing} 
                previousScore={prevScore} 
                snapshot={snapshot}
                teamImpact={teamImpact}
              />
              
              <Card className="glass p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Performance Velocity</h3>
                  <div className="flex gap-2 text-[10px] font-mono">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> Historical</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400" /> Projected</span>
                  </div>
                </div>
                <div className="h-[300px] w-full">
                  {aiResult && <PerformanceChart trend={inputs.trend} prediction={aiResult.prediction} />}
                </div>
              </Card>

              <AIReasoning 
                explanation={aiResult?.explanation || []} 
                isAnalyzing={isAnalyzing} 
              />
            </div>

            {/* Zone 3: AI Insights & Risks (Right - 3 columns) */}
            <div className="lg:col-span-3 space-y-6">
              <RiskInsights result={aiResult} isAnalyzing={isAnalyzing} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer group ${
      active ? 'bg-primary/20 text-primary ring-1 ring-primary/50' : 'text-muted-foreground hover:bg-white/5 hover:text-white'
    }`}>
      <div className={`h-5 w-5 ${active ? 'text-primary' : 'group-hover:text-white'}`}>
        {icon}
      </div>
      <span className="font-medium hidden lg:block">{label}</span>
    </div>
  );
}
