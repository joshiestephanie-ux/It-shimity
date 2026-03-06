import React from 'react';
import { Lock, Server, ShieldCheck, Database, Key } from 'lucide-react';

const TrustBadge: React.FC = () => {
  return (
    <section className="bg-base py-16 border-t border-border relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-[10px] font-black tracking-[0.5em] text-muted uppercase">System Integrity Protocols</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-12 md:gap-24">
          
          <div className="flex flex-col items-center gap-4 group">
            <div className="p-4 bg-panel border border-border rounded-sm group-hover:border-iron/50 transition-colors glass-panel scanline">
              <Key size={32} className="text-muted group-hover:text-iron transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-white font-black text-[10px] uppercase tracking-widest mb-1">AES-256 Encryption</p>
              <p className="text-muted text-[10px] font-medium uppercase tracking-tighter">Your customer lists are siloed</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 group">
            <div className="p-4 bg-panel border border-border rounded-sm group-hover:border-iron/50 transition-colors glass-panel scanline">
              <Server size={32} className="text-muted group-hover:text-iron transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-white font-black text-[10px] uppercase tracking-widest mb-1">SOC-2 Type II Infra</p>
              <p className="text-muted text-[10px] font-medium uppercase tracking-tighter">Bank-grade data redundancy</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 group">
            <div className="p-4 bg-panel border border-border rounded-sm group-hover:border-iron/50 transition-colors glass-panel scanline">
              <Database size={32} className="text-muted group-hover:text-iron transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-white font-black text-[10px] uppercase tracking-widest mb-1">No-Sell Guarantee</p>
              <p className="text-muted text-[10px] font-medium uppercase tracking-tighter">We never monetize your lead flow</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 group">
            <div className="p-4 bg-panel border border-border rounded-sm group-hover:border-iron/50 transition-colors glass-panel scanline">
              <ShieldCheck size={32} className="text-muted group-hover:text-iron transition-colors" />
            </div>
            <div className="text-center">
              <p className="text-white font-black text-[10px] uppercase tracking-widest mb-1">99.9% Uptime SLA</p>
              <p className="text-muted text-[10px] font-medium uppercase tracking-tighter">Minneapolis edge-node hosting</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustBadge;