import React from 'react';

// --- BAGIAN 1: IMPORT GAMBAR (Pastikan file ada di src/assets/) ---
// UI/UX Images
import syntaxImg from '../assets/syntax.png';   
import minegramImg from '../assets/minegram.png';
import portoImg from '../assets/porto.png';

// Visual Art Images (GAMBAR BARU)
// Pastikan Anda menyimpan 3 file ini di folder assets dengan nama persis:
// 1. minephone.png
// 2. minearts.png
// 3. minegym.png
import minephoneImg from '../assets/minephone.png';
import mineartsImg from '../assets/minearts.png';
import minegymImg from '../assets/minegym.png';

const Projects = () => {
    
    // Fungsi fallback agar tidak error jika gambar belum ada
    const getImage = (img) => {
        return img || "https://placehold.co/600x800/f3f4f6/000000?text=Image+Not+Found";
    };

    // --- DATA UI/UX (TETAP SAMA) ---
    const uiuxProjects = [
        {
            title: "Syntax Parfume",
            desc: "Website E-Commerce elegan untuk brand parfum lokal.",
            tags: ["E-Commerce", "Branding", "Web Design"],
            image: syntaxImg, 
            link: "https://www.figma.com/design/9gWyGa4LCiKN8hsWOY2iGc/Syntax-Parfume?node-id=0-1&t=3qwCT5V00QdJdzhg-1"
        },
        {
            title: "Minegram Platform",
            desc: "Studi kasus replikasi UI/UX Instagram (Social Media Clone).",
            tags: ["Mobile App", "UI Clone", "Case Study"],
            image: minegramImg, 
            link: "https://www.figma.com/design/z0WWmXAbFJEKFmiBJCt8Dm/Minergram?node-id=0-1&t=yF3uiVsJCC9VbxXC-1"
        },
        {
            title: "Personal Portfolio V1",
            desc: "Eksplorasi desain website portfolio personal sebelumnya.",
            tags: ["Portfolio", "Personal Branding"],
            image: portoImg, 
            link: "https://www.figma.com/design/LlvIJtTrlirhSRIU7CGfce/Web-Porto-folio?node-id=0-1&t=sVclVvx5z8TufPt3-1"
        }
    ];

    // --- DATA VISUAL ART (BARU: Canva - Figma - Canva) ---
    const visualArts = [
        {
            title: "Minephone",
            tool: "Canva",
            desc: "Konsep desain promosi smartphone futuristik.",
            image: minephoneImg // Posisi 1 (Kiri)
        },
        {
            title: "Minearts",
            tool: "Figma",
            desc: "Eksplorasi layout artistik dan tipografi digital.",
            image: mineartsImg  // Posisi 2 (Tengah)
        },
        {
            title: "Minegym",
            tool: "Canva",
            desc: "Poster branding untuk pusat kebugaran modern.",
            image: minegymImg   // Posisi 3 (Kanan)
        }
    ];

    return (
        <section id="projects" className="py-24 px-6 md:px-12 lg:px-16 border-t border-border bg-white">
            <h2 className="text-sm font-mono text-muted tracking-widest mb-16 uppercase">(02) — Selected Works</h2>

            {/* --- SECTION 1: UI/UX DESIGN --- */}
            <div className="mb-32">
                <div className="flex justify-between items-end mb-12 border-b border-border pb-6">
                    <h3 className="text-4xl font-bold text-black">Interface Design</h3>
                    <span className="text-muted text-sm hidden md:block">Figma Prototypes</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {uiuxProjects.map((project, index) => (
                        <a key={index} href={project.link} target="_blank" rel="noreferrer" className="group block">
                            <div className="overflow-hidden bg-surface border border-border aspect-video mb-6 relative">
                                <img 
                                    src={getImage(project.image)} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100 grayscale group-hover:grayscale-0" 
                                />
                                <div className="absolute top-3 right-3 bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm">
                                    <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="text-xl font-bold text-black mb-1 group-hover:underline decoration-1 underline-offset-4">{project.title}</h4>
                                <p className="text-muted text-sm mb-3">{project.desc}</p>
                                <div className="flex gap-2 flex-wrap">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-[10px] border border-gray-300 px-2 py-1 text-muted uppercase tracking-wider">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            {/* --- SECTION 2: VISUAL & CREATIVE (UPDATE TERBARU) --- */}
            <div>
                <div className="flex justify-between items-end mb-12 border-b border-border pb-6">
                    <h3 className="text-4xl font-bold text-black">Visual & Creative</h3>
                    <span className="text-muted text-sm hidden md:block">Graphic Design</span>
                </div>

                {/* Grid 3 Kolom untuk Potret */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {visualArts.map((art, idx) => (
                        <div key={idx} className="group">
                            {/* Gambar Potret Tinggi */}
                            <div className="h-[500px] bg-surface border border-border overflow-hidden relative mb-6">
                                <img 
                                    src={getImage(art.image)} 
                                    alt={art.title} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out" 
                                />
                                {/* Label Tools Melayang di Atas Gambar (Opsional/Estetik) */}
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur text-black text-[10px] font-bold px-3 py-1 border border-gray-200 uppercase tracking-widest">
                                        {art.tool}
                                    </span>
                                </div>
                            </div>

                            {/* Keterangan di Bawah Desain */}
                            <div className="flex justify-between items-start border-t border-gray-100 pt-4">
                                <div>
                                    <h4 className="text-lg font-bold text-black mb-1">{art.title}</h4>
                                    <p className="text-sm text-muted leading-relaxed max-w-xs">{art.desc}</p>
                                </div>
                                {/* Ikon Tools di Kanan Bawah */}
                                <div className="text-right">
                                     <span className={`text-xs font-mono px-2 py-1 rounded ${art.tool === 'Figma' ? 'bg-black text-white' : 'bg-gray-200 text-black'}`}>
                                        {art.tool}
                                     </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;