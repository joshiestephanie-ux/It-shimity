import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Filter, Lock, CheckCircle, MapPin, Crosshair } from 'lucide-react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '../src/firebase';
import { handleFirestoreError, OperationType } from '../src/firestoreErrorHandler';
import CommandCenter3D from './CommandCenter3D';

interface Props {
  onBack: () => void;
}

interface Territory {
  city: string;
  zip: string;
  status: 'Available' | 'Locked';
  trade: string;
  x: number;
  y: number;
}

const DEFAULT_TERRITORIES: Territory[] = [
  { city: 'Edina', zip: '55424', status: 'Locked', trade: 'HVAC', x: 30, y: 60 },
  { city: 'Wayzata', zip: '55391', status: 'Available', trade: '-', x: 15, y: 45 },
  { city: 'Minnetonka', zip: '55345', status: 'Locked', trade: 'Plumbing', x: 25, y: 50 },
  { city: 'Plymouth', zip: '55447', status: 'Locked', trade: 'Electrical', x: 35, y: 35 },
  { city: 'Maple Grove', zip: '55369', status: 'Available', trade: '-', x: 45, y: 20 },
  { city: 'Eden Prairie', zip: '55344', status: 'Locked', trade: 'Roofing', x: 20, y: 70 },
  { city: 'Woodbury', zip: '55125', status: 'Available', trade: '-', x: 80, y: 55 },
  { city: 'Bloomington', zip: '55420', status: 'Available', trade: '-', x: 45, y: 80 },
  { city: 'St. Louis Park', zip: '55416', status: 'Locked', trade: 'HVAC', x: 40, y: 55 },
  { city: 'Minneapolis (Downtown)', zip: '55401', status: 'Locked', trade: 'Plumbing', x: 55, y: 45 },
  { city: 'St. Paul', zip: '55101', status: 'Available', trade: '-', x: 70, y: 50 },
  { city: 'Eagan', zip: '55122', status: 'Locked', trade: 'Electrical', x: 60, y: 75 },
];

