
import React, { useState } from 'react';
import { AlertTriangle, TrendingDown, Truck, Activity, Calculator, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import VaultDashboard from './VaultDashboard';

const RevenueCalculator: React.FC = () => {
  const [avgJob, setAvgJob] = useState(1500);
  const [missed, setMissed] = useState(8);

  const total = avgJob * missed * 52;
  const trucksLost = (total / 95000).toFixed(1);

  return (
    <section className="py-24 md:py-32 bg-base border-y border-border relative overflow-hidden">
      <div className="absolute inset-0 scanline pointer-events-none z-0"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 bg-panel border border-border text-danger px-4 py-2 rounded-md text-[10px] font-black uppercase tracking-[0.4em] mb-8 font-mono shadow-glow">
                <AlertTriangle size={16} className="animate-pulse" /> REVENUE ANALYSIS
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-6 uppercase tracking-tight">
                THE <span className="text-iron glow-text">VAULT.</span>
              </h2>
              <p className="text-muted font-bold uppercase tracking-[0.1em] text-sm md:text-lg border-l-4 border-iron pl-6 leading-relaxed">
                Quantify the exact revenue bleeding from your current infrastructure. Most contractors lose <span className="text-white">30% of their volume</span> to uncaptured leads.
              </p>
            </div>
            <div className="flex items-center gap-4 px-6 py-4 rounded-lg shadow-xl">
               <Activity size={20} className="text-iron animate-pulse" />
               <span className="tag-engraved !text-white">MARKET DATA: 2024</span>
            </div>
          </div>

          <VaultDashboard />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-16">
            {/* Input Controls */}
            <div className="lg:col-span-7 p-8 md:p-12 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-iron"></div>
              
              <div className="space-y-16 relative z-10">
                <div>
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <label className="text-white font-black uppercase text-xs tracking-[0.2em] font-mono">Avg Ticket Value</label>
                      <div className="text-muted font-bold text-[10px] mt-2 tracking-widest uppercase">Gross revenue per service call</div>
                    </div>
                    <span className="text-iron font-display font-black text-4xl md:text-5xl tabular-nums tracking-tighter drop-shadow-md">${avgJob.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" min="300" max="15000" step="100" value={avgJob} 
                    onChange={(e) => setAvgJob(Number(e.target.value))} 
                    className="w-full h-3 bg-panel-light appearance-none cursor-pointer accent-iron rounded-full border border-border" 
                  />
                </div>
                
                <div>
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <label className="text-white font-black uppercase text-xs tracking-[0.2em] font-mono">Missed Calls / Week</label>
                      <div className="text-muted font-bold text-[10px] mt-2 tracking-widest uppercase">Unanswered calls + slow replies</div>
                    </div>
                    <span className="text-iron font-display font-black text-4xl md:text-5xl tabular-nums tracking-tighter drop-shadow-md">{missed}</span>
                  </div>
                  <input 
                    type="range" min="1" max="50" value={missed} 
                    onChange={(e) => setMissed(Number(e.target.value))} 
                    className="w-full h-3 bg-panel-light appearance-none cursor-pointer accent-iron rounded-full border border-border" 
                  />
                </div>

                <div className="pt-8 flex items-center gap-6">
                   <div className="bg-panel-light p-6 border border-border rounded-xl flex-1 text-center group hover:border-iron/50 transition-colors">
                      <Truck size={24} className="text-iron mb-4 mx-auto group-hover:scale-110 transition-transform" />
                      <div className="text-white text-3xl font-display font-black tabular-nums">{trucksLost}</div>
                      <div className="font-mono text-[9px] text-muted font-bold uppercase tracking-widest mt-2">Trucks Lost/Year</div>
                   </div>
                   <div className="bg-panel p-6 border border-danger/20 rounded-xl flex-1 text-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-danger/5 animate-pulse"></div>
                      <Activity size={24} className="text-danger mb-4 mx-auto relative z-10" />
                      <div className="text-danger text-3xl font-display font-black relative z-10">CRITICAL</div>
                      <div className="font-mono text-[9px] text-danger/80 font-bold uppercase tracking-widest mt-2 relative z-10">System Status</div>
                   </div>
                </div>
              </div>
            </div>

            {/* Scorecard Box */}
            <div className="lg:col-span-5 bg-iron p-10 md:p-14 flex flex-col items-center justify-center text-center shadow-glow rounded-2xl group relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] pointer-events-none"></div>
               
               <div className="relative z-10 w-full">
                 <div className="inline-block bg-panel/20 px-4 py-2 rounded-lg font-mono text-[10px] font-black text-black uppercase tracking-[0.3em] mb-10 border border-black/20">
                   REVENUE SUMMARY
                 </div>
                 
                 <TrendingDown size={64} className="text-black mb-10 opacity-30 group-hover:opacity-100 transition-opacity group-hover:-translate-y-2 duration-500 mx-auto" />
                 
                 <p className="text-black font-black uppercase tracking-[0.3em] text-[11px] mb-4 font-mono">EST. ANNUAL REVENUE DONATED</p>
                 
                 <motion.div 
                  key={total}
                  initial={{ scale: 0.8, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-black leading-none mb-12 tracking-tighter drop-shadow-md"
                 >
                    ${total.toLocaleString()}
                 </motion.div>
                 
                 <div className="w-full bg-black/15 h-2 mb-10 overflow-hidden rounded-full">
                   <motion.div 
                     key={`bar-${total}`}
                     initial={{ width: "0%" }} 
                     animate={{ width: "100%" }} 
                     transition={{ duration: 0.8, ease: "easeOut" }} 
                     className="h-full bg-black" 
                   />
                 </div>
                 
                 <p className="text-black font-bold uppercase text-[12px] leading-relaxed max-w-sm mx-auto italic opacity-80 border-t border-black/10 pt-6">
                    "That's your competitors' payroll—funded by your missed calls."
                 </p>
                 
                 <button className="mt-10 bg-black text-white w-full py-5 text-[12px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all rounded-xl shadow-xl hover:-translate-y-1">
                   Run Full Recovery Audit
                 </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RevenueCalculator;
