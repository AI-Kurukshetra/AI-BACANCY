'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, User, BrainCircuit, Activity, HeartPulse } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

type AiChatModalProps = {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
};

// Simulated mock responses to make the UX feel alive
const MOCK_RESPONSES: Record<string, string> = {
  "Show delays impacting OR-03": "Currently, OR-03 is experiencing a 31-minute delay due to prolonged instrument sterilization from the previous case. The patient (MRN: 889102) is ready in pre-op bay 4. I recommend preparing an alternate surgical tray to expedite turnover.",
  "List patients pending consent": "There are 2 patients currently pending consent for today's schedule:\n\n• Sarah Jenkins (Room 412) - Dr. Martinez is en route to obtain.\n• Robert Chen (Pre-op Bay 2) - Pending legal guardian signature.",
  "default": "I'm analyzing the real-time OR data for your request... Based on the current perioperative schedule and live feeds, everything is proceeding within normal parameters. Can I assist you with specific scheduling conflicts or patient statuses?"
};

export function AiChatModal({ isOpen, onClose, initialPrompt }: AiChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hello! I am your SurgiFlow AI Command Assistant. I can analyze OR utilization, predict turnover delays, and coordinate your clinical workflow. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Handle initial prompt
  useEffect(() => {
    if (isOpen && initialPrompt) {
      setInput(initialPrompt);
      // Wait a tiny bit for the animation, then auto-send
      setTimeout(() => {
        handleSend(initialPrompt);
      }, 600);
    }
  }, [isOpen, initialPrompt]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const responseContent = MOCK_RESPONSES[text.trim()] || MOCK_RESPONSES.default;
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: responseContent, timestamp: new Date() };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // 1.5s - 2.5s simulated thinking
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-[#1E1915]/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="w-full h-full sm:h-[650px] max-w-[500px] flex flex-col bg-white/95 backdrop-blur-3xl shadow-2xl border border-white/60 sm:rounded-[32px] pointer-events-auto overflow-hidden relative"
            >
              {/* Complex Interactive Anthropic-style Background Nodes */}
              <div className="absolute top-0 right-0 w-full h-40 overflow-hidden pointer-events-none z-0">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl opacity-70" />
                <div className="absolute top-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-70" />
                
                {/* Floating Connection Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                  <motion.path 
                    d="M-20,40 Q100,10 250,50 T600,30" 
                    fill="none" stroke="url(#grad1)" strokeWidth="1.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: isTyping ? 0.9 : 0.2 }}
                    transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  />
                  <motion.path 
                    d="M-10,80 Q150,120 300,50 T600,80" 
                    fill="none" stroke="url(#grad2)" strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: isTyping ? 0.8 : 0.1 }}
                    transition={{ duration: 3.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
                  />
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#E36C4E" stopOpacity="0" />
                      <stop offset="50%" stopColor="#E36C4E" stopOpacity="1" />
                      <stop offset="100%" stopColor="#8A4C2D" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4A8B71" stopOpacity="0" />
                      <stop offset="50%" stopColor="#4A8B71" stopOpacity="1" />
                      <stop offset="100%" stopColor="#2B6B4A" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Pulsing calculation nodes when typing */}
                <AnimatePresence>
                  {isTyping && (
                    <>
                      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: [1, 1.4, 1], opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute top-[30%] left-[25%] w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_3px_rgba(227,108,78,0.6)]" />
                      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: [1, 1.8, 1], opacity: [0, 0.8, 0] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }} className="absolute top-[45%] right-[30%] w-2 h-2 rounded-full bg-secondary shadow-[0_0_12px_3px_rgba(138,76,45,0.6)]" />
                      <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: [1, 1.5, 1], opacity: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: 0.7 }} className="absolute top-[20%] right-[40%] w-3 h-3 rounded-full bg-warning shadow-[0_0_12px_3px_rgba(235,170,95,0.6)]" />
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Header */}
              <div className="relative flex items-center justify-between px-6 py-5 border-b border-border/50 bg-white/50 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20">
                    <Sparkles className="w-5 h-5 text-white" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1E1915]">SurgiFlow AI</h3>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider flex items-center gap-1">
                      <Activity className="w-3 h-3" /> Online & Monitoring
                    </p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-muted/50 hover:bg-muted text-muted-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Area */}
              <div className="relative flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg, i) => (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i === 0 ? 0.2 : 0 }}
                    className={`flex gap-3 max-w-[88%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-[#1E1915] text-white' : 'bg-primary/10 text-primary border border-primary/20'}`}>
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <BrainCircuit className="w-4 h-4" />}
                    </div>
                    <div className={`rounded-2xl px-5 py-3.5 text-sm shadow-sm z-10 relative ${
                      msg.role === 'user' 
                        ? 'bg-[#1E1915] text-white rounded-tr-sm' 
                        : 'bg-white/80 backdrop-blur-md border border-border/50 text-[#1E1915] rounded-tl-sm'
                    }`}>
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      <span className={`text-[10px] block mt-2 font-medium ${msg.role === 'user' ? 'text-white/40' : 'text-muted-foreground/60'}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[80%]">
                    <div className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                      <BrainCircuit className="w-4 h-4 animate-pulse" />
                    </div>
                    <div className="rounded-2xl px-4 py-4 bg-white border border-border/50 rounded-tl-sm shadow-sm flex items-center gap-1.5">
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-1.5 h-1.5 bg-primary/60 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-1.5 h-1.5 bg-primary/60 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-1.5 h-1.5 bg-primary/60 rounded-full" />
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="relative p-4 bg-white/50 backdrop-blur-md border-t border-border/50">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  className="flex items-center gap-2 bg-white rounded-full border border-border/60 p-1.5 shadow-sm focus-within:border-primary/40 focus-within:shadow-md transition-all"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about OR status, patient delays..."
                    className="flex-1 bg-transparent px-4 py-2 text-sm text-[#1E1915] placeholder:text-muted-foreground focus:outline-none"
                    disabled={isTyping}
                  />
                  <Button 
                    type="submit" 
                    size="icon" 
                    disabled={!input.trim() || isTyping}
                    className="rounded-full w-10 h-10 shadow-md bg-gradient-to-br from-primary to-secondary hover:shadow-lg hover:shadow-primary/20"
                  >
                    <Send className="w-4 h-4 text-white" />
                  </Button>
                </form>
                <div className="mt-3 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                  <HeartPulse className="w-3 h-3" /> Connected to live hospital feed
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
