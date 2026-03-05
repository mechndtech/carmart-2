"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, MeshDistortMaterial } from "@react-three/drei";

export default function Hero3D() {
  return (
    <div className="h-screen w-full bg-black relative">
      <div className="absolute top-1/2 left-10 z-10 text-white max-w-xl">
        <h1 className="text-8xl font-black italic tracking-tighter uppercase">
          Car <span className="text-yellow-500">Mart</span>
        </h1>
        <p className="text-red-600 font-bold text-xl mt-4">LUXURY REDEFINED. SECOND HAND, FIRST CLASS.</p>
      </div>
      
      <Canvas dpr={[1, 2]} shadows camera={{ fov: 45 }}>
        <color attach="background" args={["#050505"]} />
        <Stage environment="city" intensity={0.6}>
           {/* Replace with an actual .glb model of a BMW/Audi */}
           <mesh rotation={[0, 10, 0]}>
             <boxGeometry args={[2, 1, 4]} />
             <MeshDistortMaterial color="#FFD700" speed={2} distort={0.1} />
           </mesh>
        </Stage>
        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  );
}