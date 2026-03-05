"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    const carY = useTransform(scrollY, [0, 500], [0, 200]);
    const textOpacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#050505] pt-24">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-red-900/10 blur-[120px] rounded-full" />

            <div className="relative z-10 text-center px-4 mt-16">
                <motion.div style={{ opacity: textOpacity }}>
                    <h2 className="text-red-600 font-black tracking-[0.3em] uppercase mb-4 text-xl">Luxury Redefined</h2>
                    <h1 className="text-7xl md:text-9xl font-black italic text-white tracking-tighter uppercase leading-none mb-8">
                        SECOND HAND<br />
                        <span className="text-transparent border-t border-b border-white px-4 inline-block my-2" style={{ WebkitTextStroke: '2px white' }}>FIRST CLASS</span>
                    </h1>
                </motion.div>

                <motion.div
                    style={{ y: carY }}
                    className="relative mt-12"
                >
                    {/* Mock Car Silhouette / Image Placeholder */}
                    <div className="relative w-[300px] md:w-[800px] h-[200px] md:h-[400px] mx-auto">
                        <img
                            src="https://images.unsplash.com/photo-1617814076367-b759c7d8e73a?q=80&w=2000&auto=format&fit=crop"
                            alt="Luxury Car"
                            className="w-full h-full object-contain drop-shadow-[0_35px_35px_rgba(255,0,0,0.3)]"
                        />
                        {/* 3D Visual Effect Layer */}
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] h-12 bg-black/80 blur-2xl rounded-[100%] scale-y-[0.3]" />
                    </div>
                </motion.div>
            </div>

            {/* Decorative Text */}
            <div className="absolute bottom-10 left-10 flex flex-col gap-2 border-l-4 border-red-600 pl-6">
                <span className="text-white/50 text-xs font-bold uppercase tracking-widest">Est. 1995</span>
                <span className="text-white text-xl font-black">PREMIUM MOTORS</span>
            </div>
        </section>
    );
};

export default Hero;
