'use client';

import Link from 'next/link';
import {
  Activity,
  BadgeCheck,
  ClipboardCheck,
  Clock3,
  FolderLock,
  HeartPulse,
  LayoutList,
  ShieldCheck,
  Stethoscope,
  UsersRound,
  ArrowRight,
  Sparkles,
  Zap,
  BarChart3,
  Lock
} from 'lucide-react';
import { motion } from 'framer-motion';

import { FeatureCard } from '@/components/cards/feature-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const featureItems = [
  { title: 'Patient Surgical Dashboard', description: 'Centralized patient perioperative timeline and critical updates.', icon: <HeartPulse className="h-6 w-6" /> },
  { title: 'OR Scheduling & Resource Management', description: 'Coordinate rooms, teams, and case sequencing with conflict prevention.', icon: <LayoutList className="h-6 w-6" /> },
  { title: 'Real-time Operating Room Status', description: 'Monitor room states, surgical phase, and delays in real time.', icon: <Activity className="h-6 w-6" /> },
  { title: 'Surgical Case Documentation', description: 'Track case details and clinical notes with full traceability.', icon: <ClipboardCheck className="h-6 w-6" /> },
  { title: 'Staff & Surgeon Management', description: 'Manage staff assignments, availability, and credential readiness.', icon: <UsersRound className="h-6 w-6" /> },
  { title: 'Pre-operative Checklist System', description: 'Enforce safety protocol completion before case start.', icon: <BadgeCheck className="h-6 w-6" /> },
  { title: 'Instrument Tracking', description: 'Coordinate surgical instrument readiness and availability.', icon: <Stethoscope className="h-6 w-6" /> },
  { title: 'Post-operative Care Monitoring', description: 'Follow post-op transitions and early recovery metrics.', icon: <Clock3 className="h-6 w-6" /> }
];

const logos = ['NorthCare Health', 'City General', 'Apex Hospitals', 'Mercy Surgical Institute', 'Lakeside Medical'];

const testimonials = [
  {
    quote: 'SurgiFlow helped our OR team reduce turnover delays and improve case visibility for surgeons and nursing staff. It’s been a game-changer for our daily operations.',
    author: 'Dr. Sophia Martinez',
    role: 'Chief of Surgery',
    initials: 'SM'
  },
  {
    quote: 'The pre-op checklist workflows have improved safety compliance while keeping daily coordination simple and intuitive for everyone involved.',
    author: 'Rachel Owens',
    role: 'Perioperative Nursing Director',
    initials: 'RO'
  }
];

