import React from 'react';
// Pastikan gambar profile ada di src/assets/profile.png
import profileImg from '../assets/profile.png'; 

const Hero = () => {
    return (
        <section id="home" className="h-screen flex flex-col md:flex-row bg-bg overflow-hidden relative">
            
            {/* KOLOM KIRI: Teks & Informasi */}
            <div className="w-full md:w-1/2 lg:w-7/12 flex flex-col justify-between px-8 md:px-12 lg:px-16 py-12 border-r border-border relative z-10 bg-bg">
                
                {/* Header Kecil */}
                <div className="animate-slide-up">
                    <p className="text-muted text-xs font-mono tracking-widest uppercase mb-2">
                        Portfolio 2026 — Vol. 01
                    </p>
                    <div className="h-[1px] w-20 bg-black"></div>
                </div>

                {/* Main Headline */}
                <div className="flex flex-col gap-6 justify-center h-full">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-txt">
                        RIZKI<br />
                        <span className="text-muted">NURWAHID.</span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-txt font-light max-w-md mt-4">
                        Informatics Student &<br/>
                        <span className="border-b border-black pb-1">Digital Product Designer.</span>
                    </p>

                    <p className="text-muted text-sm leading-relaxed max-w-sm mt-4">
                        Menciptakan keseimbangan antara logika kode dan estetika visual. Fokus pada UI/UX yang bersih, tegas, dan fungsional.
                    </p>
                </div>

                {/* Footer / CTA Area */}
                <div className="flex items-center gap-8 pt-8 border-t border-border">
                    <a href="#projects" className="group flex items-center gap-3 text-txt text-sm font-bold tracking-widest uppercase hover:text-muted transition-colors">
                        <span className="w-8 h-[1px] bg-black group-hover:w-12 transition-all"></span>
                        Selected Works
                    </a>
                    <a href="#contact" className="text-muted text-sm hover:text-black transition-colors">
                        Contact Me
                    </a>
                </div>
            </div>

            {/* KOLOM KANAN: Visual Image (Grayscale -> Color) */}
            <div className="w-full md:w-1/2 lg:w-5/12 h-1/2 md:h-full relative bg-gray-100 overflow-hidden group">
                <img 
                    src={profileImg} 
                    alt="Rizki Nurwahid" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out scale-100 group-hover:scale-105"
                />
                
                {/* Label Kecil */}
                <div className="absolute bottom-0 left-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="text-white text-xs font-mono bg-black px-3 py-1 inline-block">
                        AVAILABLE FOR FREELANCE
                    </p>
                </div>
            </div>
            
        </section>
    );
};

export default Hero;