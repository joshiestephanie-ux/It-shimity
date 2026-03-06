import React from 'react';
import { ThermometerSnowflake, AlertTriangle, ChevronRight, Activity } from 'lucide-react';
import { useWeather } from '../hooks/useWeather';

const FreezeGuard: React.FC = () => {
  const weather = useWeather();

  return (
    <section className="py-24 bg-base relative overflow-hidden border-y border-border">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-iron/5 blur-[120px] rounded-full"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-panel border border-border p-8 md:p-16 rounded-sm relative">
          
          {/* Active Status Badge */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-iron text-black px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.4em] shadow-glow flex items-center gap-3">
             <div className={`w-2 h-2 rounded-full ${weather?.isFreezing ? 'bg-black' : 'bg-green-500'} animate-pulse`}></div>
             {weather?.isFreezing ? 'FREEZE GUARD ACTIVE' : 'MONITORING ENVIRONMENT'}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-iron/10 border border-iron/20 w-16 h-16 rounded-sm flex items-center justify-center mb-8">
                <ThermometerSnowflake size={32} className="text-iron" />
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-6 uppercase leading-tight tracking-tighter">
                SEASONAL <br/> <span className="text-iron">INTELLIGENCE</span>
              </h2>
              <p className="text-muted font-bold uppercase text-xs leading-relaxed mb-8">
                Minneapolis winters don't wait for your office hours. Freeze Guard™ pivots your response strategy the second the temperature drops.
              </p>
              
              <div className="flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-widest bg-white/5 px-4 py-3 rounded-sm border border-border inline-flex">
                 <Activity size={14} className="text-iron" />
                 Monitoring MSP ({weather ? `${Math.round(weather.temp)}°F` : '--°F'})
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-panel-light border border-border p-6 rounded-sm relative group overflow-hidden">
                <div className="absolute -right-2 top-0 opacity-[0.05] group-hover:opacity-10">
                   <AlertTriangle size={80} />
                </div>
                <h4 className="text-iron font-black uppercase tracking-widest text-[10px] mb-3">DYNAMIC PIVOT</h4>
                <p className="text-muted text-[11px] font-bold uppercase leading-relaxed">
                   When temps drop below 10°F, IronClad automatically prioritizes <span className="text-white">"NO HEAT" emergencies</span> in your SMS replies.
                </p>
              </div>

              <div className="bg-panel-light border border-border p-6 rounded-sm">
                <h4 className="text-iron font-black uppercase tracking-widest text-[10px] mb-3">TRUST BUILDER</h4>
                <p className="text-muted text-[11px] font-bold uppercase leading-relaxed">
                   Customers feel your local presence: "It's freezing in St. Paul—we're prioritizing emergency repairs. Need a tech now?"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreezeGuard;