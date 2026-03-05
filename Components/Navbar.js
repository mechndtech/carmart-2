"use client";

import React, { useState, useEffect } from 'react';
import { Star, Menu } from 'lucide-react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#" },
        { name: "About Us", href: "#about" },
        { name: "Available Cars", href: "#listings" },
        { name: "Contact Us", href: "#contact" },
    ];

    return (
        <nav className={`fixed w-full z-30 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4 border-b border-red-600/30' : 'bg-transparent py-8'}`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="bg-red-600 px-3 py-1 font-black italic text-white skew-x-[-12deg] text-2xl border-2 border-white">
                        CAR<span className="text-black">MART</span>
                    </div>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-white hover:text-red-500 font-bold uppercase tracking-widest text-sm transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-black px-6 py-2 rounded-sm skew-x-[-12deg] transition-all transform hover:scale-110">
                        LIST A CAR
                    </button>
                    <button className="text-white hover:text-red-500">
                        <Star className="w-6 h-6" />
                    </button>
                </div>

                <div className="md:hidden text-white">
                    <Menu className="w-8 h-8" />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
