"use client";

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Hero from '../Components/Hero';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Navigation,
  Search,
  ChevronRight,
  Star,
  MapPin,
  Phone,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Menu,
  X,
  Gauge,
  Fuel,
  ShieldCheck,
  Award
} from 'lucide-react';

// --- CUSTOM CURSOR WITH SMOKE EFFECT ---
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Add a smoke particle
      const newParticle = {
        id: Math.random(),
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 20 + 10,
      };

      setTrail((prev) => [...prev.slice(-15), newParticle]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <AnimatePresence>
        {trail.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.4, scale: 0.5 }}
            animate={{ opacity: 0, scale: 2.5, y: -20, x: (Math.random() - 0.5) * 20 }}
            exit={{ opacity: 0 }}
            className="fixed pointer-events-none rounded-full bg-gray-500 blur-xl z-40"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              transform: 'translate(-50%, -50%)'
            }}
          />
        ))}
      </AnimatePresence>
      <div
        className="fixed pointer-events-none z-50 text-3xl"
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%) rotate(45deg)'
        }}
      >
        🏎️
      </div>
    </>
  );
};

// --- NAVIGATION ---
// Extracted to Components/Navbar.js

// --- HERO SECTION ---
// Extracted to Components/Hero.js

// --- CAR CARDS (2D TO 3D POP-OUT) ---
const CarCard = ({ car }) => {
  return (
    <motion.div
      whileHover="hover"
      className="relative group bg-[#111] border border-white/5 overflow-visible rounded-xl p-6 transition-all"
    >
      <div className="relative h-48 mb-8 z-0">
        {/* The "2D" Plane */}
        <div className="absolute inset-0 bg-gradient-to-tr from-red-950 to-black rounded-lg transform skew-y-3 group-hover:skew-y-0 transition-transform duration-500" />

        {/* The "3D" Pop-out Car */}
        <motion.img
          variants={{
            hover: {
              scale: 1.2,
              y: -40,
              rotate: -5,
              z: 50,
              filter: "drop-shadow(0px 30px 20px rgba(0,0,0,0.8))"
            }
          }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          src={car.image}
          alt={car.name}
          className="absolute inset-0 w-full h-full object-contain z-10"
        />
      </div>

      <div className="relative z-20">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-black text-white italic uppercase">{car.name}</h3>
          <span className="text-yellow-500 font-bold">{car.year}</span>
        </div>

        <div className="flex gap-4 mb-6 text-white/50 text-sm">
          <div className="flex items-center gap-1"><Gauge className="w-4 h-4" /> {car.miles}k mi</div>
          <div className="flex items-center gap-1"><Fuel className="w-4 h-4" /> {car.type}</div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="text-3xl font-black text-white italic tracking-tighter">${car.price.toLocaleString('en-US')}</span>
          <button className="bg-white text-black p-3 rounded-full hover:bg-red-600 hover:text-white transition-colors">
            <ChevronRight />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const CarListings = () => {
  const cars = [
    { name: "BMW M5 Competition", price: 89000, miles: 12, type: "Gasoline", year: 2022, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800&auto=format&fit=crop" },
    { name: "Audi RS7 Sportback", price: 112000, miles: 8, type: "Hybrid", year: 2023, image: "https://images.unsplash.com/photo-1606148601614-722749454848?q=80&w=800&auto=format&fit=crop" },
    { name: "Mercedes G63 AMG", price: 175000, miles: 5, type: "Gasoline", year: 2023, image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?q=80&w=800&auto=format&fit=crop" },
    { name: "Porsche 911 GT3", price: 210000, miles: 2, type: "Gasoline", year: 2023, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="listings" className="py-24 bg-[#0a0a0a] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-red-600 font-bold uppercase tracking-[0.2em] mb-4">Inventory</h2>
            <h3 className="text-5xl md:text-6xl font-black text-white italic uppercase tracking-tighter">Available <span className="text-red-600">Beasts</span></h3>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-white text-black font-bold rounded-sm skew-x-[-12deg]">ALL MODELS</button>
            <button className="px-8 py-3 border border-white/20 text-white font-bold rounded-sm skew-x-[-12deg] hover:bg-white/10 transition-all">FILTER</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {cars.map((car, idx) => (
            <CarCard key={idx} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- CUSTOMER REVIEWS ---
const Reviews = () => {
  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black text-white italic uppercase mb-2">The <span className="text-yellow-500">Satisfied</span> Crew</h3>
          <p className="text-white/40 uppercase tracking-widest text-sm font-bold">What our luxury drivers say</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-[#111] p-8 border-l-4 border-red-600">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />)}
              </div>
              <p className="text-white italic mb-6">"Finding a used BMW in this condition was a dream. The Car Mart team treats second-hand cars like they just rolled off the factory floor."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-800 rounded-full" />
                <div>
                  <h4 className="text-white font-bold">John Wick</h4>
                  <p className="text-red-600 text-xs font-black uppercase">Audi Enthusiast</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- FOOTER ---
// Extracted to Components/Footer.js

// --- MAIN APP ---
export default function App() {
  return (
    <div className="min-h-screen bg-black font-sans selection:bg-red-600 selection:text-white">
      {/* <CustomCursor /> */}
      <Navbar />

      <main>
        <Hero />

        {/* Why Choose Us Icons */}
        <section className="bg-black py-16 px-6 border-y border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <ShieldCheck className="w-12 h-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-white font-black italic uppercase">Certified</h4>
            </div>
            <div className="text-center group">
              <Award className="w-12 h-12 text-yellow-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-white font-black italic uppercase">Luxury Only</h4>
            </div>
            <div className="text-center group">
              <Search className="w-12 h-12 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-white font-black italic uppercase">Inspected</h4>
            </div>
            <div className="text-center group">
              <Phone className="w-12 h-12 text-yellow-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-white font-black italic uppercase">24/7 Support</h4>
            </div>
          </div>
        </section>

        <CarListings />

        {/* CRAZY CALL TO ACTION */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549399542-7e3f8b79c34b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-fixed bg-center opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />

          <div className="relative z-10 text-center">
            <h2 className="text-6xl md:text-8xl font-black italic text-white uppercase tracking-tighter mb-8 leading-none">
              READY TO <span className="text-red-600">IGNITE?</span>
            </h2>
            <button className="bg-red-600 hover:bg-red-700 text-white text-2xl font-black px-12 py-6 rounded-sm skew-x-[-12deg] transition-all transform hover:scale-105 hover:rotate-2">
              BOOK A TEST DRIVE
            </button>
          </div>
        </section>

        <Reviews />
      </main>

      <Footer />
    </div>
  );
}