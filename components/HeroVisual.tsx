import React, { useState, useEffect, useRef, Suspense } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, PerspectiveCamera, Stars } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Zap, ShieldAlert, ImageIcon, Activity, RefreshCw } from 'lucide-react';

// Local component aliases to fix JSX intrinsic element type errors in TypeScript
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;
const Mesh = 'mesh' as any;
const Group = 'group' as any;
const IcosahedronGeometry = 'icosahedronGeometry' as any;
const TorusGeometry = 'torusGeometry' as any;
const SphereGeometry = 'sphereGeometry' as any;
const Points = 'points' as any;
const PointsMaterial = 'pointsMaterial' as any;

const LOADING_STAGES = [
  "CONNECTING TO LOCAL NETWORK...",
  "ANALYZING MARKET DATA...",
  "GENERATING SERVICE SCHEMATIC...",
  "FINALIZING VISUALS..."
];

function Scene3D() {
  const groupRef = useRef<any>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} />
      <AmbientLight intensity={0.3} />
      <PointLight position={[5, 5, 5]} color="#F5B400" intensity={3} />
      <PointLight position={[-5, -5, -5]} color="#ffffff" intensity={1} />
      <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Group ref={groupRef}>
          {/* Core Data Node */}
          <Mesh>
            <IcosahedronGeometry args={[1.2, 1]} />
            <MeshDistortMaterial 
              color="#F5B400" 
              wireframe 
              speed={2} 
              distort={0.3} 
              transparent 
              opacity={0.4} 
            />
          </Mesh>
          
          {/* Orbital Rings */}
          <Mesh rotation={[Math.PI / 2, 0, 0]}>
            <TorusGeometry args={[2.2, 0.02, 16, 100]} />
            <MeshDistortMaterial color="#ffffff" transparent opacity={0.15} />
          </Mesh>
          <Mesh rotation={[0, Math.PI / 2, 0]}>
            <TorusGeometry args={[2.5, 0.02, 16, 100]} />
            <MeshDistortMaterial color="#F5B400" transparent opacity={0.25} />
          </Mesh>

          {/* Particle Cloud */}
          <Points>
             <SphereGeometry args={[3, 32, 32]} />
             <PointsMaterial color="#F5B400" size={0.03} transparent opacity={0.3} sizeAttenuation={true} />
          </Points>
        </Group>
      </Float>
    </>
  );
}

interface HeroVisualProps {
  activeTrade: string;
}

