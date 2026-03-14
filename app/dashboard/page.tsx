'use client';

import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  BedDouble,
  CalendarClock,
  HeartPulse,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users
} from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

import { AiChatModal } from '@/components/ui/ai-chat-modal';
import { DashboardTour } from '@/components/ui/dashboard-tour';

import { AppShell } from '@/components/layout/app-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn, formatDateTime } from '@/lib/utils';
import { operatingRoomsData, patientsData, staffData, surgeriesData } from '@/lib/view-data';

const metricCards = [
  { label: "Today's Surgeries", value: '28', delta: '+6%', icon: CalendarClock },
  { label: 'OR Utilization', value: '78%', delta: '+4%', icon: BedDouble },
  { label: 'Staff Ready', value: '22', delta: '+2', icon: Users },
  { label: 'Checklist Health', value: '96%', delta: '+1%', icon: BadgeCheck }
] as const;

const statusTones: Record<string, string> = {
  scheduled: 'bg-[#FDF3ED] text-[#B4582E] border-[#F2D0C0]',
  preparing: 'bg-warning/10 text-warning-foreground border-warning/20',
  in_progress: 'bg-primary/10 text-primary border-primary/20',
  recovery: 'bg-secondary/10 text-secondary-foreground border-secondary/20',
  completed: 'bg-success/10 text-success border-success/20',
  cancelled: 'bg-destructive/10 text-destructive border-destructive/20'
};

const roomTones = {
  available: 'bg-success/10 text-success border-success/20',
  occupied: 'bg-primary/10 text-primary border-primary/20',
  maintenance: 'bg-destructive/10 text-destructive border-destructive/20'
} as const;

const containerMotion = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemMotion = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

