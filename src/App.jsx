import React from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-bg min-h-screen text-txt font-sans flex flex-col md:flex-row">
      {/* Sidebar Kiri (Fixed) */}
      <Sidebar />
      
      {/* Konten Kanan (Scrollable) */}
      <main className="flex-1 md:ml-20 lg:ml-64 w-full overflow-x-hidden selection:bg-black selection:text-white">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
        
        {/* Footer Kecil */}
        <footer className="py-8 text-center text-muted text-xs border-t border-border mt-20">
          © 2026 RIZKI NURWAHID. ALL RIGHTS RESERVED.
        </footer>
      </main>
    </div>
  );
}

export default App;