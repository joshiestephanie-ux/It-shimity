import React from 'react';
import { PhoneMissed, Zap, DollarSign, ChevronRight, ArrowRight } from 'lucide-react';

const Schematic: React.FC = () => {
  return (
    <section className="py-24 bg-panel border-y border-border relative overflow-hidden" id="how-it-works">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-panel-light border border-border text-muted px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.5em] mb-4">The System</div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tighter">HOW IT WORKS</h2>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-iron/30 to-transparent z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border relative z-10">
            
            <div className="bg-base p-12 text-center group relative overflow-hidden">
              <div className="w-20 h-20 bg-danger/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-danger/20 group-hover:bg-danger group-hover:text-white transition-all duration-500">
                <PhoneMissed size={32} />
              </div>
              <h3 className="text-2xl font-display font-black text-white mb-2 uppercase tracking-tighter">01. THE LEAK</h3>
              <p className="text-muted font-bold uppercase tracking-widest text-[10px] leading-relaxed">
                You miss a call while on-site or at lunch. Usually, <span className="text-white">that lead is gone forever.</span>
              </p>
            </div>

            <div className="bg-base p-12 text-center group relative overflow-hidden">
              <div className="w-20 h-20 bg-iron/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-iron/20 group-hover:bg-iron group-hover:text-black transition-all duration-500 shadow-glow">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-display font-black text-white mb-2 uppercase tracking-tighter">02. THE INTERCEPT</h3>
              <p className="text-muted font-bold uppercase tracking-widest text-[10px] leading-relaxed">
                IronClad texts the lead back in <span className="text-white">15 seconds</span>. AI qualifies them and books the job.
              </p>
            </div>

            <div className="bg-base p-12 text-center group relative overflow-hidden">
              <div className="w-20 h-20 bg-iron/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-iron/20 group-hover:bg-iron group-hover:text-black transition-all duration-500 shadow-glow">
                <DollarSign size={32} />
              </div>
              <h3 className="text-2xl font-display font-black text-white mb-2 uppercase tracking-tighter">03. THE LOCK</h3>
              <p className="text-muted font-bold uppercase tracking-widest text-[10px] leading-relaxed">
                Lead stops calling competitors. Job is <span className="text-white">synced to your CRM</span> automatically.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Schematic;