export default function DashboardPage() {
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);
  const [initialAiPrompt, setInitialAiPrompt] = useState<string | undefined>();

  const openAiChat = (prompt?: string) => {
    setInitialAiPrompt(prompt);
    setIsAiChatOpen(true);
  };

  return (
    <AppShell title="Surgical Command" subtitle="A calm, modern view of perioperative operations">
      
      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[10%] left-[20%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute top-[30%] -right-[10%] w-[30%] h-[50%] rounded-full bg-secondary/5 blur-[100px]" />
      </div>

      <motion.div variants={containerMotion} initial="hidden" animate="show" className="space-y-6 lg:space-y-8 relative z-10">
        
        {/* Top Hero Overview */}
        <motion.section variants={itemMotion} className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/10 to-transparent blur-3xl rounded-full" />
            <CardContent className="grid gap-6 p-7 lg:grid-cols-[1.2fr_0.8fr] relative z-10">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" /> Live briefing
                </div>
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#1E1915]">Need focus?</h2>
                  <p className="mt-2 text-base text-muted-foreground max-w-sm">
                    Monitor case flow, keep safety checks green, and coordinate OR handoffs with a unified view.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button onClick={() => openAiChat("Review today's surgical schedule")} size="lg" className="rounded-full shadow-lg shadow-primary/20">Review schedule</Button>
                  <Button onClick={() => openAiChat("See current staffing readiness")} variant="outline" size="lg" className="rounded-full bg-white/50 backdrop-blur-sm">See staffing</Button>
                </div>
              </div>
              <div className="space-y-4 rounded-2xl border border-border/60 bg-white/80 backdrop-blur-sm p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Priority queue</p>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 font-semibold px-2 py-0.5">3 cases</Badge>
                </div>
                <div className="space-y-2">
                  {surgeriesData.slice(0, 3).map((surgery) => (
                    <div key={surgery.id} className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-white/60 px-4 py-3 text-sm hover:bg-white transition-colors cursor-default">
                      <div className="min-w-0">
                        <p className="font-bold text-[#1E1915] truncate" title={surgery.procedure}>
                          {surgery.procedure}
                        </p>
                        <p className="text-xs text-muted-foreground truncate" title={`${surgery.operatingRoom} · ${surgery.surgeonName}`}>
                          {surgery.operatingRoom} · {surgery.surgeonName}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded-md">{formatDateTime(surgery.scheduledStart).split(' ')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="flex h-full flex-col justify-between gap-5 p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">AI Operations Assistant</p>
                  <p className="text-2xl font-bold text-[#1E1915]">Need help?</p>
                  <p className="text-sm text-muted-foreground mt-1">Ask SurgiFlow anything about today's schedule.</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-primary to-secondary p-3 shadow-lg shadow-primary/20 text-white">
                  <MessageCircle className="h-6 w-6" />
                </div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-white/80 p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Suggested Prompts</p>
                <div className="space-y-2">
                  <p onClick={() => openAiChat("Show delays impacting OR-03")} className="text-sm text-[#1E1915] font-medium bg-[#FAFAFA] border border-border/50 hover:border-primary/30 p-2.5 rounded-lg cursor-pointer transition-colors truncate">"Show delays impacting OR-03"</p>
                  <p onClick={() => openAiChat("List patients pending consent")} className="text-sm text-[#1E1915] font-medium bg-[#FAFAFA] border border-border/50 hover:border-primary/30 p-2.5 rounded-lg cursor-pointer transition-colors truncate">"List patients pending consent"</p>
                </div>
              </div>
              <Button onClick={() => openAiChat()} variant="default" className="w-full rounded-xl">Open AI Command</Button>
            </CardContent>
          </Card>
        </motion.section>

        {/* Global Metrics */}
        <motion.section variants={itemMotion} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metricCards.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <Card key={metric.label} className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                <CardContent className="space-y-4 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{metric.label}</p>
                    <div className={`rounded-xl p-2.5 ${idx % 2 === 0 ? 'bg-primary/10 text-primary' : 'bg-secondary/20 text-secondary-foreground'}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="flex items-end justify-between">
                    <p className="text-3xl font-bold tracking-tight text-[#1E1915]">{metric.value}</p>
                    <Badge variant="outline" className="bg-success/10 text-success border-success/20 font-bold px-1.5 py-0.5 rounded-md text-xs">{metric.delta}</Badge>
                  </div>
                  <div className="w-full h-1 bg-muted rounded-full overflow-hidden mt-2">
                    <div className={`h-full ${idx % 2 === 0 ? 'bg-primary' : 'bg-secondary'} rounded-full`} style={{ width: metric.value.includes('%') ? metric.value : '70%' }} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </motion.section>

        {/* Core Operations Split */}
        <motion.section variants={itemMotion} className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                Case Flow Monitor <span className="flex h-2 w-2 rounded-full bg-success animate-pulse"></span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 mt-4">
              {surgeriesData.map((surgery) => (
                <div key={surgery.id} className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-white/80 hover:bg-white transition-colors px-5 py-4 text-sm md:flex-row md:items-center md:justify-between shadow-sm">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAFAFA] border border-border">
                      <Activity className="h-5 w-5 text-muted-foreground/50" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-[#1E1915] text-base truncate" title={surgery.procedure}>
                        {surgery.procedure}
                      </p>
                      <p className="text-xs text-muted-foreground truncate" title={`${surgery.patientName} · ${surgery.surgeonName}`}>
                        {surgery.patientName} · <span className="font-medium text-[#1E1915]">{surgery.surgeonName}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn('rounded-lg border px-2.5 py-1 text-xs font-bold uppercase tracking-wider', statusTones[surgery.status])}>
                      {surgery.status.replace('_', ' ')}
                    </span>
                    <span className="text-xs font-bold text-muted-foreground bg-muted/50 px-2 py-1 rounded-md">{formatDateTime(surgery.scheduledStart).split(' ')[1]}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold">OR Readiness</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 mt-4">
                {operatingRoomsData.map((room) => (
                  <div key={room.id} className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-white/80 px-4 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-bold text-[#1E1915] truncate" title={room.roomNumber}>
                        {room.roomNumber}
                      </p>
                      <p className="text-xs text-muted-foreground truncate" title={room.currentCase ?? 'Open for intake'}>
                        {room.currentCase ?? 'Open for intake'}
                      </p>
                    </div>
                    <span className={cn('rounded-lg border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider', roomTones[room.status])}>
                      {room.status}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm">
              <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-bold">Team Pulse</CardTitle>
                <Badge variant="outline" className="bg-success/10 text-success border-success/20 font-semibold">All verified</Badge>
              </CardHeader>
              <CardContent className="space-y-3 mt-4">
                {staffData.map((member) => (
                  <div key={member.id} className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-white/80 px-4 py-3 text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 flex items-center justify-center font-bold text-xs text-[#1E1915]">
                        {member.fullName.charAt(0)}{member.fullName.split(' ')[1]?.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[#1E1915] truncate" title={member.fullName}>
                          {member.fullName}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground truncate" title={member.specialization}>
                          {member.specialization}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-md border border-border bg-white px-2 py-1 text-[10px] font-bold uppercase text-[#1E1915] shadow-sm">
                      {member.availability.replace('_', ' ')}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* Lower Analytics row */}
        <motion.section variants={itemMotion} className="grid gap-6 lg:grid-cols-3">
          <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm relative overflow-hidden">
            <CardHeader className="pb-0 relative z-10">
              <CardTitle className="text-base font-bold text-muted-foreground tracking-wide uppercase">Utilization</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-4 py-8 relative z-10">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-white shadow-inner border border-border/50">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="72" cy="72" r="60" fill="none" className="stroke-muted/50" strokeWidth="12" />
                  <motion.circle cx="72" cy="72" r="60" fill="none" className="stroke-primary" strokeWidth="12" strokeLinecap="round" strokeDasharray="377" initial={{ strokeDashoffset: 377 }} animate={{ strokeDashoffset: 377 * 0.22 }} transition={{ duration: 1.5, ease: 'easeOut' }} />
                </svg>
                <div className="text-center">
                  <span className="text-3xl font-bold tracking-tight text-[#1E1915]">78%</span>
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" /> Average OR usage today
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-bold text-muted-foreground tracking-wide uppercase">Patient Readiness</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {patientsData.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-white/80 px-4 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-bold text-[#1E1915] truncate" title={patient.fullName}>
                      {patient.fullName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate" title={patient.medicalRecordNumber}>
                      MRN: {patient.medicalRecordNumber}
                    </p>
                  </div>
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20 font-bold px-2 py-0.5 rounded-md">Ready</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-bold text-muted-foreground tracking-wide uppercase">Operational Signals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-xl border border-border/50 bg-white/80 px-4 py-3 hover:border-primary/30 transition-colors">
                <span className="text-muted-foreground truncate font-medium" title="Average turnover time">Average turnover time</span>
                <Badge variant="secondary" className="font-bold bg-muted/80">31 mins</Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/50 bg-white/80 px-4 py-3 hover:border-primary/30 transition-colors">
                <span className="text-muted-foreground truncate font-medium" title="Post-op bed availability">Post-op bed availability</span>
                <Badge variant="secondary" className="font-bold bg-muted/80">12 beds</Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/50 bg-white/80 px-4 py-3 hover:border-primary/30 transition-colors">
                <span className="text-muted-foreground truncate font-medium" title="Instrument readiness">Instrument readiness</span>
                <Badge variant="secondary" className="font-bold bg-success/10 text-success border-0">All checked</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Predictive Row */}
        <motion.section variants={itemMotion} className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Card className="border-border/50 bg-white/60 backdrop-blur-xl shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold">Recovery Pipeline Forecast</CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col justify-center rounded-2xl border border-border/50 bg-white/80 p-5 shadow-sm space-y-4 hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                    <HeartPulse className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1E1915]">Beds Required @ 4PM</p>
                    <p className="text-xs font-medium text-muted-foreground mt-0.5">AI confidence 92%</p>
                  </div>
                </div>
                <div className="flex items-end justify-between border-t border-border/50 pt-3 mt-2">
                  <span className="text-2xl font-bold text-[#1E1915]">6 beds</span>
                  <Button onClick={() => openAiChat("View prediction plan for 6 recovery beds needed by 4PM")} variant="ghost" className="p-0 h-auto text-primary text-xs font-bold uppercase hover:bg-transparent hover:text-primary/80">View plan →</Button>
                </div>
              </div>
              
              <div className="flex flex-col justify-center rounded-2xl border border-border/50 bg-white/80 p-5 shadow-sm space-y-4 hover:border-success/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-success/10 p-2.5 text-success">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1E1915]">Safety Checklists</p>
                    <p className="text-xs font-medium text-muted-foreground mt-0.5">Across all active cases</p>
                  </div>
                </div>
                <div className="flex items-end justify-between border-t border-border/50 pt-3 mt-2">
                  <span className="text-lg font-bold text-success">No overdue tasks</span>
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20">All clear</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-[#1E1915] to-[#2C241E] text-white shadow-xl overflow-hidden relative group cursor-pointer">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
            <CardContent className="space-y-4 p-6 relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur-md">
                    <Sparkles className="h-4 w-4 text-secondary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">AI Insight</span>
                </div>
                <p className="text-xl lg:text-2xl font-semibold leading-tight mb-2">Predictive routing suggests OR-02 turnover improvement at 14:30.</p>
                <p className="text-sm text-white/60 font-medium">Coordinate anesthesia and transport to minimize idle time.</p>
              </div>
              <button onClick={() => openAiChat("Execute predictive routing strategy for OR-02 turnover to minimize idle time")} className="flex items-center gap-2 text-sm font-bold text-secondary group-hover:text-primary transition-colors bg-white/5 w-max px-4 py-2 rounded-full backdrop-blur-md mt-4">
                Deploy strategy <ArrowUpRight className="h-4 w-4" />
              </button>
            </CardContent>
          </Card>
        </motion.section>
      </motion.div>

      <AiChatModal 
        isOpen={isAiChatOpen} 
        onClose={() => setIsAiChatOpen(false)} 
        initialPrompt={initialAiPrompt} 
      />
      
      <DashboardTour />
    </AppShell>
  );
}
