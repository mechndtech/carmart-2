"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      // Add "smoke" particles
      setTrail((prev) => [...prev.slice(-10), { x: e.clientX, y: e.clientY, id: Date.now() }]);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      {trail.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 3 }}
          className="fixed pointer-events-none w-4 h-4 bg-gray-400 rounded-full blur-xl z-40"
          style={{ left: p.x, top: p.y }}
        />
      ))}
      <div 
        className="fixed pointer-events-none z-50 text-2xl transition-transform duration-75"
        style={{ left: mousePos.x, top: mousePos.y, transform: 'translate(-50%, -50%) rotate(45deg)' }}
      >
        🏎️
      </div>
    </>
  );
}