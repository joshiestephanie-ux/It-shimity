import React from 'react';
import { ArrowLeft, Cpu, Activity, Server, ShieldCheck, Zap, Layers } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const Infrastructure: React.FC<Props> = ({ onBack }) => {
  return (
    <section className="min-h-screen pt-12 pb-24 bg-base">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="flex justify-between items-center mb-16">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-muted text-[10px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors"
          >
            <ArrowLeft size={14} /> BACK TO DASHBOARD
          </button>
          <span className="text-[10px] font-bold text-muted uppercase tracking-[0.2em]">VERSION: 4.2</span>
        </div>

        <div className="mb-20">
          <h1 className="text-huge mb-6 uppercase tracking-tighter">THE <span className="text-iron">SYSTEM.</span></h1>
          <p className="text-xl text-muted font-medium uppercase tracking-widest max-w-2xl border-l-4 border-iron pl-6 leading-relaxed">
            A localized lead capture layer designed specifically for Minneapolis contractors. We don't just find leads; we lock them in before they call your competitors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-8">
            <h3 className="text-sm font-bold text-muted uppercase tracking-[0.2em] mb-8">Lead Intercept Process</h3>
            <div className="industrial-panel p-8 rounded-lg bg-panel border border-border">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-iron/10 rounded-full flex items-center justify-center text-iron shrink-0">1</div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Missed Call Intercept</h4>
                    <p className="text-muted text-[11px] font-bold uppercase tracking-widest">System detects a missed call and immediately triggers a text response.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-iron/10 rounded-full flex items-center justify-center text-iron shrink-0">2</div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Automated Qualification</h4>
                    <p className="text-muted text-[11px] font-bold uppercase tracking-widest">AI gathers the job type, location, and urgency in real-time.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-iron/10 rounded-full flex items-center justify-center text-iron shrink-0">3</div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">CRM Integration</h4>
                    <p className="text-muted text-[11px] font-bold uppercase tracking-widest">Qualified leads are pushed directly to ServiceTitan, FieldEdge, or your CRM.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {[
              { icon: <Cpu />, title: "Local Routing", desc: "Low-latency processing hosted on local Minneapolis edge servers." },
              { icon: <Layers />, title: "Urgency Classifier", desc: "Prioritizes emergency calls like no-heat or burst pipes automatically." },
              { icon: <Server />, title: "Dispatch Sync", desc: "Seamlessly pushes confirmed bookings to your existing dispatch board." }
            ].map((item, i) => (
              <div key={i} className="industrial-panel p-8 rounded-lg group border border-border hover:border-iron/30 transition-colors">
                <div className="text-iron mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h4 className="text-white font-display font-bold text-xl uppercase tracking-wider mb-4">{item.title}</h4>
                <p className="text-muted text-[12px] font-bold uppercase leading-relaxed tracking-widest">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="industrial-panel p-10 md:p-20 rounded-lg border border-border relative overflow-hidden mb-20">
           <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
              <Activity size={400} className="text-iron" />
           </div>
           
           <div className="relative z-10">
             <div className="flex items-center gap-4 mb-12">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">SYSTEM OVERVIEW</span>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
                <div className="space-y-12">
                  {[
                    { num: "01", title: "THE LEAK", body: "You miss a call while on-site or after-hours. Usually, that lead dials your rival immediately." },
                    { num: "02", title: "THE INTERCEPT", body: "IronClad sends a text in under 15 seconds, identifies the problem, and secures the lead." },
                    { num: "03", title: "THE LOCK", body: "The job is qualified and synced to your board. The customer stops calling other companies." }
                  ].map((step, idx) => (
                    <div key={idx} className="relative pl-12 border-l border-border pb-4">
                       <div className="absolute -left-3 top-0 font-display font-black text-xl text-iron bg-base px-1">0{idx+1}</div>
                       <h5 className="text-white font-bold uppercase tracking-widest text-sm mb-2">{step.title}</h5>
                       <p className="text-muted text-[11px] font-bold uppercase leading-relaxed tracking-wide">{step.body}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-panel p-8 border border-border flex flex-col justify-center rounded-lg">
                  <h5 className="text-iron font-display font-bold text-xl uppercase tracking-widest mb-8">Lead Experience</h5>
                  <div className="space-y-4 font-bold text-[11px] uppercase tracking-[0.1em] text-muted">
                     <div className="p-4 bg-base border border-border rounded-sm">"Missed your call—what's going on?"</div>
                     <div className="p-4 bg-base border border-border rounded-sm">"Confirming your ZIP and urgency..."</div>
                     <div className="p-4 bg-iron text-black rounded-sm">"Booking confirmed. Tech arrives at 8AM."</div>
                  </div>
                </div>
             </div>
           </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-border">
           {['AES-256 ENCRYPTED', 'TENANT ISOLATION', 'SOC2 ALIGNED', '99.9% UPTIME'].map(tag => (
             <div key={tag} className="flex items-center gap-3 text-[10px] font-bold text-muted uppercase tracking-[0.3em]">
                <ShieldCheck size={14} className="text-iron" /> {tag}
             </div>
           ))}
        </div>

        <div className="mt-20 text-center">
           <button className="bg-iron text-black px-12 py-6 font-display font-black uppercase tracking-widest text-xl shadow-hard hover:translate-y-[-1px] transition-all active:translate-y-0 rounded-button">
              Activate Your System
           </button>
        </div>
      </div>
    </section>
  );
};

export default Infrastructure;