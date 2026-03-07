import React, { useState } from 'react';
import { ArrowLeft, Send, Zap, ShieldCheck, LogIn, Activity, AlertTriangle, Target, Radar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../src/lib/auth';

interface Props {
  onBack: () => void;
  onComplete: () => void;
}

const LeadAudit: React.FC<Props> = ({ onBack, onComplete }) => {
  const [step, setStep] = useState(1);
  const { user, signInWithGoogle } = useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    trade: '',
    leadSources: [] as string[],
    avgJob: '2500',
    missedCalls: '10',
    closeRate: '35'
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const toggleSource = (source: string) => {
    setFormData(prev => ({
      ...prev,
      leadSources: prev.leadSources.includes(source) 
        ? prev.leadSources.filter(s => s !== source)
        : [...prev.leadSources, source]
    }));
  };

  const runDiagnostic = () => {
    setIsAnalyzing(true);
    setStep(4);
    setTimeout(() => {
      setIsAnalyzing(false);
      setStep(5);
    }, 2500);
  };

  const calculateMetrics = () => {
    const avg = parseInt(formData.avgJob || '0');
    const missed = parseInt(formData.missedCalls || '0');
    const close = parseInt(formData.closeRate || '0') / 100;
    
    const annualMissedOpps = missed * 52;
    const totalLeakage = annualMissedOpps * avg;
    const recoverable = totalLeakage * close;

    return { totalLeakage, recoverable };
  };

  const handleSignupAndComplete = async () => {
    if (user) {
      onComplete();
      return;
    }

    setIsSigningIn(true);
    try {
      await signInWithGoogle();
      onComplete();
    } catch (error) {
      console.error("Error signing in", error);
    } finally {
      setIsSigningIn(false);
    }
  };

  const { totalLeakage, recoverable } = calculateMetrics();
  const totalSteps = 5;

  return (
    <section className="min-h-screen pt-12 pb-24 bg-base overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-[800px] mx-auto">
          
          <div className="flex justify-between items-center mb-12">
            <button 
              onClick={step > 1 && step < 4 ? prevStep : onBack}
              className="flex items-center gap-2 text-muted text-[10px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors"
            >
              <ArrowLeft size={14} /> {step > 1 && step < 4 ? 'PREVIOUS STEP' : 'ABORT AUDIT'}
            </button>
            <span className="text-[10px] font-bold text-iron uppercase tracking-[0.2em] flex items-center gap-2">
              <Activity size={12} className={isAnalyzing ? "animate-spin" : ""} /> 
              {step === 5 ? 'DIAGNOSTIC COMPLETE' : 'SYSTEM DIAGNOSTIC IN PROGRESS'}
            </span>
          </div>

          <div className="bg-panel border border-border p-8 md:p-12 rounded-lg shadow-2xl relative overflow-hidden">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-base">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: `${(step / totalSteps) * 100}%` }}
                 className="h-full bg-iron shadow-[0_0_10px_#F5B400]"
               />
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iron/10 border border-iron/20 text-iron text-[10px] font-bold uppercase tracking-widest mb-6">
                      Step 1 of 3: Industry Profiling
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-tight">
                      WHICH TRADE ARE WE <span className="text-iron">PROTECTING?</span>
                    </h2>
                    <p className="text-muted font-bold uppercase tracking-widest text-xs mt-4 leading-relaxed">
                      Select your primary trade. IronClad algorithms adapt to industry-specific search behaviors and lead velocity requirements.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['HVAC', 'PLUMBING', 'ROOFING', 'ELECTRICAL'].map(t => (
                      <button 
                        key={t}
                        onClick={() => { setFormData({...formData, trade: t}); nextStep(); }}
                        className={`py-8 px-6 border rounded-lg font-black uppercase tracking-widest text-sm transition-all flex items-center justify-between group ${formData.trade === t ? 'bg-iron text-black border-iron shadow-[0_0_20px_rgba(245,180,0,0.2)]' : 'bg-base border-border text-muted hover:border-iron/50 hover:text-white'}`}
                      >
                        {t}
                        <Target size={18} className={`transition-transform group-hover:scale-110 ${formData.trade === t ? 'text-black' : 'text-iron opacity-0 group-hover:opacity-100'}`} />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iron/10 border border-iron/20 text-iron text-[10px] font-bold uppercase tracking-widest mb-6">
                      Step 2 of 3: Vulnerability Mapping
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-tight">
                      IDENTIFY YOUR <span className="text-iron">LEAD SOURCES</span>
                    </h2>
                    <p className="text-muted font-bold uppercase tracking-widest text-xs mt-4 leading-relaxed">
                      Where are your current leads coming from? Select all that apply so we can identify interception gaps.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['Shared Leads (Angi/HomeAdvisor)', 'Google Local Services', 'PPC / Google Ads', 'Organic SEO', 'Social Media', 'Referrals / Word of Mouth'].map(source => (
                      <button 
                        key={source}
                        onClick={() => toggleSource(source)}
                        className={`py-6 px-6 border rounded-lg font-bold uppercase tracking-widest text-xs transition-all flex items-center gap-4 ${formData.leadSources.includes(source) ? 'bg-iron/10 text-iron border-iron' : 'bg-base border-border text-muted hover:border-iron/50 hover:text-white'}`}
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${formData.leadSources.includes(source) ? 'bg-iron border-iron' : 'border-muted'}`}>
                          {formData.leadSources.includes(source) && <div className="w-2 h-2 bg-black rounded-sm" />}
                        </div>
                        {source}
                      </button>
                    ))}
                  </div>

                  <button 
                    disabled={formData.leadSources.length === 0}
                    onClick={nextStep}
                    className="w-full bg-white text-black py-5 font-display font-black uppercase tracking-widest text-lg hover:bg-iron transition-all disabled:opacity-20 rounded-lg mt-8"
                  >
                    Continue to Metrics
                  </button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iron/10 border border-iron/20 text-iron text-[10px] font-bold uppercase tracking-widest mb-6">
                      Step 3 of 3: Scale Calibration
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-tight">
                      AUDIT YOUR <span className="text-iron">METRICS</span>
                    </h2>
                    <p className="text-muted font-bold uppercase tracking-widest text-xs mt-4 leading-relaxed">
                      Input your average performance data. This allows the system to calculate your exact Minneapolis revenue leakage.
                    </p>
                  </div>
                  
                  <div className="space-y-10 bg-base p-8 rounded-lg border border-border">
                     <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <label className="text-xs font-bold text-muted uppercase tracking-widest">Average Ticket Value</label>
                          <span className="text-white font-display font-black text-2xl">${parseInt(formData.avgJob).toLocaleString()}</span>
                        </div>
                        <input 
                          type="range" min="500" max="15000" step="100" value={formData.avgJob}
                          onChange={(e) => setFormData({...formData, avgJob: e.target.value})}
                          className="w-full h-2 bg-panel appearance-none cursor-pointer accent-iron rounded-full border border-border"
                        />
                     </div>

                     <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <label className="text-xs font-bold text-muted uppercase tracking-widest">Missed/Unanswered Calls per Week</label>
                          <span className="text-white font-display font-black text-2xl">{formData.missedCalls}</span>
                        </div>
                        <input 
                          type="range" min="1" max="50" value={formData.missedCalls}
                          onChange={(e) => setFormData({...formData, missedCalls: e.target.value})}
                          className="w-full h-2 bg-panel appearance-none cursor-pointer accent-iron rounded-full border border-border"
                        />
                     </div>

                     <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <label className="text-xs font-bold text-muted uppercase tracking-widest">Average Close Rate</label>
                          <span className="text-white font-display font-black text-2xl">{formData.closeRate}%</span>
                        </div>
                        <input 
                          type="range" min="10" max="100" step="5" value={formData.closeRate}
                          onChange={(e) => setFormData({...formData, closeRate: e.target.value})}
                          className="w-full h-2 bg-panel appearance-none cursor-pointer accent-iron rounded-full border border-border"
                        />
                     </div>
                  </div>

                  <button 
                    onClick={runDiagnostic}
                    className="w-full bg-iron text-black py-6 font-display font-black uppercase tracking-widest text-xl shadow-[0_0_20px_rgba(245,180,0,0.3)] hover:bg-white transition-all rounded-lg flex items-center justify-center gap-3"
                  >
                    <Radar size={24} /> Run Diagnostic Analysis
                  </button>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div 
                  key="step4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-20 flex flex-col items-center justify-center text-center space-y-8"
                >
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full border-4 border-iron/20 border-t-iron animate-spin"></div>
                    <Radar size={40} className="text-iron absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-black text-white uppercase tracking-widest mb-2 animate-pulse">
                      Processing Telemetry...
                    </h3>
                    <p className="text-muted text-xs font-mono uppercase tracking-widest">
                      Cross-referencing {formData.trade} search volume in Minneapolis...
                    </p>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div 
                  key="step5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 rounded-full">
                     <AlertTriangle size={14} /> CRITICAL LEAKAGE DETECTED
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    <div className="bg-base border border-border p-8 rounded-lg">
                      <p className="text-muted font-bold uppercase tracking-[0.2em] text-[10px] mb-4">Total Annual Revenue Leaked</p>
                      <div className="text-4xl md:text-5xl font-display font-black text-red-500 tracking-tighter">
                        ${totalLeakage.toLocaleString()}
                      </div>
                      <p className="text-[10px] text-muted uppercase tracking-widest mt-4">Lost to competitors due to response delays</p>
                    </div>
                    
                    <div className="bg-iron/5 border border-iron/30 p-8 rounded-lg relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-iron/10 blur-[50px] rounded-full"></div>
                      <p className="text-iron font-bold uppercase tracking-[0.2em] text-[10px] mb-4 relative z-10">IronClad Recovery Potential</p>
                      <div className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter relative z-10">
                        ${recoverable.toLocaleString()}
                      </div>
                      <p className="text-[10px] text-iron/70 uppercase tracking-widest mt-4 relative z-10">Based on your {formData.closeRate}% close rate</p>
                    </div>
                  </div>

                  <div className="bg-panel-light border border-border p-8 text-left mb-12 rounded-lg">
                     <div className="flex items-start gap-4 mb-4">
                        <ShieldCheck size={24} className="text-iron shrink-0" />
                        <div>
                          <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2">The IronClad Solution</h4>
                          <p className="text-muted text-xs leading-relaxed uppercase tracking-wide">
                            Your reliance on {formData.leadSources.length > 0 ? formData.leadSources.join(', ') : 'traditional channels'} combined with {formData.missedCalls} missed calls per week is bleeding revenue. The IronClad system intercepts high-intent searches and routes them to you exclusively within 15 seconds.
                          </p>
                        </div>
                     </div>
                  </div>
                  
                  <div className="space-y-4 max-w-md mx-auto">
                    {user ? (
                      <button 
                        onClick={handleSignupAndComplete}
                        className="w-full bg-iron text-black py-5 font-display font-black uppercase tracking-widest text-lg shadow-[0_0_20px_rgba(245,180,0,0.3)] hover:bg-white transition-all rounded-lg flex items-center justify-center gap-3"
                      >
                        LOCK YOUR TERRITORY <ArrowLeft className="rotate-180" size={20} />
                      </button>
                    ) : (
                      <button 
                        onClick={handleSignupAndComplete}
                        disabled={isSigningIn}
                        className="w-full bg-iron text-black py-5 font-display font-black uppercase tracking-widest text-lg shadow-[0_0_20px_rgba(245,180,0,0.3)] hover:bg-white transition-all disabled:opacity-50 rounded-lg flex items-center justify-center gap-3"
                      >
                        {isSigningIn ? 'AUTHENTICATING...' : 'SIGN UP TO CLAIM TERRITORY'} <LogIn size={20} />
                      </button>
                    )}
                    <p className="text-[10px] font-bold text-muted uppercase tracking-widest italic">
                      {user ? 'Redirecting to your secure Command Center.' : 'Secure Google Authentication required.'}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadAudit;
