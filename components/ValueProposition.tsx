import React from 'react';
import { ThermometerSnowflake, ShieldCheck, Zap, Lock, Cpu, Activity, Search } from 'lucide-react';

const ValueProposition: React.FC = () => {
  return (
    <section className="py-24 bg-base relative overflow-hidden border-t border-border">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-[10px] font-black tracking-[0.6em] text-muted uppercase mb-4">System Advantage</p>
          <h2 className="text-4xl font-display font-black text-white uppercase tracking-tighter">WHY IRONCLAD WINS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="group p-8 border border-border bg-panel hover:border-iron/50 transition-all duration-300">
            <div className="w-12 h-12 bg-iron/10 rounded flex items-center justify-center mb-6 border border-iron/20">
              <ThermometerSnowflake size={24} className="text-iron" />
            </div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-3">FREEZE GUARD™</h4>
            <p className="text-muted text-xs font-bold uppercase leading-relaxed group-hover:text-white">
              MSP weather monitoring. Prioritizes "No Heat" emergencies when temps hit &lt;10°F.
            </p>
          </div>

          <div className="group p-8 border border-border bg-panel hover:border-iron/50 transition-all duration-300">
            <div className="w-12 h-12 bg-iron/10 rounded flex items-center justify-center mb-6 border border-iron/20">
              <Cpu size={24} className="text-iron" />
            </div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-3">INSTANT QUALIFY</h4>
            <p className="text-muted text-xs font-bold uppercase leading-relaxed group-hover:text-white">
              AI doesn't just reply—it finds the problem, location, and urgency before you call back.
            </p>
          </div>

          <div className="group p-8 border border-border bg-panel hover:border-iron/50 transition-all duration-300">
            <div className="w-12 h-12 bg-iron/10 rounded flex items-center justify-center mb-6 border border-iron/20">
              <Search size={24} className="text-iron" />
            </div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm mb-3">LEAD PROTECTION</h4>
            <p className="text-muted text-xs font-bold uppercase leading-relaxed group-hover:text-white">
              Every missed call is intercepted. Stop being a "lead donation center" for your rivals.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ValueProposition;