const ServiceArea: React.FC<Props> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [territories, setTerritories] = useState<Territory[]>(DEFAULT_TERRITORIES);
  const [hoveredTerritory, setHoveredTerritory] = useState<Territory | null>(null);

  useEffect(() => {
    const path = 'territories';
    const q = query(collection(db, path));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (snapshot.empty) return;
      
      const dbTerritories: Territory[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        // Merge with defaults to keep coordinates if they are missing in DB
        const defaultMatch = DEFAULT_TERRITORIES.find(t => t.zip === doc.id);
        dbTerritories.push({
          city: data.name || defaultMatch?.city || 'Unknown',
          zip: doc.id,
          status: data.status || 'Available',
          trade: data.lockedByCompany || data.trade || '-',
          x: data.x || defaultMatch?.x || Math.random() * 80 + 10,
          y: data.y || defaultMatch?.y || Math.random() * 80 + 10,
        });
      });
      
      // Merge: DB territories override defaults
      const merged = [...DEFAULT_TERRITORIES];
      dbTerritories.forEach(dbT => {
        const idx = merged.findIndex(t => t.zip === dbT.zip);
        if (idx > -1) {
          merged[idx] = dbT;
        } else {
          merged.push(dbT);
        }
      });
      
      setTerritories(merged);
    }, (error) => {
      if (error instanceof Error && error.message.includes('permission')) {
        handleFirestoreError(error, OperationType.GET, path);
      }
      console.error("Error fetching territories:", error);
    });

    return () => unsubscribe();
  }, []);

  const filtered = territories.filter(t => 
    t.zip.includes(searchTerm) || t.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="min-h-screen pt-12 pb-24 bg-base relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-[0.03] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        <div className="flex justify-between items-center mb-16">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-muted text-[10px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors"
          >
            <ArrowLeft size={14} /> HQ_RETURN
          </button>
          <span className="tag-engraved">MINNEAPOLIS_EXCLUSIVITY_MATRIX: v.4.2</span>
        </div>

        <div className="mb-12">
          <h1 className="text-huge mb-6 uppercase tracking-tighter">THE <span className="text-iron">MATRIX.</span></h1>
          <p className="text-xl text-muted font-medium uppercase tracking-widest max-w-2xl border-l-4 border-iron pl-6 leading-relaxed">
            One trade per territory. If a competitor locks your zip, the system is permanently closed for that trade. Hover over coordinates to verify availability.
          </p>
        </div>

        {/* 3D Command Center */}
        <div className="mb-12">
          <CommandCenter3D />
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
           <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input 
                type="text"
                placeholder="SEARCH CITY OR ZIP..."
                className="w-full bg-panel border border-border p-4 pl-12 text-white font-bold text-xs tracking-widest focus:border-iron outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <button className="bg-panel border border-border p-4 px-6 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-muted hover:text-white transition-all">
              <Filter size={16} /> Filter: All Trades
           </button>
        </div>

        {/* Interactive Map Visualization */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] industrial-panel rounded-lg overflow-hidden border border-border mb-12 bg-[#0a0a0a] glass-panel scanline">
          {/* Map Grid Lines */}
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '5% 10%'
          }}></div>
          
          {/* Radar Sweep Effect */}
          <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,rgba(245,180,0,0.1)_360deg)] animate-[spin_4s_linear_infinite] rounded-full pointer-events-none origin-center"></div>

          {/* Map Points */}
          {filtered.map((t, i) => (
            <div 
              key={i}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{ left: `${t.x}%`, top: `${t.y}%` }}
              onMouseEnter={() => setHoveredTerritory(t)}
              onMouseLeave={() => setHoveredTerritory(null)}
            >
              {/* Pulse Effect for Available */}
              {t.status === 'Available' && (
                <div className="absolute inset-0 rounded-full bg-iron/30 animate-ping scale-150"></div>
              )}
              
              {/* Node Marker */}
              <div className={`relative w-4 h-4 rounded-full border-2 flex items-center justify-center transition-transform duration-300 ${hoveredTerritory === t ? 'scale-150 z-20' : 'z-10'} ${t.status === 'Locked' ? 'bg-danger/20 border-danger text-danger' : 'bg-iron/20 border-iron text-iron'}`}>
                {t.status === 'Locked' ? <Lock size={8} /> : <Crosshair size={8} />}
              </div>

              {/* Label (Always visible on large screens, hidden on mobile unless hovered) */}
              <div className={`absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-widest transition-opacity duration-300 ${hoveredTerritory === t ? 'opacity-100 z-30' : 'opacity-0 md:opacity-50'} ${t.status === 'Locked' ? 'text-danger' : 'text-iron'}`}>
                {t.city}
              </div>
            </div>
          ))}

          {/* Hover Info Panel */}
          {hoveredTerritory && (
            <div className="absolute bottom-6 right-6 bg-panel/95 backdrop-blur-md border border-border p-6 rounded-sm shadow-2xl max-w-sm animate-in fade-in slide-in-from-bottom-4 z-40 glass-panel scanline">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-display font-black text-white uppercase tracking-tight">{hoveredTerritory.city}</h3>
                  <p className="text-xs font-bold text-muted uppercase tracking-[0.3em]">{hoveredTerritory.zip}</p>
                </div>
                <div className={`p-2 rounded-sm ${hoveredTerritory.status === 'Locked' ? 'bg-danger/10 text-danger' : 'bg-iron/10 text-iron'}`}>
                  {hoveredTerritory.status === 'Locked' ? <Lock size={20} /> : <CheckCircle size={20} />}
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Status</span>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${hoveredTerritory.status === 'Locked' ? 'text-danger' : 'text-iron'}`}>
                    {hoveredTerritory.status}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Locked Trade</span>
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">
                    {hoveredTerritory.trade}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Coordinates</span>
                  <span className="text-[10px] font-mono text-muted uppercase tracking-widest">
                    {hoveredTerritory.x.toFixed(1)}N, {hoveredTerritory.y.toFixed(1)}W
                  </span>
                </div>
              </div>

              {hoveredTerritory.status === 'Available' ? (
                <button className="w-full bg-iron text-black px-4 py-3 text-[11px] font-black uppercase tracking-widest shadow-hard hover:bg-white transition-all rounded-button flex items-center justify-center gap-2">
                  <MapPin size={14} /> Secure Territory
                </button>
              ) : (
                <button disabled className="w-full bg-danger/10 text-danger border border-danger/20 px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-not-allowed rounded-button flex items-center justify-center gap-2">
                  <Lock size={14} /> Protocol Closed
                </button>
              )}
            </div>
          )}
          
          {/* Map Legend */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 bg-panel/50 backdrop-blur-sm p-3 border border-border rounded-sm glass-panel">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-iron/20 border border-iron flex items-center justify-center"><Crosshair size={6} className="text-iron" /></div>
              <span className="text-[9px] font-bold text-muted uppercase tracking-widest">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-danger/20 border border-danger flex items-center justify-center"><Lock size={6} className="text-danger" /></div>
              <span className="text-[9px] font-bold text-muted uppercase tracking-widest">Locked</span>
            </div>
          </div>
        </div>

        {/* Fallback List for Mobile / Accessibility */}
        <div className="md:hidden space-y-4 mb-12">
          <h3 className="text-sm font-bold text-muted uppercase tracking-[0.2em] mb-4">Territory List</h3>
          {filtered.map((t, i) => (
            <div key={i} className="bg-panel border border-border p-4 rounded-sm flex justify-between items-center">
              <div>
                <h4 className="font-bold text-white uppercase">{t.city}</h4>
                <p className="text-[10px] text-muted tracking-widest">{t.zip}</p>
              </div>
              <div className="text-right">
                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-sm ${t.status === 'Locked' ? 'text-danger bg-danger/10' : 'text-iron bg-iron/10'}`}>
                  {t.status}
                </span>
                {t.status === 'Locked' && <p className="text-[9px] text-muted mt-1 uppercase">{t.trade}</p>}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
           <p className="text-[11px] font-bold text-muted uppercase tracking-[0.4em] mb-8">
             Don't see your zip? Check expansion eligibility via territory audit.
           </p>
           <button className="border border-white/20 text-white px-10 py-5 font-bold uppercase text-[12px] tracking-[0.2em] hover:bg-white/5 transition-all rounded-button">
              Request Custom Territory Audit
           </button>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;