import React from 'react';
import { X, Check, ShieldAlert, ShieldCheck, AlertCircle, Zap } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section className="py-28 bg-base relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-black text-white uppercase tracking-tighter mb-4">PERFORMANCE COMPARISON</h2>
            <p className="text-muted font-black uppercase tracking-widest text-[10px]">Comparing IronClad vs Traditional Operations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5">
            
            {/* The Old Way */}
            <div className="bg-panel p-12 md:p-16 border border-border">
              <div className="flex items-center gap-4 mb-10 text-muted">
                <ShieldAlert size={28} />
                <h3 className="text-xl font-black uppercase tracking-[0.2em]">TRADITIONAL OPERATIONS</h3>
              </div>
              <ul className="space-y-6">
                {[
                  'Missed calls = Donated Jobs', 
                  'Checking 4 different apps', 
                  'Calling back 3 hours later', 
                  'Price-shopped by every lead',
                  'Vulnerable to market swings'
                ].map(item => (
                  <li key={item} className="flex items-start gap-4 text-muted font-bold uppercase text-[11px] leading-tight">
                    <div className="mt-0.5"><X size={16} className="text-danger/60" /></div> 
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* The IronClad Way */}
            <div className="bg-panel-light p-12 md:p-16 relative overflow-hidden group border border-iron/20">
              <div className="absolute top-0 right-0 p-4">
                 <Zap size={48} className="text-iron opacity-5 group-hover:opacity-20 transition-opacity" />
              </div>
              
              <div className="flex items-center gap-4 mb-10 text-iron">
                <ShieldCheck size={28} className="animate-pulse" />
                <h3 className="text-xl font-black uppercase tracking-[0.2em]">IRONCLAD SYSTEM</h3>
              </div>
              <ul className="space-y-6">
                {[
                  '100% Lead Capture Rate', 
                  'Instant SMS Negotiation', 
                  'Jobs Locked in < 15s', 
                  'Exclusive Zip Dominance',
                  'Consistent Weekly Revenue'
                ].map(item => (
                  <li key={item} className="flex items-start gap-4 text-white font-black uppercase text-[11px] leading-tight">
                    <div className="mt-0.5"><Check size={18} className="text-iron" /></div> 
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-12 bg-iron/5 border border-iron/20 p-4 rounded-sm flex items-center gap-3">
                 <AlertCircle size={14} className="text-iron" />
                 <p className="text-[9px] font-black text-iron uppercase tracking-widest leading-none">Result: 280% higher speed-to-lead</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;