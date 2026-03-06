import React, { useState, useEffect } from 'react';
import { MapPin, Search, Lock, ShieldCheck, AlertTriangle, Crosshair } from 'lucide-react';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../src/firebase';
import { handleFirestoreError, OperationType } from '../src/firestoreErrorHandler';
import { CityData } from '../types';

const GeoTargeting: React.FC = () => {
  const [zip, setZip] = useState('');
  const [searching, setSearching] = useState(false);
  const [result, setResult] = useState<CityData | null>(null);

  const checkZip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zip || zip.length < 5) return;
    setSearching(true);
    setResult(null);
    
    const path = `territories/${zip}`;
    try {
      const docRef = doc(db, 'territories', zip);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setResult(docSnap.data() as CityData);
      } else {
        // If it doesn't exist in the DB, it's available
        setResult({ name: 'New Territory', zip, status: 'Available' });
      }
    } catch (error) {
      console.error("Error checking zip:", error);
      // Fallback for demo purposes if DB read fails
      setResult({ name: 'Unknown Territory', zip, status: 'Available' });
      handleFirestoreError(error, OperationType.GET, path);
    } finally {
      setSearching(false);
    }
  };

  return (
    <section className="py-28 bg-base relative overflow-hidden" id="service-area">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-[0.03]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-iron text-black px-4 py-1.5 rounded-sm text-[10px] font-black uppercase tracking-[0.4em] mb-10 shadow-glow">
                <Crosshair size={14} /> EXCLUSIVITY STATUS
              </div>
              <h2 className="text-6xl md:text-[5.5rem] font-display font-black text-white mb-8 tracking-tighter leading-[0.8] uppercase">
                ONE PRO. <br/> ONE ZIP. <br/> <span className="text-iron underline decoration-white/20 underline-offset-8">DOMINANCE.</span>
              </h2>
              <p className="text-white text-xl font-bold max-w-xl mb-12 leading-snug border-l-4 border-iron pl-6">
                IronClad is not a lead agency. We are an <span className="text-white">exclusive infrastructure partnership</span>. If your zip is taken, you are locked out of the system forever.
              </p>

              {/* Secure Audit Tool */}
              <div className="bg-panel border border-border p-1 rounded-sm shadow-2xl max-w-md group focus-within:border-iron/50 transition-all">
                <form onSubmit={checkZip} className="relative flex">
                  <div className="flex-1 flex items-center px-6">
                    <MapPin size={20} className="text-muted group-focus-within:text-iron transition-colors" />
                    <input 
                      type="text" 
                      placeholder="ENTER ZIP (e.g. 55424)" 
                      value={zip}
                      onChange={(e) => setZip((e.target.value || '').replace(/\D/g,'').slice(0,5))}
                      className="w-full bg-transparent border-none py-6 px-4 text-white font-mono font-black text-xl placeholder:text-muted outline-none uppercase"
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={searching || zip.length < 5}
                    className="bg-iron text-black px-8 py-6 rounded-sm font-black uppercase tracking-widest hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {searching ? <div className="animate-spin h-6 w-6 border-4 border-black border-t-transparent rounded-full" /> : <Search size={24} />}
                  </button>
                </form>
              </div>

              {/* Audit Results Overlay */}
              {result && (
                <div className="mt-8 animate-in zoom-in-95 duration-300">
                  {result.status === 'Locked' ? (
                    <div className="bg-danger-red/10 border-l-4 border-danger-red p-6 rounded-sm flex items-center gap-6 text-danger-red shadow-lg">
                      <Lock size={32} className="shrink-0" />
                      <div>
                        <p className="font-black uppercase text-sm tracking-widest mb-1">TERRITORY LOCKED: {result.name.toUpperCase()}</p>
                        <p className="text-[11px] font-black opacity-90 uppercase leading-relaxed max-w-sm text-white">A competitor has already secured this trade for {result.zip}. Access to the Minneapolis Lead System is restricted.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-success-green/10 border-l-4 border-success-green p-6 rounded-sm flex items-center gap-6 text-success-green shadow-lg">
                      <ShieldCheck size={32} className="shrink-0" />
                      <div>
                        <p className="font-black uppercase text-sm tracking-widest mb-1 text-white">AVAILABLE: CLAIM {result.name.toUpperCase()}</p>
                        <p className="text-[11px] font-black opacity-95 uppercase leading-relaxed max-w-sm text-white">Territory {result.zip} is currently open. Secure your exclusive partnership before a rival contractor locks you out.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="bg-panel-light border border-border p-10 rounded-sm relative overflow-hidden group shadow-2xl">
                <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                  <Crosshair size={200} />
                </div>
                
                <h3 className="font-black uppercase tracking-[0.3em] text-xs text-iron mb-10 flex items-center gap-3">
                   <div className="w-8 h-px bg-iron"></div> HOW EXCLUSIVITY WORKS
                </h3>
                
                <div className="space-y-10">
                  <div className="flex gap-6">
                    <div className="shrink-0 w-8 h-8 rounded-sm bg-iron/10 border border-iron/20 flex items-center justify-center text-iron text-xs font-black">01</div>
                    <div>
                      <h4 className="text-white font-black uppercase text-[10px] tracking-widest mb-2">SCAN AVAILABILITY</h4>
                      <p className="text-muted text-[11px] font-black leading-relaxed uppercase opacity-90">We audit your primary service area for active competitor locks.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="shrink-0 w-8 h-8 rounded-sm bg-iron/10 border border-iron/20 flex items-center justify-center text-iron text-xs font-black">02</div>
                    <div>
                      <h4 className="text-white font-black uppercase text-[10px] tracking-widest mb-2">SECURE EXCLUSIVITY</h4>
                      <p className="text-muted text-[11px] font-black leading-relaxed uppercase opacity-90">Your signature locks the zip code to your trade exclusively.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="shrink-0 w-8 h-8 rounded-sm bg-iron/10 border border-iron/20 flex items-center justify-center text-iron text-xs font-black">03</div>
                    <div>
                      <h4 className="text-white font-black uppercase text-[10px] tracking-widest mb-2">DOMINATE MARKET</h4>
                      <p className="text-muted text-[11px] font-black leading-relaxed uppercase opacity-90">We intercept calls that used to go to your rivals and funnel them to you.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-10 border-t border-white/10 flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted border border-white/10">
                      <AlertTriangle size={18} />
                   </div>
                   <p className="text-[10px] font-black text-white uppercase tracking-widest">Only 4 areas remaining in Hennepin County.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default GeoTargeting;