const pricing = [
  { name: 'Starter', price: '$299', period: '/mo', details: 'For small surgical centers with core perioperative workflows.', features: ['Up to 3 ORs', 'Basic scheduling', 'Daily analytics', 'Email support'] },
  { name: 'Professional', price: '$899', period: '/mo', details: 'For mid-size hospitals requiring advanced operational visibility.', features: ['Up to 15 ORs', 'AI conflict resolution', 'Real-time dashboard', '24/7 Priority support'], popular: true },
  { name: 'Enterprise', price: 'Custom', period: '', details: 'For health systems needing multi-site orchestration and support.', features: ['Unlimited ORs', 'Multi-facility view', 'Custom EHR integration', 'Dedicated success manager'] }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

export default function LandingPage() {
  return (
    <div className="relative pt-20 overflow-hidden bg-background">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-[800px] overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-secondary/15 blur-[120px]" />
        <div className="absolute top-[40%] left-[20%] w-[30%] h-[40%] rounded-full bg-warning/10 blur-[100px]" />
      </div>

      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-32 md:px-6 lg:pt-32 lg:pb-40 container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-8 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span>SurgiFlow Platform V2 is now live</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-[#1E1915] leading-[1.1]">
              AI-Powered <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-warning to-secondary">Surgical Workflow</span> <br/>
              Management
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Optimize operating rooms, reduce delays, and improve patient outcomes using real-time perioperative intelligence designed for modern surgical teams.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
              <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all gap-2" asChild>
                <Link href="/auth/signup">
                  Request Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-border bg-white/50 backdrop-blur-sm hover:bg-white" asChild>
                <Link href="/auth/login">Watch Intro</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative lg:ml-auto w-full max-w-[600px] h-[400px] md:h-[500px]"
          >
            {/* Abstract UI representation */}
            <div className="absolute inset-x-0 bottom-0 top-10 rounded-2xl bg-white shadow-2xl shadow-accent/10 border border-border overflow-hidden">
              <div className="absolute top-0 w-full h-12 bg-[#FDF3ED] border-b border-border flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <div className="w-3 h-3 rounded-full bg-warning" />
                <div className="w-3 h-3 rounded-full bg-success" />
                <div className="ml-4 h-4 w-32 bg-white rounded-md opacity-50" />
              </div>
              <div className="p-6 pt-20 grid grid-cols-2 gap-4 h-full bg-[#FAFAFA]">
                <div className="col-span-2 h-32 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 p-4 flex flex-col justify-end">
                  <div className="w-1/3 h-4 bg-primary/20 rounded-md mb-2" />
                  <div className="w-2/3 h-8 bg-primary/40 rounded-md" />
                </div>
                <div className="h-full rounded-xl bg-white border border-border shadow-sm p-4 space-y-3">
                  <div className="w-1/2 h-3 bg-muted rounded-md" />
                  <div className="w-full h-2 bg-muted/60 rounded-md" />
                  <div className="w-4/5 h-2 bg-muted/60 rounded-md" />
                  <div className="w-full h-2 bg-muted/60 rounded-md" />
                </div>
                <div className="h-full rounded-xl bg-white border border-border shadow-sm p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-10 h-10 rounded-full bg-secondary/30" />
                    <div className="w-16 h-4 bg-success/20 rounded-full" />
                  </div>
                  <div className="w-full h-12 rounded-lg bg-[#FFFAF6] border border-[#F1E5DA]" />
                  <div className="w-full h-12 rounded-lg bg-[#FFFAF6] border border-[#F1E5DA]" />
                </div>
              </div>
            </div>

            {/* Floating metrics */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-6 top-24 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-border flex items-center gap-4 z-10"
            >
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center text-success">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">OR Efficiency</p>
                <p className="text-2xl font-bold text-[#1E1915]">94%</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -right-6 bottom-16 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-border flex items-center gap-4 z-10"
            >
              <div className="w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center text-warning">
                <Clock3 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Turnover Time</p>
                <p className="text-2xl font-bold text-[#1E1915]">-18m</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Logos */}
      <section className="border-y border-[#E9DED5] bg-white/50 backdrop-blur-sm py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">Trusted by leading healthcare systems</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {logos.map((logo) => (
              <span key={logo} className="text-lg md:text-xl font-bold text-[#1E1915]">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase">Platform Capabilities</h2>
          <h3 className="text-4xl lg:text-5xl font-bold text-[#1E1915]">Coordination and clinical clarity in one place</h3>
          <p className="text-lg text-muted-foreground">Everything your surgical team needs to operate at peak efficiency without compromising patient safety.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featureItems.map((item) => (
            <motion.div key={item.title} variants={itemVariants} className="h-full">
              <Card className="h-full border-[#E9DED5] hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-secondary/30 to-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                    {item.icon}
                  </div>
                  <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-muted-foreground leading-relaxed">{item.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Process Visualization - mapped to Solutions */}
      <section id="solutions" className="py-24 bg-[#FAF6F3] border-y border-[#E9DED5] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary/10 to-transparent mix-blend-multiply" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-[#1E1915]">A seamless surgical journey from start to finish</h2>
              <p className="text-lg text-muted-foreground">We abstract away the operational complexity so your clinical staff can focus entirely on the patient.</p>
              
              <div className="space-y-6 pt-4">
                {[
                  { title: 'Intelligent Planning', desc: 'Predictive scheduling maps out the optimal surgical sequence.', icon: <Zap className="w-5 h-5" /> },
                  { title: 'Active Management', desc: 'Real-time updates keep the entire team in sync as cases progress.', icon: <Activity className="w-5 h-5" /> },
                  { title: 'Outcome Tracking', desc: 'Seamlessly capture post-op data for continuous improvement.', icon: <BarChart3 className="w-5 h-5" /> }
                ].map((step, idx) => (
                  <motion.div 
                    key={step.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="flex gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-[#E9DED5]"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white shadow-sm border border-[#E9DED5] flex items-center justify-center text-primary">
                      {step.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#1E1915]">{step.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="relative h-[600px] w-full rounded-3xl bg-white shadow-2xl overflow-hidden border border-[#E9DED5]">
               {/* Illustrative Dashboard Component inside the box */}
               <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-muted/50 to-transparent" />
               <div className="p-8 h-full flex flex-col gap-4 pt-12">
                 {[1, 2, 3, 4, 5].map((i) => (
                   <div key={i} className="w-full flex items-center gap-4 p-4 rounded-xl border border-[#E9DED5] bg-[#FFFAF6]">
                     <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">OR {i}</div>
                     <div className="flex-1 space-y-2">
                       <div className="h-2 w-3/4 bg-muted-foreground/20 rounded-full overflow-hidden">
                         <motion.div 
                           initial={{ width: 0 }}
                           whileInView={{ width: `${Math.random() * 60 + 20}%` }}
                           transition={{ duration: 1.5, delay: 0.5 }}
                           className={`h-full ${i % 2 === 0 ? 'bg-primary' : 'bg-success'}`}
                         />
                       </div>
                       <div className="h-2 w-1/2 bg-muted-foreground/10 rounded-full" />
                     </div>
                     <div className={`px-3 py-1 text-xs font-semibold rounded-full ${i % 2 === 0 ? 'bg-primary/10 text-primary' : 'bg-success/10 text-success'}`}>
                       {i % 2 === 0 ? 'In Progress' : 'Recovery'}
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </section>



      {/* Security & Compliance */}
      <section className="py-24 px-4 container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/5 text-primary mb-2">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1E1915]">Enterprise-grade security built in</h2>
          <p className="text-lg text-muted-foreground">Your patient data is protected by industry-leading security protocols. We exceed HIPAA compliance standards by default.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'HIPAA Compliant', icon: <ShieldCheck className="h-6 w-6" />, desc: 'Fully compliant with all HIPAA regulations and BAA ready.' },
            { title: 'End-to-End Encryption', icon: <FolderLock className="h-6 w-6" />, desc: 'Data is encrypted at rest and in transit using AES-256.' },
            { title: 'Audit Logging', icon: <ClipboardCheck className="h-6 w-6" />, desc: 'Immutable audit trails for all critical actions and data access.' },
            { title: 'Granular Access Control', icon: <UsersRound className="h-6 w-6" />, desc: 'Role-based permissions customizable down to the field level.' }
          ].map((item, idx) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-[#E9DED5] rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-[#FFFAF6] border border-[#F1E5DA] flex items-center justify-center text-[#1E1915] mb-4">
                {item.icon}
              </div>
              <h4 className="font-bold text-[#1E1915] mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-[#FAF6F3] border-y border-[#E9DED5]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-[#1E1915]">Simple, transparent pricing</h2>
            <p className="text-lg text-muted-foreground">Choose the plan that fits the scale of your surgical operations.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricing.map((tier) => (
              <Card key={tier.name} className={`relative flex flex-col h-full border-[#E9DED5] bg-white ${tier.popular ? 'shadow-xl shadow-primary/10 border-primary/50' : 'shadow-sm'}`}>
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary text-white text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full shadow-md">Most Popular</span>
                  </div>
                )}
                <CardHeader className="text-center pt-8 pb-4">
                  <CardTitle className="text-xl text-[#1E1915] mb-2">{tier.name}</CardTitle>
                  <div className="flex items-end justify-center gap-1 font-bold">
                    <span className="text-4xl text-[#1E1915]">{tier.price}</span>
                    <span className="text-muted-foreground mb-1">{tier.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 h-10">{tier.details}</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-4 mb-8 flex-1">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-[#1E1915]">
                        <BadgeCheck className="w-5 h-5 text-success shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full h-12 rounded-xl text-base ${tier.popular ? 'bg-primary hover:bg-primary/90' : 'bg-white text-[#1E1915] border border-border hover:bg-[#FFFAF6]'}`}
                    variant={tier.popular ? "default" : "outline"}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-4 container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase">Testimonials</h2>
          <h3 className="text-4xl font-bold text-[#1E1915]">Trusted by surgical leaders</h3>
          <p className="text-lg text-muted-foreground">Hear how SurgiFlow is transforming daily operations across modern healthcare facilities.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <Card className="h-full border-[#E9DED5] bg-white/80 backdrop-blur-sm p-8 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <blockquote className="space-y-6 flex flex-col h-full justify-between">
                  <p className="text-lg italic text-[#1E1915] leading-relaxed relative z-10">
                    <span className="text-6xl font-serif text-primary/10 absolute -top-6 -left-4 -z-10">"</span>
                    {testimonial.quote}
                  </p>
                  <footer className="flex items-center gap-4 pt-6 border-t border-[#E9DED5]">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary font-bold shadow-sm">
                      {testimonial.initials}
                    </div>
                    <div>
                      <div className="font-bold text-[#1E1915]">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </footer>
                </blockquote>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Extreme CTA Section */}
      <section className="py-24 px-4 container mx-auto relative cursor-default">
        <motion.div 
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-[40px] overflow-hidden bg-[#1E1915] text-white max-w-6xl mx-auto shadow-2xl"
        >
          {/* Intense Dark Gradients */}
          <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[70%] bg-primary/40 rounded-full blur-[120px] mix-blend-screen" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[60%] bg-warning/30 rounded-full blur-[100px] mix-blend-screen" />
            
            {/* Overlay grid pattern */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIvPPHBhdGggZD0iTTAgMGgxdjYwSDB6TTAgMGg2MHYxSDB6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9zdmc+')] opacity-30" />
          </div>
          
          <div className="relative z-10 px-8 py-20 md:py-32 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-white mb-8 shadow-sm">
              <Sparkles className="h-4 w-4 text-warning" />
              <span>Available for deployment today</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-6">
              Command your OR with <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-warning via-primary to-secondary">SurgiFlow.</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-white/70 max-w-2xl mb-12 font-medium">
              Join elite surgical teams running at 94% utilization efficiency. Stop chasing delays and start predicting them.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
              <Button size="lg" className="rounded-full px-10 h-16 text-lg font-bold shadow-[0_0_40px_-10px_rgba(227,108,78,0.8)] bg-gradient-to-b from-primary to-secondary hover:shadow-[0_0_60px_-10px_rgba(227,108,78,1)] hover:-translate-y-1 transition-all group border border-white/20">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-10 h-16 text-lg font-bold border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white hover:text-[#1E1915] transition-all">
                Talk to Sales
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
