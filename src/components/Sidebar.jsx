import React, { useState } from 'react';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Work', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            {/* MOBILE HEADER (HP) */}
            <div className="md:hidden fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-border px-6 py-4 flex justify-between items-center">
                <span className="font-bold tracking-widest text-xl text-black">RIZKI.</span>
                <button onClick={() => setIsOpen(!isOpen)} className="text-black font-bold text-xs tracking-widest uppercase">
                    {isOpen ? "CLOSE" : "MENU"}
                </button>
            </div>

            {/* MOBILE MENU OVERLAY */}
            {isOpen && (
                <div className="md:hidden fixed inset-0 bg-white z-40 flex flex-col items-center justify-center space-y-8 animate-fade-in">
                    {navItems.map((item) => (
                        <a key={item.name} href={item.href} onClick={() => setIsOpen(false)} className="text-3xl font-bold text-black hover:text-gray-500 transition-colors">
                            {item.name}
                        </a>
                    ))}
                    <div className="flex gap-6 mt-8">
                        <a href="https://www.instagram.com/minerlg27/" target="_blank" rel="noreferrer" className="text-sm font-bold tracking-widest text-black">INSTAGRAM</a>
                        <a href="https://www.linkedin.com/in/rizki-nurwahid-5b5960370" target="_blank" rel="noreferrer" className="text-sm font-bold tracking-widest text-black">LINKEDIN</a>
                    </div>
                </div>
            )}

            {/* DESKTOP SIDEBAR (Laptop) */}
            <aside className="hidden md:flex fixed left-0 top-0 h-screen w-20 lg:w-64 flex-col justify-between border-r border-border bg-surface py-12 px-0 lg:px-8 z-50">
                {/* Logo / Name */}
                <div className="flex flex-col items-center lg:items-start">
                    <h1 className="text-2xl font-bold tracking-tighter hidden lg:block text-black">
                        RIZKI<br/><span className="text-muted font-normal text-base">NURWAHID</span>
                    </h1>
                    <span className="text-2xl font-bold lg:hidden text-black">R.</span>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col space-y-6 items-center lg:items-start w-full">
                    {navItems.map((item) => (
                        <a 
                            key={item.name} 
                            href={item.href} 
                            className="text-muted hover:text-black hover:translate-x-2 transition-all duration-300 text-sm lg:text-lg font-medium tracking-wide"
                        >
                            {item.name}
                        </a>
                    ))}
                </nav>

                {/* Socials Links */}
                <div className="flex flex-col gap-6 items-center lg:items-start w-full">
                    <div className="w-8 h-[1px] bg-gray-300 hidden lg:block"></div>
                    
                    <a href="https://www.instagram.com/minerlg27/" target="_blank" rel="noreferrer"
                        className="text-[10px] lg:text-xs font-bold text-muted hover:text-black tracking-widest vertical-text lg:rotate-0 transition-colors uppercase">
                        INSTAGRAM
                    </a>
                    
                    <a href="https://www.linkedin.com/in/rizki-nurwahid-5b5960370" target="_blank" rel="noreferrer"
                        className="text-[10px] lg:text-xs font-bold text-muted hover:text-black tracking-widest vertical-text lg:rotate-0 transition-colors uppercase">
                        LINKEDIN
                    </a>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;