const HeroVisual: React.FC<HeroVisualProps> = ({ activeTrade }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStage, setLoadingStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const stageInterval = useRef<number | null>(null);

  useEffect(() => {
    if (loading) {
      let currentProgress = 0;
      stageInterval.current = window.setInterval(() => {
        setLoadingStage((prev) => (prev + 1) % LOADING_STAGES.length);
        currentProgress += Math.random() * 8;
        if (currentProgress > 98) currentProgress = 98;
        setProgress(Math.floor(currentProgress));
      }, 600);
    } else {
      if (stageInterval.current) {
        window.clearInterval(stageInterval.current);
        stageInterval.current = null;
      }
    }
    return () => {
      if (stageInterval.current) window.clearInterval(stageInterval.current);
    };
  }, [loading]);

  const handleResetSystem = async () => {
    try {
      if ((window as any).aistudio && typeof (window as any).aistudio.openSelectKey === 'function') {
        await (window as any).aistudio.openSelectKey();
        window.location.reload();
      }
    } catch (e) {
      console.error("Auth reset failed", e);
    }
  };

  const generateInfrastructureVisual = async () => {
    if (!process.env.API_KEY) {
      setError("CONFIGURATION_ERROR: API_KEY_MISSING");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    setProgress(0);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `Hyper-detailed cinematic render: Industrial steel vault core for ${activeTrade} infrastructure with glowing amber light paths, obsidian machinery, heavy brushed metal textures, futuristic cooling vents, Minneapolis contractor gear influence, high-end commercial hardware photography, 8k resolution, gold and black theme.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        },
      });

      let foundImage = false;
      const candidates = response.candidates || [];
      if (candidates.length > 0 && candidates[0].content?.parts) {
        const parts = candidates[0].content.parts || [];
        for (const part of parts) {
          if (part.inlineData) {
            setImageUrl(`data:image/png;base64,${part.inlineData.data}`);
            foundImage = true;
            break;
          }
        }
      }

      if (!foundImage) {
        throw new Error("EMPTY_STREAM: Imagery generation failed.");
      }

      setProgress(100);
    } catch (err: any) {
      console.error("Generation error:", err);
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
        setError("AUTH_FAILURE: KEY_REJECTED");
      } else {
        setError("GEN_FAULT: SYSTEM_TIMEOUT");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full aspect-square industrial-panel group bg-black shadow-glow overflow-hidden rounded-xl">
      <div className="absolute inset-0 scanline pointer-events-none z-20"></div>
      
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas gl={{ antialias: true }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </Canvas>
      </div>

      <AnimatePresence mode="wait">
        {imageUrl ? (
          <motion.div 
            key="image"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 z-10"
          >
            <img 
              src={imageUrl} 
              alt="IronClad System Schematic" 
              className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 mix-blend-screen"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-transparent opacity-90"></div>
          </motion.div>
        ) : (
          <motion.div 
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8 backdrop-blur-[4px]"
          >
            {loading ? (
              <div className="w-full max-w-[280px] space-y-8 text-center glass-panel p-8 rounded-xl border border-iron/20">
                <div className="relative inline-flex items-center justify-center">
                  <div className="absolute inset-0 blur-xl bg-iron/30 rounded-full animate-pulse"></div>
                  <Loader2 className="text-iron animate-spin relative z-10" size={56} />
                  <Activity className="absolute text-iron/50 animate-pulse" size={24} />
                </div>
                <div className="space-y-4">
                  <p className="font-mono text-[10px] text-iron font-bold tracking-[0.2em] text-left">
                    {LOADING_STAGES[loadingStage]}
                  </p>
                  <div className="w-full h-1.5 bg-black rounded-full overflow-hidden border border-border">
                    <motion.div 
                      className="h-full bg-iron shadow-[0_0_15px_#F5B400]"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ type: "spring", bounce: 0 }}
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black text-muted uppercase tracking-[0.5em] font-mono">STATUS</p>
                    <p className="text-[10px] font-black text-iron uppercase tracking-[0.2em] font-mono">{progress}%</p>
                  </div>
                </div>
              </div>
            ) : error ? (
              <div className="text-center space-y-8 glass-panel p-8 rounded-xl border-danger/30 animate-in zoom-in-95 duration-300">
                <ShieldAlert className="text-danger mx-auto drop-shadow-[0_0_15px_#FF3B30]" size={56} />
                <div className="space-y-3">
                  <h4 className="font-mono text-[12px] text-danger font-bold tracking-[0.2em]">{error === 'CONFIGURATION_ERROR: API_KEY_MISSING' ? 'SYSTEM_OFFLINE' : 'CONNECTION_ERROR'}</h4>
                  <p className="text-muted text-[10px] font-bold uppercase tracking-widest leading-relaxed max-w-[220px] mx-auto font-mono">
                    {error === 'CONFIGURATION_ERROR: API_KEY_MISSING' 
                      ? "Infrastructure visualization requires a Gemini API key. Please configure your environment to enable high-performance visuals."
                      : "Local network rejected credentials. The generation service is currently unavailable."}
                  </p>
                </div>
                {error !== 'CONFIGURATION_ERROR: API_KEY_MISSING' && (
                  <button 
                    onClick={() => setError(null)}
                    className="bg-iron text-black px-8 py-4 text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all active:scale-95 flex items-center gap-3 mx-auto rounded-button shadow-lg shadow-iron/20"
                  >
                    <RefreshCw size={14} /> RETRY CONNECTION
                  </button>
                )}
              </div>
            ) : (
              <div className="text-center space-y-10 group p-10 rounded-xl border border-white/5 hover:border-iron/30 transition-colors">
                <div className="relative">
                  <div className="absolute inset-0 bg-iron/0 rounded-full scale-150 blur-2xl group-hover:bg-iron/20 transition-colors duration-500"></div>
                  <div className="w-24 h-24 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-border group-hover:border-iron/50 transition-all group-hover:scale-110 relative z-10 shadow-xl">
                    <ImageIcon className="text-muted group-hover:text-iron transition-colors" size={36} />
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="font-mono text-[12px] text-iron font-bold tracking-[0.3em]">VISUAL_INITIALIZATION</h4>
                    <p className="text-[10px] text-muted font-bold uppercase tracking-widest max-w-[200px] mx-auto">Generate heavy industrial capture schematic</p>
                  </div>
                  <button 
                    onClick={generateInfrastructureVisual}
                    className="w-full bg-iron text-black px-8 py-4 text-[11px] font-black uppercase tracking-widest shadow-hard hover:bg-white transition-all active:scale-95 rounded-button"
                  >
                    GENERATE VISUAL
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
        <div className="flex items-center gap-3 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg">
          <div className={`w-2 h-2 rounded-full ${imageUrl ? 'bg-green-500' : 'bg-iron'} animate-pulse shadow-[0_0_8px_currentColor]`}></div>
          <p className="text-[10px] font-bold text-white uppercase tracking-[0.2em] font-mono">LOCAL_SERVER_42</p>
        </div>
      </div>
    </div>
  );
};

export default HeroVisual;
