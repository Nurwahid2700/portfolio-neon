import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-24 px-6 md:px-12 lg:px-16 border-t border-border bg-white">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                {/* Judul Kiri */}
                <div className="md:col-span-4">
                    <h2 className="text-sm font-mono text-muted tracking-widest mb-4">(01) — ABOUT</h2>
                    <h3 className="text-3xl font-bold leading-tight text-black">
                        Mahasiswa Informatika,<br/>Visual Enthusiast.
                    </h3>
                </div>

                {/* Konten Kanan */}
                <div className="md:col-span-8 space-y-8">
                    <p className="text-xl text-gray-800 leading-relaxed font-light">
                        Halo, saya Rizki. Saat ini menempuh pendidikan semester 5 di Universitas Wanita Internasional. Saya memiliki obsesi pada detail visual dan struktur kode yang rapi.
                    </p>
                    <p className="text-muted leading-relaxed">
                        Meskipun latar belakang saya adalah teknis (Informatika), hati saya ada pada desain. Saya percaya bahwa aplikasi terbaik adalah yang tidak membuat penggunanya berpikir keras ("Don't make me think").
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 mt-8 border-t border-border">
                        <div>
                            <span className="block text-3xl font-bold text-black mb-1">5th</span>
                            <span className="text-xs text-muted uppercase tracking-wider">Semester</span>
                        </div>
                        <div>
                            <span className="block text-3xl font-bold text-black mb-1">10+</span>
                            <span className="text-xs text-muted uppercase tracking-wider">Projects Done</span>
                        </div>
                        <div>
                            {/* Bahasa Updated */}
                            <span className="block text-3xl font-bold text-black mb-1">ID/EN</span>
                            <span className="text-xs text-muted uppercase tracking-wider">Language</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;