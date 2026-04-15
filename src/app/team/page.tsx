'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  BrainCircuit, 
  LogOut, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import employees from '@/data/employees.json';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, Cell, PieChart, Pie } from 'recharts';

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState('all');

  const riskDistribution = [
    { name: 'Low Risk', value: 3, color: '#10b981' },
    { name: 'Medium Risk', value: 2, color: '#f59e0b' },
    { name: 'High Risk', value: 1, color: '#ef4444' },
  ];

  const avgScore = Math.round(employees.reduce((acc, curr) => acc + curr.tasks, 0) / employees.length);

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
          <Link href="/dashboard" className="w-full">
            <NavItem icon={<LayoutDashboard />} label="Dashboard" />
          </Link>
          <NavItem icon={<Users />} label="Team Intelligence" active />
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
      <main className="flex-1 overflow-y-auto relative p-6 lg:p-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        
        <header className="mb-10">
          <h1 className="text-3xl font-bold">Team Intelligence</h1>
          <p className="text-muted-foreground mt-1">Collective performance signals across the organization</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass p-4 border-l-4 border-l-primary">
            <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Team Average Score</p>
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold font-mono text-primary">{avgScore}</span>
              <div className="flex items-center gap-1 text-emerald-400 text-xs py-1 px-2 bg-emerald-400/10 rounded-full">
                <ArrowUpRight className="h-3 w-3" />
                +2.4%
              </div>
            </div>
          </Card>
          <Card className="glass p-4 border-l-4 border-l-emerald-500">
            <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Burnout Safeguard</p>
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold font-mono text-emerald-500">92%</span>
              <span className="text-[10px] text-muted-foreground uppercase font-mono">Secure</span>
            </div>
          </Card>
          <Card className="glass p-4 border-l-4 border-l-yellow-500">
            <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Active Risk Flags</p>
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold font-mono text-yellow-500">3</span>
              <span className="text-[10px] text-muted-foreground uppercase font-mono text-yellow-500/80 underline decoration-dotted">Review Required</span>
            </div>
          </Card>
          <Card className="glass p-4 border-l-4 border-l-purple-500">
            <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Review Consistency</p>
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold font-mono text-purple-500">0.98</span>
              <span className="text-[10px] text-muted-foreground uppercase font-mono">Bias Minimized</span>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Risk Heatmap & List */}
          <div className="lg:col-span-8">
            <Card className="glass h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Personnel Dynamics Heatmap</CardTitle>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="bg-white/5 border border-white/10">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="product">Product</TabsTrigger>
                    <TabsTrigger value="platform">Platform</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent>
                <TooltipProvider>
                  <div className="space-y-4">
                    {employees
                      .filter(emp => activeTab === 'all' || emp.department.toLowerCase() === activeTab)
                      .map((emp, i) => (
                      <Tooltip key={emp.id}>
                        <TooltipTrigger>
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="group flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10 cursor-help"
                          >
                            <div className="flex items-center gap-4">
                              <div className="relative">
                                <Avatar className="h-10 w-10 border-2 border-primary/20">
                                  <AvatarFallback>{emp.name[0]}</AvatarFallback>
                                </Avatar>
                                <div className={`absolute -bottom-1 -right-1 w-3.3 h-3.3 rounded-full border-2 border-black ${
                                  emp.tasks > 85 ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : emp.tasks > 65 ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b]' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'
                                }`} />
                              </div>
                              <div>
                                <p className="font-semibold text-sm">{emp.name}</p>
                                <p className="text-xs text-muted-foreground">{emp.role} • {emp.department}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-8">
                              <div className="hidden md:block text-right">
                                <p className="text-xs font-mono text-muted-foreground uppercase">Output Trend</p>
                                <div className="flex gap-1 mt-1">
                                  {emp.trend.slice(-5).map((t, idx) => (
                                    <div 
                                      key={idx} 
                                      className="w-4 h-4 rounded-sm" 
                                      style={{ 
                                        backgroundColor: t > 85 ? '#10b981' : t > 65 ? '#f59e0b' : '#ef4444',
                                        opacity: 0.3 + (idx * 0.15)
                                      }} 
                                    />
                                  ))}
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-xs font-mono text-muted-foreground uppercase">Score</p>
                                <p className={`text-sm font-bold font-mono ${
                                  emp.tasks > 85 ? 'text-emerald-400' : emp.tasks > 65 ? 'text-amber-400' : 'text-red-400'
                                }`}>{emp.tasks}</p>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                            </div>
                          </motion.div>
                        </TooltipTrigger>
                        <TooltipContent side="left" className="glass border-white/20 p-3">
                          <div className="space-y-1">
                            <p className="font-bold text-sm">{emp.name}</p>
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${emp.tasks > 85 ? 'bg-emerald-500' : emp.tasks > 65 ? 'bg-amber-500' : 'bg-red-500'}`} />
                              <p className="text-xs">Risk Level: {emp.tasks > 85 ? 'Optimized' : emp.tasks > 65 ? 'Baseline' : 'Critical'}</p>
                            </div>
                            <p className="text-[10px] text-muted-foreground">Historical Avg: {Math.round(emp.trend.reduce((a,b)=>a+b,0)/emp.trend.length)}</p>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </TooltipProvider>
              </CardContent>
            </Card>
          </div>

          {/* Distribution Charts */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="glass p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Risk Attribution</h3>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskDistribution}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {riskDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {riskDistribution.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-muted-foreground">{item.name}</span>
                    </div>
                    <span className="text-xs font-mono">{item.value} Org Units</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="glass p-6 bg-primary/5 border-primary/20">
              <div className="flex items-center gap-2 mb-4 text-primary">
                <TrendingUp className="h-4 w-4" />
                <h3 className="text-sm font-bold uppercase tracking-widest">OrgPulse™ Alerts</h3>
              </div>
              <div className="space-y-4">
                <motion.div 
                  animate={{ scale: [1, 1.02, 1] }} 
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.1)]"
                >
                  <div className="flex items-center gap-2 text-red-500 mb-2">
                    <AlertCircle className="h-4 w-4 animate-pulse" />
                    <p className="text-xs font-bold uppercase tracking-wider">Consistency Breach</p>
                  </div>
                  <p className="text-xs text-red-100/80 leading-relaxed font-medium">3 members in Growth team showing declining PR velocity. Performance risk is high.</p>
                </motion.div>
                
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                  <div className="flex items-center gap-2 text-emerald-500 mb-2">
                    <TrendingUp className="h-4 w-4" />
                    <p className="text-xs font-bold uppercase tracking-wider">Surge Detected</p>
                  </div>
                  <p className="text-xs text-emerald-100/80 leading-relaxed font-medium">Alex Rivera exceeds performance baseline by 18%. Potential for technical leadership.</p>
                </div>
              </div>
            </Card>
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
