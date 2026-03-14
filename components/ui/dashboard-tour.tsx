'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Sparkles, BrainCircuit, Activity, HeartPulse, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

type TourStep = {
  title: string;
  description: string;
  icon: React.ElementType;
};

const TOUR_STEPS: TourStep[] = [
  {
    title: 'Welcome to SurgiFlow Command',
    description: 'Experience the future of perioperative coordination. We have combined real-time OR data with contextual AI to give you an unprecedented view of your surgical floor.',
    icon: Activity,
  },
  {
    title: 'Meet Your AI Assistant',
    description: 'Look for the "Ask SurgiFlow AI" buttons everywhere. Instantly query live schedules, staffing readiness, and patient statuses with a single click.',
    icon: BrainCircuit,
  },
  {
    title: 'Predictive Routing',
    description: 'Our advanced insight engine anticipates turnover delays before they happen. Keep your ORs green and deploy strategies to minimize idle time instantly.',
    icon: Sparkles,
  },
  {
    title: 'Recovery Forecasting',
    description: 'Predict exact bed requirements before the afternoon rush. We calculate safety checklists automatically so nothing falls through the cracks.',
    icon: HeartPulse,
  }
];

export function DashboardTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasSeenTour, setHasSeenTour] = useState(true); // Default true to prevent hydration mismatch, checked in effect.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Commented out local storage check for testing—will always fire
    // const seen = localStorage.getItem('surgiflow_has_seen_tour');
    // if (!seen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    // }
  }, []);

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    setIsOpen(false);
    localStorage.setItem('surgiflow_has_seen_tour', 'true');
  };

  const Icon = TOUR_STEPS[currentStep].icon;

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Subtle Dim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[#1E1915]/20 backdrop-blur-sm pointer-events-none"
          />

          {/* Modal */}
          <div className="fixed inset-x-0 top-[20Vh] z-[201] flex items-start justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-[450px] bg-white/95 backdrop-blur-md shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] border border-border/40 rounded-[32px] pointer-events-auto overflow-hidden relative flex flex-col"
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />

              <div className="relative p-7 flex-1 flex flex-col min-h-[300px]">
                
                {/* Skip button */}
                <button 
                  onClick={handleComplete}
                  className="absolute top-6 right-6 text-muted-foreground hover:text-[#1E1915] font-semibold text-xs uppercase tracking-wider transition-colors z-10"
                >
                  Skip
                </button>

                <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6 mt-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center gap-6"
                    >
                      <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-xl shadow-primary/20 text-white relative">
                        <Icon className="w-8 h-8" />
                        {currentStep === TOUR_STEPS.length - 1 && (
                          <motion.div 
                            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: "spring" }}
                            className="absolute -bottom-2 -right-2 bg-success text-white rounded-full p-0.5 border-2 border-white"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </motion.div>
                        )}
                      </div>
                      <div className="space-y-3">
                        <h2 className="text-2xl font-bold tracking-tight text-[#1E1915]">{TOUR_STEPS[currentStep].title}</h2>
                        <p className="text-[#1E1915]/70 leading-relaxed font-medium">
                          {TOUR_STEPS[currentStep].description}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 flex items-center justify-between">
                  {/* Step indicators */}
                  <div className="flex items-center gap-1.5">
                    {TOUR_STEPS.map((_, idx) => (
                      <motion.div
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentStep ? 'w-6 bg-primary' : 'w-1.5 bg-muted-foreground/30'}`}
                        layoutId={idx === currentStep ? "active-indicator" : undefined}
                      />
                    ))}
                  </div>

                  <Button 
                    onClick={handleNext}
                    size="lg"
                    className="rounded-full shadow-lg shadow-primary/20 bg-gradient-to-br from-primary to-secondary px-6"
                  >
                    {currentStep === TOUR_STEPS.length - 1 ? 'Get Started' : 'Next'} 
                    {currentStep !== TOUR_STEPS.length - 1 && <ChevronRight className="w-4 h-4 ml-1" />}
                  </Button>
                </div>
              </div>

            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
