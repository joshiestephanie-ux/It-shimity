import React, { useState, useEffect, useCallback } from 'react';
import Hero from './Hero';
import RevenueCalculator from './RevenueCalculator';
import Schematic from './Schematic';
import Comparison from './Comparison';
import ValueProposition from './ValueProposition';
import FreezeGuard from './FreezeGuard';
import GeoTargeting from './GeoTargeting';
import LeadPulse from './LeadPulse';
import TrustBadge from './TrustBadge';
import Infrastructure from './Infrastructure';
import ServiceArea from './ServiceArea';
import LeadAudit from './LeadAudit';
import IntelligenceHub from './IntelligenceHub';
import { IronCladIcon } from './Logo';
import { ArrowRight, Key, ExternalLink, Menu, X, ShieldCheck, Zap } from 'lucide-react';
import { useSound } from '../hooks/useSound';

type View = 'LANDING' | 'INFRASTRUCTURE' | 'SERVICE_AREA' | 'AUDIT' | 'INTEL';

const App: React.FC = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [checkingKey, setCheckingKey] = useState(true);
  const [currentView, setCurrentView] = useState<View>('LANDING');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { playClick, playZap } = useSound();

  const checkKeyStatus = useCallback(async () => {
    try {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (hasKey) setIsInitialized(true);
    } catch (e) {
      console.error("Auth check failed", e);
    } finally {
      setCheckingKey(false);
    }
  }, []);

  useEffect(() => {
    checkKeyStatus();
  }, [checkKeyStatus]);

  const handleHandshake = async () => {
    try {
      await (window as any).aistudio.openSelectKey();
      playZap();
      setIsInitialized(true);
    } catch (e) {
      console.error("Handshake failed", e);
    }
  };

  const navigateTo = (view: View) => {
    playClick();
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isInitialized && !checkingKey) {
    return (
      <div className="min-h-screen bg-base flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
        <div className="max-w-xl space-y-12 relative z-10">
          <IronCladIcon className="w-24 h-24 mx-auto" />
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tighter leading-none">
              SECURE <br/> <span className="text-iron">HANDSHAKE</span>
            </h1>
            <p className="text-muted font-bold uppercase tracking-[0.2em] text-[12px] leading-relaxed max-w-sm mx-auto">
              IronClad visual infrastructure requires a verified Google Cloud Project API key to establish a secure encrypted session.
            </p>
          </div>
          <div className="flex flex-col gap-6 items-center">
            <button 
              onClick={handleHandshake}
              className="bg-iron text-black px-12 py-5 font-display font-black uppercase tracking-widest text-xl shadow-hard hover:translate-y-[-1px] transition-all active:translate-y-0 rounded-button"
            >
              CONNECT SYSTEM KEY
            </button>
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted hover:text-white text-[12px] font-bold uppercase tracking-[0.4em] transition-colors"
            >
              <ExternalLink size={14} className="inline mr-2" /> View Billing Requirements
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-base min-h-screen text-white font-sans selection:bg-iron selection:text-black">
      {/* Top Utility Line */}
      <div className="fixed top-0 left-0 right-0 z-[110] bg-base border-b border-border h-8 flex items-center px-6 justify-end">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
            <span className="tag-engraved">MN_EDGE_NODE: ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={12} className="text-iron" />
            <span className="tag-engraved">RESPONSE_PROTOCOL: ARMED</span>
          </div>
        </div>
      </div>

      <nav className="fixed top-8 left-0 right-0 z-[100] glass-panel scanline border-b border-border h-16 md:h-20 flex items-center">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <button 
            onClick={() => navigateTo('LANDING')}
            className="flex items-center gap-3 group"
          >
            <IronCladIcon className="w-8 h-8" />
            <div className="text-left">
              <span className="font-display font-black text-xl tracking-tight uppercase block leading-none">IronClad</span>
              <span className="text-[10px] font-bold text-iron tracking-[0.4em] uppercase">MINNEAPOLIS_HQ</span>
            </div>
          </button>
          
          <div className="hidden lg:flex items-center gap-10">
             <button onClick={() => navigateTo('INFRASTRUCTURE')} className={`text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${currentView === 'INFRASTRUCTURE' ? 'text-iron' : 'text-muted hover:text-white'}`}>Infrastructure</button>
             <button onClick={() => navigateTo('SERVICE_AREA')} className={`text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${currentView === 'SERVICE_AREA' ? 'text-iron' : 'text-muted hover:text-white'}`}>Service Area</button>
             <button onClick={() => navigateTo('INTEL')} className={`text-[12px] font-bold uppercase tracking-[0.1em] transition-colors ${currentView === 'INTEL' ? 'text-iron' : 'text-muted hover:text-white'}`}>Intel Hub</button>
             <button onClick={() => navigateTo('AUDIT')} className="bg-iron text-black px-6 py-2.5 text-[12px] font-black uppercase tracking-widest shadow-hard hover:brightness-105 transition-all rounded-button">Run Free Audit</button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-white">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[150] bg-base flex flex-col items-center justify-center p-8 space-y-8 animate-in fade-in duration-300">
          <button onClick={() => navigateTo('LANDING')} className="text-4xl font-display font-black uppercase">Home</button>
          <button onClick={() => navigateTo('INFRASTRUCTURE')} className="text-4xl font-display font-black uppercase">System Spec</button>
          <button onClick={() => navigateTo('SERVICE_AREA')} className="text-4xl font-display font-black uppercase">Territory Matrix</button>
          <button onClick={() => navigateTo('AUDIT')} className="text-4xl font-display font-black uppercase text-iron italic underline">Run Free Audit</button>
          <button onClick={() => setMobileMenuOpen(false)} className="text-muted font-bold uppercase tracking-widest text-[12px] pt-12">Close System Menu</button>
        </div>
      )}

      <main className="pt-24 md:pt-28">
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
          </>
        )}
        {currentView === 'INFRASTRUCTURE' && <Infrastructure onBack={() => navigateTo('LANDING')} />}
        {currentView === 'SERVICE_AREA' && <ServiceArea onBack={() => navigateTo('LANDING')} />}
        {currentView === 'AUDIT' && <LeadAudit onBack={() => navigateTo('LANDING')} />}
        {currentView === 'INTEL' && <IntelligenceHub onBack={() => navigateTo('LANDING')} />}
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
                    Minneapolis Contractor Performance Infrastructure. Stop donating revenue to your rivals. High-latency response is business suicide.
                 </p>
              </div>
              <div className="flex gap-20">
                 <div className="space-y-6">
                    <h5 className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/40">Infrastructure</h5>
                    <ul className="space-y-3 text-[12px] font-bold text-muted uppercase tracking-widest">
                       <li><button onClick={() => navigateTo('INFRASTRUCTURE')} className="hover:text-iron">System Topology</button></li>
                       <li><button onClick={() => navigateTo('SERVICE_AREA')} className="hover:text-iron">Minneapolis Matrix</button></li>
                       <li><button onClick={() => navigateTo('AUDIT')} className="hover:text-iron">Revenue Audit</button></li>
                    </ul>
                 </div>
              </div>
           </div>

           <div className="pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
             <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.4em]">
               &copy; {new Date().getFullYear()} IRONCLAD INFRASTRUCTURE • ONE PRO PER ZIP POLICY
             </p>
           </div>
        </div>
      </footer>

      <LeadPulse />
      
      {currentView === 'LANDING' && (
        <div className="lg:hidden fixed bottom-6 left-6 right-6 z-[99]">
           <button 
            onClick={() => navigateTo('AUDIT')}
            className="w-full bg-iron text-black font-display font-black py-6 uppercase tracking-widest shadow-hard flex items-center justify-center gap-3 active:scale-95 text-xl rounded-button"
           >
             RUN FREE AUDIT <ArrowRight size={22} />
           </button>
        </div>
      )}
    </div>
  );
};

export default App;