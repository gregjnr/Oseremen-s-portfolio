
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ChatAssistant from './components/ChatAssistant';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen relative flex flex-col font-inter">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>

      <footer className="py-20 px-4 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-black font-outfit text-teal-700 dark:text-teal-400 mb-2 uppercase tracking-tighter">Oseremen.</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">
              Designing digital landscapes with code and creativity. Let's make the web better, together.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-10">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Navigation</span>
              <a href="#home" className="text-sm font-medium hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Home</a>
              <a href="#about" className="text-sm font-medium hover:text-teal-600 dark:hover:text-teal-400 transition-colors">About</a>
              <a href="#projects" className="text-sm font-medium hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Projects</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Socials</span>
              <a href="#" className="text-sm font-medium hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Twitter</a>
              <a href="#" className="text-sm font-medium hover:text-teal-600 dark:hover:text-teal-400 transition-colors">GitHub</a>
              <a href="#" className="text-sm font-medium hover:text-teal-600 dark:hover:text-teal-400 transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          <p>&copy; {new Date().getFullYear()} Ojiemuada Praise Oseremen</p>
          <p>Handcrafted with Passion & React</p>
        </div>
      </footer>

      <ChatAssistant />
    </div>
  );
};

export default App;
