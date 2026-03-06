
import React, { useState, useEffect, useCallback } from 'react';
import Hero from './components/Hero';
import RevenueCalculator from './components/RevenueCalculator';
import Schematic from './components/Schematic';
import Comparison from './components/Comparison';
import ValueProposition from './components/ValueProposition';
import FreezeGuard from './components/FreezeGuard';
import GeoTargeting from './components/GeoTargeting';
import LeadPulse from './components/LeadPulse';
import TrustBadge from './components/TrustBadge';
import ContactForm from './components/ContactForm';
import Infrastructure from './components/Infrastructure';
import ServiceArea from './components/ServiceArea';
import LeadAudit from './components/LeadAudit';
import IntelligenceHub from './components/IntelligenceHub';
import { IronCladIcon } from './components/Logo';
import { ArrowRight, Key, ExternalLink, Menu, X, ShieldCheck, Activity, AlertTriangle, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type View = 'LANDING' | 'INFRASTRUCTURE' | 'SERVICE_AREA' | 'AUDIT' | 'INTELLIGENCE';

const App: React.FC = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [checkingKey, setCheckingKey] = useState(true);
  const [currentView, setCurrentView] = useState<View>('LANDING');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const checkKeyStatus = useCallback(async () => {
    try {
      // Small timeout to ensure window.aistudio is populated by the host environment
      await new Promise(resolve => setTimeout(resolve, 500));
      if ((window as any).aistudio && typeof (window as any).aistudio.hasSelectedApiKey === 'function') {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        if (hasKey) {
          setIsInitialized(true);
        }
      }
    } catch (e) {
      console.warn("Auth check initialization delayed or failed", e);
    } finally {
      setCheckingKey(false);
    }
  }, []);

  useEffect(() => {
    checkKeyStatus();
  }, [checkKeyStatus]);

  const handleConnect = async () => {
    try {
      if ((window as any).aistudio && typeof (window as any).aistudio.openSelectKey === 'function') {
        await (window as any).aistudio.openSelectKey();
        setIsInitialized(true);
      }
    } catch (e) {
      console.error("Connection failed", e);
    }
  };

  const navigateTo = (view: View) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (checkingKey) {
    return (
      <div className="min-h-screen bg-base flex flex-col items-center justify-center p-8 text-center">
        <div className="space-y-6">
          <Activity size={48} className="text-iron animate-pulse mx-auto" />
          <p className="text-[10px] font-bold text-muted uppercase tracking-[0.2em] animate-pulse">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-base flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(245,180,0,0.1)_0%,_transparent_50%)]"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-iron/10 blur-[120px] rounded-full animate-pulse"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl space-y-12 relative z-10"
        >
          <IronCladIcon className="w-24 h-24 mx-auto drop-shadow-[0_0_20px_rgba(245,180,0,0.3)]" />
          
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tighter leading-none">
                ACCOUNT <br/> <span className="text-iron">SETUP</span>
              </h1>
              <div className="h-1 w-24 bg-iron mx-auto rounded-full shadow-[0_0_15px_#F5B400]"></div>
            </div>
            
            <p className="text-muted font-bold uppercase tracking-[0.2em] text-[12px] leading-relaxed max-w-sm mx-auto">
              IronClad high-performance visuals require a secure connection. Please connect a verified <span className="text-iron">Google Cloud Project</span> API key to proceed.
            </p>
          </div>

          <div className="flex flex-col gap-6 items-center">
            <button 
              onClick={handleConnect}
              className="group relative bg-iron text-black px-12 py-5 font-display font-black uppercase tracking-widest text-xl shadow-hard hover:translate-y-[-2px] transition-all active:translate-y-0 rounded-button flex items-center gap-4"
            >
              <Key size={20} className="group-hover:rotate-12 transition-transform" /> 
              CONNECT API KEY
            </button>
            
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted hover:text-white text-[10px] font-black uppercase tracking-[0.4em] transition-colors border-b border-transparent hover:border-iron"
            >
              <ExternalLink size={12} /> View Billing Requirements
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-base min-h-screen text-white font-sans selection:bg-iron selection:text-black scroll-smooth">
      <div className="fixed top-0 left-0 right-0 z-[110] bg-base border-b border-border h-8 flex items-center px-6 justify-between overflow-hidden">
        <div className="flex items-center gap-4">
           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
           <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted">REGION: MINNEAPOLIS • v4.2.1</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Activity size={12} className="text-iron" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-iron">STATUS: OPTIMAL</span>
          </div>
          <div className="hidden md:flex items-center gap-2 border-l border-border pl-6">
            <ShieldCheck size={12} className="text-muted" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted">SECURITY: AES-256</span>
          </div>
        </div>
      </div>

      <nav className="fixed top-8 left-0 right-0 z-[100] bg-base/80 backdrop-blur-xl border-b border-border h-16 md:h-20 flex items-center">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <button 
            onClick={() => navigateTo('LANDING')}
            className="flex items-center gap-3 group"
          >
            <IronCladIcon className="w-10 h-10 transition-transform group-hover:scale-110" />
            <div className="text-left">
              <span className="font-display font-black text-xl tracking-tight uppercase block leading-none">IronClad</span>
              <span className="text-[10px] font-bold text-iron tracking-[0.4em] uppercase">MINNEAPOLIS</span>
            </div>
          </button>
          
          <div className="hidden lg:flex items-center gap-10">
             <button onClick={() => navigateTo('INFRASTRUCTURE')} className={`text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${currentView === 'INFRASTRUCTURE' ? 'text-iron' : 'text-muted hover:text-white'}`}>Infrastructure</button>
             <button onClick={() => navigateTo('INTELLIGENCE')} className={`text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${currentView === 'INTELLIGENCE' ? 'text-iron' : 'text-muted hover:text-white'}`}>Intelligence</button>
             <button onClick={() => navigateTo('SERVICE_AREA')} className={`text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${currentView === 'SERVICE_AREA' ? 'text-iron' : 'text-muted hover:text-white'}`}>Service Area</button>
             <button onClick={() => navigateTo('AUDIT')} className="bg-iron text-black px-6 py-2.5 text-[12px] font-black uppercase tracking-widest shadow-hard hover:brightness-105 transition-all rounded-button">Run Free Audit</button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-white">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[150] bg-base flex flex-col items-center justify-center p-8 space-y-10"
          >
            <button onClick={() => navigateTo('LANDING')} className="text-4xl font-display font-black uppercase">Home</button>
            <button onClick={() => navigateTo('INFRASTRUCTURE')} className="text-4xl font-display font-black uppercase">Infrastructure</button>
            <button onClick={() => navigateTo('INTELLIGENCE')} className="text-4xl font-display font-black uppercase">Intelligence</button>
            <button onClick={() => navigateTo('SERVICE_AREA')} className="text-4xl font-display font-black uppercase">Service Area</button>
            <button onClick={() => navigateTo('AUDIT')} className="text-4xl font-display font-black uppercase text-iron italic underline">Run Free Audit</button>
            <button onClick={() => setMobileMenuOpen(false)} className="text-muted font-bold uppercase tracking-widest text-[12px] pt-12">Close Menu</button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-24 md:pt-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {currentView === 'LANDING' && (
              <>
                <Hero />
                <RevenueCalculator />
                <Schematic />
                <ValueProposition />
                <FreezeGuard />
                <Comparison />
                <GeoTargeting />
                <TrustBadge />
                <ContactForm />
              </>
            )}
            {currentView === 'INFRASTRUCTURE' && <Infrastructure onBack={() => navigateTo('LANDING')} />}
            {currentView === 'INTELLIGENCE' && <IntelligenceHub onBack={() => navigateTo('LANDING')} />}
            {currentView === 'SERVICE_AREA' && <ServiceArea onBack={() => navigateTo('LANDING')} />}
            {currentView === 'AUDIT' && <LeadAudit onBack={() => navigateTo('LANDING')} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="py-24 bg-panel border-t border-border relative">
        <div className="container mx-auto px-6 relative z-10">
           <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-20">
              <div className="max-w-md">
                 <div className="flex items-center gap-4 mb-8">
                    <IronCladIcon className="w-10 h-10" />
                    <span className="font-display font-black text-2xl tracking-tighter uppercase">IRONCLAD <span className="text-iron">LEADS</span></span>
                 </div>
                 <p className="text-muted text-sm font-medium leading-relaxed uppercase tracking-wider">
                    Minneapolis Contractor Performance System. Stop donating revenue to your rivals. Slow response is business suicide.
                 </p>
              </div>
              <div className="flex gap-20">
                 <div className="space-y-6">
                    <h5 className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/40">Infrastructure</h5>
                    <ul className="space-y-3 text-[12px] font-bold text-muted uppercase tracking-widest">
                       <li><button onClick={() => navigateTo('INFRASTRUCTURE')} className="hover:text-iron">System Overview</button></li>
                       <li><button onClick={() => navigateTo('INTELLIGENCE')} className="hover:text-iron">Market Intelligence</button></li>
                       <li><button onClick={() => navigateTo('SERVICE_AREA')} className="hover:text-iron">Minneapolis Service Area</button></li>
                       <li><button onClick={() => navigateTo('AUDIT')} className="hover:text-iron">Revenue Audit</button></li>
                    </ul>
                 </div>
              </div>
           </div>

           <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
             <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.4em]">
               &copy; {new Date().getFullYear()} IRONCLAD SYSTEM • ONE PRO PER ZIP POLICY
             </p>
           </div>
        </div>
      </footer>

      <LeadPulse />
      
      {currentView === 'LANDING' && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden fixed bottom-6 left-6 right-6 z-[99]"
        >
           <button 
            onClick={() => navigateTo('AUDIT')}
            className="w-full bg-iron text-black font-display font-black py-6 uppercase tracking-widest shadow-hard flex items-center justify-center gap-3 active:scale-95 text-xl rounded-button"
           >
             RUN FREE AUDIT <ArrowRight size={22} />
           </button>
        </motion.div>
      )}
    </div>
  );
};

export default App;
