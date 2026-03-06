
import React, { useState } from 'react';
import { ArrowLeft, Send, Zap, ShieldCheck } from 'lucide-react';
// Added motion import to support animated progress bar
import { motion } from 'framer-motion';

interface Props {
  onBack: () => void;
}

const LeadAudit: React.FC<Props> = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    trade: '',
    avgJob: '',
    missedCalls: '8',
    email: ''
  });

  const nextStep = () => setStep(s => s + 1);

  const calculateLoss = () => {
    const avg = parseInt(formData.avgJob || '1500');
    const missed = parseInt(formData.missedCalls || '8');
    return avg * missed * 52;
  };

  return (
    <section className="min-h-screen pt-12 pb-24 bg-base">
      <div className="container mx-auto px-6">
        <div className="max-w-[720px] mx-auto">
          
          <div className="flex justify-between items-center mb-16">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-muted text-[10px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors"
            >
              <ArrowLeft size={14} /> BACK TO HOME
            </button>
            <span className="text-[10px] font-bold text-muted uppercase tracking-[0.2em]">ESTIMATED TIME: 45 SECONDS</span>
          </div>

          <div className="industrial-panel p-10 md:p-16 rounded-lg shadow-2xl relative border border-border">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-panel">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: `${(step / 3) * 100}%` }}
                 className="h-full bg-iron"
               />
            </div>

            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-4xl font-display font-black text-white uppercase mb-4 tracking-tight">
                  WHICH TRADE ARE WE <span className="text-iron">PROTECTING?</span>
                </h2>
                <p className="text-muted font-bold uppercase tracking-widest text-[11px] mb-12">
                  Select your primary trade to customize the analysis.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                  {['HVAC', 'PLUMBING', 'ROOFING', 'ELECTRICAL'].map(t => (
                    <button 
                      key={t}
                      onClick={() => setFormData({...formData, trade: t})}
                      className={`py-8 border rounded-button font-black uppercase tracking-widest text-sm transition-all ${formData.trade === t ? 'bg-iron text-black border-iron shadow-glow' : 'bg-panel-light border-border text-muted hover:border-white/20'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <button 
                  disabled={!formData.trade}
                  onClick={nextStep}
                  className="w-full bg-white text-black py-6 font-display font-black uppercase tracking-widest text-xl shadow-hard hover:bg-iron transition-all disabled:opacity-20 rounded-button"
                >
                  Next Step
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-4xl font-display font-black text-white uppercase mb-4 tracking-tight">
                  AUDIT YOUR <span className="text-iron">SCALE.</span>
                </h2>
                <p className="text-muted font-bold uppercase tracking-widest text-[11px] mb-12">
                  These inputs calculate your Minneapolis leakage estimate.
                </p>
                
                <div className="space-y-12 mb-12">
                   <div className="space-y-4">
                      <label className="block text-[11px] font-bold text-muted uppercase tracking-[0.2em]">Average Ticket ($)</label>
                      <input 
                        type="number" placeholder="e.g. 1500"
                        className="w-full bg-base border border-border p-6 text-white font-black text-3xl focus:border-iron outline-none transition-colors rounded-button"
                        value={formData.avgJob}
                        onChange={(e) => setFormData({...formData, avgJob: e.target.value})}
                      />
                   </div>

                   <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <label className="text-[11px] font-bold text-muted uppercase tracking-[0.2em]">Missed Calls / Week</label>
                        <span className="text-iron font-display font-bold text-4xl">{formData.missedCalls}</span>
                      </div>
                      <input 
                        type="range" min="1" max="50" value={formData.missedCalls}
                        onChange={(e) => setFormData({...formData, missedCalls: e.target.value})}
                        className="w-full h-2 bg-base appearance-none cursor-pointer accent-iron rounded-full border border-border"
                      />
                   </div>
                </div>

                <button 
                  disabled={!formData.avgJob}
                  onClick={nextStep}
                  className="w-full bg-iron text-black py-6 font-display font-black uppercase tracking-widest text-xl shadow-hard hover:bg-white transition-all disabled:opacity-20 rounded-button"
                >
                  Calculate Results
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="inline-block bg-panel border border-danger/30 text-danger px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.4em] mb-10">
                   ANNUAL REVENUE LOSS EXPOSED
                </div>
                
                <p className="text-muted font-bold uppercase tracking-[0.2em] text-[12px] mb-4">ESTIMATED ANNUAL RECOVERABLE REVENUE</p>
                <div className="text-6xl md:text-8xl font-display font-black text-white tracking-tighter mb-12">
                  ${calculateLoss().toLocaleString()}
                </div>

                <div className="bg-panel-light border border-border p-8 text-left mb-12 rounded-lg">
                   <div className="flex items-start gap-4 mb-4">
                      <Zap size={20} className="text-iron shrink-0" />
                      <h4 className="text-white font-bold uppercase tracking-widest text-[12px]">Recommended: Lead Capture System</h4>
                   </div>
                   <p className="text-muted text-[12px] font-medium leading-relaxed uppercase tracking-wide">
                     Your volume indicates high competitive leakage. The IronClad system intercepts leads within 15s before they reach local rivals.
                   </p>
                </div>
                
                <div className="space-y-4">
                  <input 
                    type="email" placeholder="EMAIL FOR FULL RECOVERY BLUEPRINT"
                    className="w-full bg-base border border-border p-6 text-white font-bold text-sm tracking-widest focus:border-iron outline-none text-center rounded-button"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  
                  <button 
                    disabled={!formData.email}
                    className="w-full bg-white text-black py-6 font-display font-black uppercase tracking-widest text-xl shadow-glow hover:bg-iron transition-all disabled:opacity-20 rounded-button flex items-center justify-center gap-4"
                  >
                    SEND MY BLUEPRINT <Send size={20} />
                  </button>
                </div>

                <p className="mt-8 text-[10px] font-bold text-muted uppercase tracking-widest italic">No spam. Unsubscribe anytime.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadAudit;
