
import React, { useEffect, useState } from 'react';
import { Activity, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LeadEvent } from '../types';

const CITIES = ['Plymouth', 'Edina', 'Maple Grove', 'Minnetonka', 'Wayzata', 'Bloomington'];
const SERVICES = ['HVAC', 'Plumbing', 'Roofing', 'Electrical'];
const ACTIONS = ['LEAD CAPTURED', 'JOB BOOKED', 'SYSTEM SYNC'];

const LeadPulse: React.FC = () => {
  const [events, setEvents] = useState<LeadEvent[]>([]);

  const generateEvent = (idSeed: number): LeadEvent => {
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    const service = SERVICES[Math.floor(Math.random() * SERVICES.length)];
    const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
    return {
      id: `evt-${idSeed}-${Math.random().toString(36).substring(2, 5)}`,
      service,
      location: city,
      timestamp: 'Just now',
      action
    };
  };

  useEffect(() => {
    // Initial events
    setEvents([generateEvent(1), generateEvent(2), generateEvent(3)]);

    const interval = setInterval(() => {
      setEvents(prev => {
        const newEvent = generateEvent(Date.now());
        return [newEvent, ...prev.slice(0, 2)];
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-8 left-8 z-[120] w-full max-w-[320px] pointer-events-none hidden lg:block">
      <div className="mb-6 flex items-center gap-3">
        <span className="bg-panel/60 backdrop-blur-md px-4 py-2 rounded-md border border-border flex items-center gap-3 shadow-lg">
          <Activity size={12} className="text-iron animate-pulse drop-shadow-[0_0_5px_#F5B400]" />
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">LIVE ACTIVITY STREAM</span>
        </span>
      </div>
      <div className="flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {events.map((event, index) => (
            <motion.div 
              key={event.id}
              layout
              initial={{ opacity: 0, x: -50, scale: 0.9 }}
              animate={{ opacity: 1 - index * 0.3, x: 0, scale: 1 - index * 0.05 }}
              exit={{ opacity: 0, x: -20, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className={`
                p-4 rounded-lg border-l-4 border-l-iron shadow-2xl relative overflow-hidden bg-panel/80 backdrop-blur-md border border-border
              `}
            >
              {index === 0 && <div className="absolute inset-0 bg-iron/5 animate-pulse"></div>}
              
              <div className="flex items-center gap-4 relative z-10">
                <div className={`p-2.5 rounded-md ${index === 0 ? 'bg-iron text-black shadow-glow' : 'bg-panel-light text-iron border border-border'}`}>
                  {index === 0 ? <Zap size={16} /> : <ShieldCheck size={16} />}
                </div>
                <div className="min-w-0">
                  <p className="text-white text-[10px] font-black uppercase tracking-[0.15em] truncate font-mono">
                    {event.action}
                  </p>
                  <p className="text-muted text-[11px] font-bold uppercase truncate mt-1 tracking-wider">
                    {event.service} <span className="text-white/20 px-1">|</span> {event.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LeadPulse;
