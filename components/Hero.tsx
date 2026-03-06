
import React, { useState } from 'react';
import { ArrowRight, Zap, Shield, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroVisual from './HeroVisual';

const TRADES = ['HVAC', 'PLUMBING', 'ROOFING', 'ELECTRICAL'];

const TRADE_CONTENT: Record<string, any> = {
  HVAC: {
    headline: (
      <>
        STOP PHONE TAG.<br/>
        LOCK MISSED CALLS.<br/>
        <span className="text-iron">BOOK MORE AC/FURNACE JOBS.</span>
      </>
    ),
    description: (
      <>
        When you miss a call during a heatwave or freeze, IronClad texts back in <span className="text-iron font-black underline decoration-iron/40 underline-offset-8">15 seconds</span>, qualifies the HVAC lead, and locks the booking before they call your competitor.
      </>
    ),
    features: [
      { icon: <Zap size={20} />, text: "15-second intercept" },
      { icon: <Shield size={20} />, text: "Emergency No-Heat routing" },
      { icon: <CheckCircle size={20} />, text: "Dispatch sync (ServiceTitan)" },
      { icon: <CheckCircle size={20} />, text: "Minneapolis-Local Node" }
    ]
  },
  PLUMBING: {
    headline: (
      <>
        STOP PHONE TAG.<br/>
        LOCK MISSED CALLS.<br/>
        <span className="text-iron">BOOK MORE PLUMBING JOBS.</span>
      </>
    ),
    description: (
      <>
        When you miss a call for a burst pipe or leak, IronClad texts back in <span className="text-iron font-black underline decoration-iron/40 underline-offset-8">15 seconds</span>, qualifies the plumbing emergency, and locks the booking before they call your competitor.
      </>
    ),
    features: [
      { icon: <Zap size={20} />, text: "15-second intercept" },
      { icon: <Shield size={20} />, text: "Emergency Leak routing" },
      { icon: <CheckCircle size={20} />, text: "Dispatch sync (ServiceTitan)" },
      { icon: <CheckCircle size={20} />, text: "Minneapolis-Local Node" }
    ]
  },
  ROOFING: {
    headline: (
      <>
        STOP PHONE TAG.<br/>
        LOCK MISSED CALLS.<br/>
        <span className="text-iron">BOOK MORE ROOFING JOBS.</span>
      </>
    ),
    description: (
      <>
        When you miss a call after a Minneapolis hail storm, IronClad texts back in <span className="text-iron font-black underline decoration-iron/40 underline-offset-8">15 seconds</span>, qualifies the roofing lead, and locks the inspection before they call your competitor.
      </>
    ),
    features: [
      { icon: <Zap size={20} />, text: "15-second intercept" },
      { icon: <Shield size={20} />, text: "Storm Damage routing" },
      { icon: <CheckCircle size={20} />, text: "CRM sync (AccuLynx/JobNimbus)" },
      { icon: <CheckCircle size={20} />, text: "Minneapolis-Local Node" }
    ]
  },
  ELECTRICAL: {
    headline: (
      <>
        STOP PHONE TAG.<br/>
        LOCK MISSED CALLS.<br/>
        <span className="text-iron">BOOK MORE ELECTRICAL JOBS.</span>
      </>
    ),
    description: (
      <>
        When you miss a call for an outage or panel upgrade, IronClad texts back in <span className="text-iron font-black underline decoration-iron/40 underline-offset-8">15 seconds</span>, qualifies the electrical lead, and locks the booking before they call your competitor.
      </>
    ),
    features: [
      { icon: <Zap size={20} />, text: "15-second intercept" },
      { icon: <Shield size={20} />, text: "Emergency Outage routing" },
      { icon: <CheckCircle size={20} />, text: "Dispatch sync (ServiceTitan)" },
      { icon: <CheckCircle size={20} />, text: "Minneapolis-Local Node" }
    ]
  }
};

const Hero: React.FC = () => {
  const [activeTrade, setActiveTrade] = useState('HVAC');
  const content = TRADE_CONTENT[activeTrade];

  return (
    <section className="relative min-h-screen pt-12 md:pt-24 pb-20 bg-base overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-iron/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
             <div className="w-2 h-2 bg-green-500 rounded-full shadow-glow"></div>
             <span className="text-[10px] font-bold text-muted uppercase tracking-widest">STATUS: Optimized for Minneapolis lead behavior.</span>
          </div>
          
          <div className="flex bg-panel border border-border p-1.5 w-full md:w-fit rounded-xl glass-panel relative z-20">
            {TRADES.map((trade) => (
              <button
                key={trade}
                onClick={() => setActiveTrade(trade)}
                className={`relative px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] transition-all flex-1 md:flex-none rounded-lg ${activeTrade === trade ? 'text-black' : 'text-muted hover:text-white'}`}
              >
                {activeTrade === trade && (
                  <motion.div 
                    layoutId="trade-bg"
                    className="absolute inset-0 bg-iron rounded-lg shadow-glow"
                    transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
                  />
                )}
                <span className="relative z-10">{trade}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-16 xl:gap-24 items-center">
          
          <div className="xl:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrade}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="text-huge mb-10 glow-text">
                  {content.headline}
                </h1>

                <div className="max-w-2xl mb-12 space-y-10">
                  <p className="text-xl md:text-3xl text-white font-medium leading-snug tracking-tight">
                    {content.description}
                  </p>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 p-6 glass-panel rounded-xl">
                    {content.features.map((item: any, i: number) => (
                      <li key={i} className="flex items-center gap-4 text-white font-bold uppercase text-[12px] tracking-widest">
                        <span className="text-iron shrink-0 p-1.5 bg-iron/10 rounded-md border border-iron/20">{item.icon}</span> 
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <button className="bg-iron text-black px-10 py-6 font-display font-black text-xl md:text-2xl uppercase tracking-widest shadow-glow hover:bg-white transition-all active:scale-95 rounded-xl flex items-center justify-center gap-4 group">
                RUN FREE LEAD AUDIT <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="glass-panel text-white px-10 py-6 font-bold uppercase text-[12px] md:text-sm tracking-[0.2em] hover:bg-white/10 transition-all rounded-xl">
                CHECK ZIP AVAILABILITY
              </button>
            </motion.div>
            
            <p className="mt-8 text-[11px] text-muted font-bold uppercase tracking-[0.3em] font-mono">
              [ 60 Seconds. No Obligation. No Spam. ]
            </p>
          </div>

          <div className="xl:col-span-5 w-full relative">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.7, delay: 0.3 }}
            >
              <HeroVisual activeTrade={activeTrade} />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
