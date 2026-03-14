'use client';

import Link from 'next/link';
import { HeartPulse, Activity, Clock3 } from 'lucide-react';
import { motion } from 'framer-motion';
import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-secondary/15 blur-[120px]" />
      </div>

      <div className="flex flex-col w-full lg:w-[50%] xl:w-[45%] pb-10">
        <header className="px-6 py-6 md:px-10 md:py-8 w-full z-10 flex items-center justify-between">
          <Link href="/landing" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary text-white shadow-sm">
              <HeartPulse className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#1E1915]">
              Surgi<span className="text-primary">Flow</span>
            </span>
          </Link>
          <Link href="/landing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Back to landing
          </Link>
        </header>
        <div className="flex-1 flex items-center justify-center p-6 sm:p-10 z-10">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>
      </div>

      {/* Modern Illustrative Right Side panel */}
      <aside className="hidden lg:flex flex-1 flex-col relative overflow-hidden bg-[#FAFAFA] border-l border-border p-12 items-center justify-center isolate">
        
        {/* Soft Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-[800px] overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[10%] right-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[100px]" />
          <div className="absolute bottom-[20%] left-[10%] w-[60%] h-[60%] rounded-full bg-secondary/15 blur-[120px]" />
        </div>

        <div className="relative z-10 mb-12 text-center max-w-lg">
          <h2 className="text-3xl font-bold mb-4 tracking-tight text-[#1E1915]">
            Clinical Workflow, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Reimagined</span>
          </h2>
          <p className="text-muted-foreground text-base">
            Secure perioperative operations for surgeons, nurses, and administrators.
          </p>
        </div>

        {/* Unique Auth Section Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative w-full max-w-[550px] h-[400px] mt-4 perspective-1000"
        >
          {/* Main Abstract Container */}
          <div className="absolute inset-0 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_20px_60px_-15px_rgba(227,108,78,0.15)] overflow-hidden flex items-center justify-center p-8">
            <div className="relative w-full h-full">
              
              {/* Animated Floating Bar Chart */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-4 bottom-4 w-32 h-44 bg-white rounded-2xl p-4 shadow-xl border border-border/50 flex flex-col gap-3 justify-end z-10"
              >
                <div className="w-full flex justify-between items-end gap-2 h-24">
                  <motion.div initial={{ height: '30%' }} animate={{ height: '70%' }} transition={{ duration: 1.5, delay: 0.2 }} className="w-full bg-primary/20 rounded-t-md relative overflow-hidden"><div className="absolute bottom-0 w-full h-full bg-primary origin-bottom animate-pulse" /></motion.div>
                  <motion.div initial={{ height: '50%' }} animate={{ height: '100%' }} transition={{ duration: 1.5, delay: 0.4 }} className="w-full bg-secondary/20 rounded-t-md relative overflow-hidden"><div className="absolute bottom-0 w-full h-full bg-secondary origin-bottom" /></motion.div>
                  <motion.div initial={{ height: '20%' }} animate={{ height: '45%' }} transition={{ duration: 1.5, delay: 0.6 }} className="w-full bg-warning/20 rounded-t-md relative overflow-hidden"><div className="absolute bottom-0 w-full h-full bg-warning origin-bottom animate-pulse" /></motion.div>
                </div>
                <div className="h-2 w-3/4 bg-muted rounded-full" />
                <div className="h-2 w-1/2 bg-muted/60 rounded-full" />
              </motion.div>

              {/* Central Abstract Timeline/Workflow */}
              <div className="absolute right-8 top-8 w-64 h-64">
                <div className="relative w-full h-full">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" className="text-muted/40" strokeWidth="1" strokeDasharray="4 4" />
                    <motion.circle 
                      cx="50" cy="50" r="48" 
                      fill="none" stroke="currentColor" 
                      className="text-primary" strokeWidth="2"
                      initial={{ strokeDasharray: "0 300" }}
                      animate={{ strokeDasharray: "150 300" }}
                      transition={{ duration: 2, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  
                  {/* Floating timeline nodes */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: 'spring' }}
                    className="absolute top-[2%] left-[48%] w-8 h-8 rounded-full bg-white shadow-lg border border-primary/20 flex items-center justify-center p-1.5"
                  >
                    <div className="w-full h-full bg-primary rounded-full" />
                  </motion.div>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, type: 'spring' }}
                    className="absolute top-[48%] right-[2%] w-10 h-10 rounded-full bg-white shadow-lg border border-secondary/20 flex items-center justify-center p-2"
                  >
                    <HeartPulse className="w-full h-full text-secondary" />
                  </motion.div>

                  {/* Central Hub */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-[15%] rounded-full bg-gradient-to-tr from-[#FFF3EA] to-white border border-[#E9DED5] shadow-inner p-4"
                  >
                    <div className="w-full h-full rounded-full border border-dashed border-primary/30 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Activity className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Floating notification pill */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-0 bottom-10 bg-white px-4 py-3 rounded-2xl shadow-xl border border-[#F1E5DA] flex items-center gap-3 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
                </div>
                <div>
                  <div className="h-2 w-20 bg-muted-foreground/20 rounded-full mb-1.5" />
                  <div className="h-2 w-12 bg-muted-foreground/10 rounded-full" />
                </div>
              </motion.div>
              
            </div>
          </div>
        </motion.div>

      </aside>
    </div>
  );
}
