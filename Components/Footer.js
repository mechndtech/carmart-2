"use client";

import React from 'react';
import {
    Instagram,
    Twitter,
    Facebook,
    MapPin,
    Phone,
    Clock,
    ChevronRight
} from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-[#050505] pt-24 pb-12 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <div className="bg-red-600 px-3 py-1 font-black italic text-white skew-x-[-12deg] text-3xl border-2 border-white inline-block mb-6">
                            CAR<span className="text-black">MART</span>
                        </div>
                        <p className="text-white/40 mb-8 max-w-xs">Elevating the second-hand market with luxury standards and mechanical perfection.</p>
                        <div className="flex gap-4">
                            <div className="p-2 bg-white/5 rounded-full hover:bg-red-600 transition-colors cursor-pointer"><Instagram className="text-white w-5 h-5" /></div>
                            <div className="p-2 bg-white/5 rounded-full hover:bg-red-600 transition-colors cursor-pointer"><Twitter className="text-white w-5 h-5" /></div>
                            <div className="p-2 bg-white/5 rounded-full hover:bg-red-600 transition-colors cursor-pointer"><Facebook className="text-white w-5 h-5" /></div>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase mb-6 tracking-widest text-sm border-b border-red-600 pb-2 inline-block">Location</h4>
                        <div className="flex gap-4 text-white/60 mb-4">
                            <MapPin className="text-red-600 w-5 h-5 shrink-0" />
                            <span>123 Luxury Drive, Automotive District, CA 90210</span>
                        </div>
                        <div className="flex gap-4 text-white/60">
                            <Phone className="text-red-600 w-5 h-5 shrink-0" />
                            <span>+1 (800) CAR-MART</span>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase mb-6 tracking-widest text-sm border-b border-red-600 pb-2 inline-block">Hours</h4>
                        <div className="flex gap-4 text-white/60 mb-2">
                            <Clock className="text-red-600 w-5 h-5 shrink-0" />
                            <div>
                                <p className="font-bold text-white">Mon - Fri</p>
                                <p>09:00 AM - 08:00 PM</p>
                            </div>
                        </div>
                        <div className="flex gap-4 text-white/60">
                            <Clock className="text-red-600 w-5 h-5 shrink-0" />
                            <div>
                                <p className="font-bold text-white">Sat - Sun</p>
                                <p>10:00 AM - 05:00 PM</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase mb-6 tracking-widest text-sm border-b border-red-600 pb-2 inline-block">Newsletter</h4>
                        <p className="text-white/40 text-sm mb-4">Get first access to new listings.</p>
                        <div className="flex">
                            <input type="text" placeholder="Email" className="bg-white/5 border border-white/10 px-4 py-2 w-full text-white focus:outline-none focus:border-red-600" />
                            <button className="bg-red-600 px-4 text-white"><ChevronRight /></button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/20 text-xs uppercase font-bold tracking-[0.3em]">© 2024 CAR MART LUXURY MOTORS. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8 text-white/20 text-xs font-bold uppercase tracking-widest">
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Terms</a>
                        <a href="#" className="hover:text-white">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
