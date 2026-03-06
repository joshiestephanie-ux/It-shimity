import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, ThreeElements } from '@react-three/fiber';
import { Points, PointMaterial, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

const GridHelper = 'gridHelper' as any;
const Group = 'group' as any;
const Mesh = 'mesh' as any;
const BoxGeometry = 'boxGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const CircleGeometry = 'circleGeometry' as any;
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;
const Color = 'color' as any;

const Grid = () => {
  const size = 20;
  const divisions = 20;
  return (
    <GridHelper 
      args={[size, divisions, '#FFB300', '#1E1E1E']} 
      position={[0, -1, 0]} 
      rotation={[0, 0, 0]}
    />
  );
};

const Pulse = ({ position }: { position: [number, number, number] }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.scale.y = 1 + Math.sin(t * 4) * 0.5;
      ref.current.position.y = ref.current.scale.y / 2 - 1;
    }
  });

  return (
    <Group position={position}>
      <Mesh ref={ref}>
        <BoxGeometry args={[0.1, 2, 0.1]} />
        <MeshStandardMaterial color="#FFB300" emissive="#FFB300" emissiveIntensity={2} transparent opacity={0.8} />
      </Mesh>
      <Mesh position={[0, -0.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <CircleGeometry args={[0.3, 32]} />
        <MeshStandardMaterial color="#FFB300" transparent opacity={0.2} />
      </Mesh>
    </Group>
  );
};

const MinneapolisMap = () => {
  // Mock coordinates for MSP area
  const points = useMemo(() => [
    { pos: [2, 0, 3] as [number, number, number], label: "Downtown" },
    { pos: [-3, 0, 1] as [number, number, number], label: "St. Louis Park" },
    { pos: [4, 0, -2] as [number, number, number], label: "St. Paul" },
    { pos: [-1, 0, -4] as [number, number, number], label: "Bloomington" },
    { pos: [5, 0, 4] as [number, number, number], label: "Woodbury" },
  ], []);

  return (
    <Group>
      {points.map((p, i) => (
        <React.Fragment key={i}>
          <Pulse position={p.pos} />
          <Text
            position={[p.pos[0], 1.5, p.pos[2]]}
            fontSize={0.2}
            color="#FFFFFF"
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
          >
            {p.label}
          </Text>
        </React.Fragment>
      ))}
    </Group>
  );
};

const CommandCenter3D: React.FC = () => {
  return (
    <div className="w-full h-[500px] bg-base relative rounded-lg overflow-hidden border border-border glass-panel scanline">
      <div className="absolute top-6 left-6 z-10">
        <div className="tag-engraved bg-panel/80 backdrop-blur-md px-4 py-2 rounded-md border border-border flex items-center gap-3">
          <div className="w-2 h-2 bg-iron rounded-full animate-pulse shadow-glow"></div>
          <span className="text-[10px] font-black tracking-[0.3em] text-white uppercase">MN_COMMAND_CENTER: ACTIVE</span>
        </div>
      </div>
      
      <Canvas camera={{ position: [10, 10, 10], fov: 35 }}>
        <Color attach="background" args={['#050505']} />
        <AmbientLight intensity={0.5} />
        <PointLight position={[10, 10, 10]} intensity={1} color="#FFB300" />
        
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <MinneapolisMap />
          <Grid />
        </Float>
        
        <Points limit={1000}>
          <PointMaterial transparent color="#FFB300" size={0.05} sizeAttenuation={true} depthWrite={false} />
        </Points>
      </Canvas>

      <div className="absolute bottom-6 right-6 z-10 flex flex-col gap-2">
        <div className="text-[9px] font-mono text-muted uppercase tracking-widest bg-panel/50 p-2 border border-border">
          LAT: 44.9778° N <br />
          LON: 93.2650° W
        </div>
      </div>
    </div>
  );
};

export default CommandCenter3D;
