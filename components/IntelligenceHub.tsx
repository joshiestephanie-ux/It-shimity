
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ArrowLeft, Search, Zap, Globe, MessageSquare, Terminal, ExternalLink, Loader2, Activity, ShieldCheck, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onBack: () => void;
}

const IntelligenceHub: React.FC<Props> = ({ onBack }) => {
  const [activeMode, setActiveMode] = useState<'MARKET' | 'STRATEGY'>('MARKET');
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [citations, setCitations] = useState<{title: string, uri: string}[]>([]);
  
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [response, citations]);

  const handleQuery = async () => {
    if (!query.trim() || isStreaming || isLoading) return;
    
    if (!process.env.API_KEY) {
      setResponse("[SYSTEM OFFLINE]: API Key not detected.\nIntelligence Hub requires a Gemini API key to access real-time market data and tactical strategy. Please configure your environment to proceed.");
      return;
    }

    setIsLoading(true);
    setResponse('');
    setCitations([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let responseStream;

      if (activeMode === 'MARKET') {
        responseStream = await ai.models.generateContentStream({
          model: "gemini-3-flash-preview",
          contents: query,
          config: {
            tools: [{ googleSearch: {} }],
          },
        });
      } else {
        responseStream = await ai.models.generateContentStream({
          model: "gemini-3-flash-preview",
          contents: query,
          config: {
            systemInstruction: "As an IronClad strategy consultant for Minneapolis contractors, provide a punchy, low-latency tactical response to this query. Keep it industrial, highly actionable, performance-oriented, and under 150 words. Use clear spacing."
          }
        });
      }

      setIsLoading(false);
      setIsStreaming(true);
      let fullText = '';

      for await (const chunk of responseStream) {
        fullText += chunk.text;
        setResponse(fullText);
        
        // Extract grounding citations on the fly if available
        if (activeMode === 'MARKET' && citations.length === 0) {
          const chunks = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
          if (chunks) {
            const links = chunks
              .filter((c: any) => c.web)
              .map((c: any) => ({
                title: c.web.title || "Reference Source",
                uri: c.web.uri
              }));
            if (links.length > 0) {
              setCitations(links);
            }
          }
        }
      }
    } catch (err: any) {
      console.error("System Error:", err);
      const errString = err instanceof Error ? err.message : String(err);
      const errJson = JSON.stringify(err);
      const isAuthError = errString.includes("entity was not found") || 
                          errString.includes("404") || 
                          errString.includes("403") || 
                          errString.includes("permission") || 
                          errString.includes("PERMISSION_DENIED") ||
                          errJson.includes("404") ||
                          errJson.includes("403") ||
                          errJson.includes("PERMISSION_DENIED");
                          
      if (isAuthError) {
        setResponse(`[ACCESS DENIED]: 403 Permission Denied.\nYour API key lacks permission or billing is not enabled. Please verify your Google Cloud project settings.`);
      } else {
        setResponse(`[FATAL ERROR]: ${err.message || 'SYSTEM_UNREACHABLE'}\nPlease try again later.`);
      }
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  return (
    <section className="min-h-screen pt-12 pb-24 bg-base">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex justify-between items-center mb-12">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-muted text-[10px] font-bold uppercase tracking-[0.4em] hover:text-iron transition-colors group"
            aria-label="Return to Headquarters"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> BACK TO DASHBOARD
          </button>
          <div className="flex items-center gap-4 bg-panel border border-border px-4 py-2 rounded-sm backdrop-blur-md">
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">STATUS: ONLINE</span>
            <div className={`w-2 h-2 rounded-full shadow-glow ${isStreaming ? 'bg-iron animate-pulse' : 'bg-green-500'}`}></div>
          </div>
        </div>

        <div className="mb-12">
          <h1 className="text-huge mb-4 uppercase tracking-tighter">MARKET <span className="text-iron glow-text">INTELLIGENCE.</span></h1>
          <p className="text-lg md:text-xl text-muted font-bold uppercase tracking-widest max-w-3xl border-l-4 border-iron pl-6 leading-relaxed">
            Real-time market grounding and low-latency tactical consulting. Outmaneuver competitors with data.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-2 rounded-xl flex flex-col gap-2 border border-border">
              <button 
                onClick={() => { setActiveMode('MARKET'); setResponse(null); setQuery(''); }}
                className={`flex items-center gap-5 p-6 rounded-lg transition-all text-left relative overflow-hidden ${activeMode === 'MARKET' ? 'bg-iron text-black shadow-glow' : 'hover:bg-white/5 text-muted'}`}
                aria-pressed={activeMode === 'MARKET'}
              >
                {activeMode === 'MARKET' && <div className="absolute inset-0 bg-white/20 animate-pulse"></div>}
                <Globe size={28} className="relative z-10 shrink-0" />
                <div className="relative z-10">
                  <h4 className="font-display font-black text-xl uppercase tracking-wider leading-none mb-1">Market Analysis</h4>
                  <p className="text-[10px] font-bold uppercase opacity-80 font-mono">Grounded Intelligence</p>
                </div>
              </button>
              <button 
                onClick={() => { setActiveMode('STRATEGY'); setResponse(null); setQuery(''); }}
                className={`flex items-center gap-5 p-6 rounded-lg transition-all text-left relative overflow-hidden ${activeMode === 'STRATEGY' ? 'bg-iron text-black shadow-glow' : 'hover:bg-white/5 text-muted'}`}
                aria-pressed={activeMode === 'STRATEGY'}
              >
                {activeMode === 'STRATEGY' && <div className="absolute inset-0 bg-white/20 animate-pulse"></div>}
                <Zap size={28} className="relative z-10 shrink-0" />
                <div className="relative z-10">
                  <h4 className="font-display font-black text-xl uppercase tracking-wider leading-none mb-1">Strategy Lite</h4>
                  <p className="text-[10px] font-bold uppercase opacity-80 font-mono">Low-Latency Tactics</p>
                </div>
              </button>
            </div>

            <div className="p-8 rounded-xl relative overflow-hidden border border-border">
              <div className="absolute -right-4 -bottom-4 opacity-[0.03]"><Database size={120} /></div>
              <h5 className="text-[10px] font-black text-iron uppercase tracking-[0.3em] mb-6 flex items-center gap-2"><Activity size={12} /> SYSTEM STATUS</h5>
              <div className="space-y-5 relative z-10">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest font-mono border-b border-border/50 pb-2">
                  <span className="text-white/40">Model (Market)</span>
                  <span className="text-white">Flash 3.0</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest font-mono border-b border-border/50 pb-2">
                  <span className="text-white/40">Model (Strategy)</span>
                  <span className="text-iron font-black">Flash 3.0</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest font-mono">
                  <span className="text-white/40">Grounding</span>
                  <span className={activeMode === 'MARKET' ? 'text-green-500' : 'text-muted'}>{activeMode === 'MARKET' ? 'ACTIVE (Google)' : 'INACTIVE'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Terminal */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="rounded-xl p-1 overflow-hidden flex flex-col h-[650px] shadow-2xl relative border border-border">
              <div className="absolute inset-0 pointer-events-none rounded-xl"></div>
              
              <div className="bg-panel p-4 border-b border-border flex justify-between items-center relative z-10">
                <div className="flex items-center gap-3">
                  <Terminal size={16} className="text-iron" />
                  <span className="text-[10px] font-bold text-white tracking-[0.2em]">ANALYSIS FEED</span>
                </div>
                <div className="flex gap-2">
                   <div className="w-2.5 h-2.5 rounded-full bg-danger/80"></div>
                   <div className="w-2.5 h-2.5 rounded-full bg-iron/80"></div>
                   <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 font-mono scrollbar-thin scrollbar-thumb-iron/20 relative z-10 text-sm md:text-base bg-base/50">
                <AnimatePresence mode="wait">
                  {isLoading && !response ? (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center h-full text-iron space-y-6"
                    >
                      <Loader2 className="animate-spin" size={48} />
                      <p className="text-xs font-black uppercase tracking-[0.4em] animate-pulse">Connecting to Market Data...</p>
                    </motion.div>
                  ) : response ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-10"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-iron border-b border-iron/20 pb-2">
                          <Activity size={14} className={isStreaming ? 'animate-pulse' : ''} />
                          <span className="text-[10px] uppercase font-bold tracking-[0.3em]">
                            {isStreaming ? 'Analyzing...' : 'Analysis Complete'}
                          </span>
                        </div>
                        <div className="text-white/90 leading-relaxed whitespace-pre-wrap">
                          {response}
                          {isStreaming && <span className="inline-block w-2 h-4 bg-iron ml-1 animate-pulse"></span>}
                        </div>
                      </div>

                      {citations.length > 0 && (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="pt-8 border-t border-white/10 space-y-4"
                        >
                          <div className="flex items-center gap-3 text-green-500 border-b border-green-500/20 pb-2">
                            <ShieldCheck size={14} />
                            <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Verified Grounding Sources</span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {citations.map((cite, i) => (
                              <a 
                                key={i} 
                                href={cite.uri} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="bg-panel border border-border p-4 text-[11px] font-bold uppercase tracking-widest hover:border-iron hover:bg-white/5 transition-all flex items-center justify-between group rounded-lg glass-panel"
                              >
                                <span className="truncate pr-4 text-white/80 group-hover:text-iron transition-colors">{cite.title}</span>
                                <ExternalLink size={14} className="text-white/20 group-hover:text-iron transition-colors shrink-0" />
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                      <div ref={terminalEndRef} />
                    </motion.div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-40">
                       <MessageSquare size={64} className="text-iron" />
                       <p className="text-xs font-black uppercase tracking-[0.5em] max-w-sm leading-loose font-mono">
                         {activeMode === 'MARKET' 
                           ? "> AWAITING MARKET QUERY\n> (e.g. 'Current HVAC trends MN')" 
                           : "> AWAITING STRATEGY PROMPT\n> (e.g. 'Close price shoppers')"}
                       </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-4 bg-panel border-t border-border relative z-10 rounded-b-xl">
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-iron font-mono font-black animate-pulse">{'>'}</span>
                  <input 
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
                    disabled={isLoading || isStreaming}
                    placeholder={activeMode === 'MARKET' ? "Input query for Search Grounding..." : "Input prompt for Flash Lite Strategy..."}
                    className="w-full bg-transparent border-none py-4 pl-10 pr-16 text-white font-mono font-bold text-sm tracking-widest outline-none placeholder:text-white/20 disabled:opacity-50"
                  />
                  <button 
                    onClick={handleQuery}
                    disabled={isLoading || isStreaming || !query.trim()}
                    className="absolute right-2 bg-iron text-black p-3 rounded-lg hover:bg-white active:scale-95 disabled:opacity-20 transition-all shadow-glow"
                    aria-label="Send Query"
                  >
                    <ArrowLeft className="rotate-180" size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
               <span className="text-[10px] font-bold text-muted uppercase tracking-[0.2em] self-center mr-2 font-mono">SUGGESTED QUERIES:</span>
               {activeMode === 'MARKET' ? (
                 ['Minneapolis plumbing trends 2024', 'Hennepin County HVAC competition', 'Roofing material costs MN'].map(sample => (
                   <button 
                     key={sample} 
                     onClick={() => { setQuery(sample); }}
                     className="px-4 py-2 bg-panel border border-border rounded-lg text-[10px] font-bold uppercase tracking-widest text-muted hover:text-white hover:border-iron hover:bg-iron/10 transition-all font-mono glass-panel"
                   >
                     {sample}
                   </button>
                 ))
               ) : (
                 ['Closing high-ticket leads via SMS', 'Handling "Too expensive" replies', 'Best time to send booking links'].map(sample => (
                   <button 
                     key={sample} 
                     onClick={() => { setQuery(sample); }}
                     className="px-4 py-2 bg-panel border border-border rounded-lg text-[10px] font-bold uppercase tracking-widest text-muted hover:text-white hover:border-iron hover:bg-iron/10 transition-all font-mono glass-panel"
                   >
                     {sample}
                   </button>
                 ))
               )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntelligenceHub;
