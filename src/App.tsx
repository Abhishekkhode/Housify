import { useSmoothScroll } from './hooks/use-smooth-scroll';
import { Cursor } from './components/landing/Cursor';
import { Nav } from './components/landing/Nav';
import { Landing } from './components/landing/Landing';
import { Catalogs } from './components/landing/Catalogs';
import { Footer } from './components/landing/Footer';
import { Switch, Route, useLocation } from 'wouter';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function App() {
  useSmoothScroll();
  const [location, setLocation] = useLocation();
  const [theme, setTheme] = useState<'light' | 'dark' | 'earth'>(() => {
    return (localStorage.getItem('housify-theme') as 'light' | 'dark' | 'earth') || 'light';
  });

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('housify-theme', theme);
  }, [theme]);

  // Reset to homepage on reload / fresh load
  useEffect(() => {
    if (window.location.pathname !== '/' || window.location.hash !== '') {
      window.location.hash = '';
      setLocation('/');
    }
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <Cursor />
      <Nav />
      <AnimatePresence mode="wait">
        <motion.div
          key={location}
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -30 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="min-h-screen flex flex-col justify-between"
        >
          <main className="flex-grow">
            <Switch location={location}>
              <Route path="/" component={Landing} />
              <Route path="/catalogs" component={Catalogs} />
            </Switch>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>

      {/* Floating Theme Selector Panel */}
      <div className="fixed bottom-6 left-6 z-50 bg-[var(--surface-color)] border border-[var(--border-color)] py-2 px-3.5 rounded-full shadow-lg backdrop-blur-md flex items-center gap-3 pointer-events-auto transition-all duration-300">
        <span className="text-[8px] font-mono tracking-widest text-[var(--text-muted)] uppercase mr-1 select-none">Theme</span>
        <button
          onClick={() => setTheme('light')}
          className={`w-3.5 h-3.5 rounded-full border transition-all duration-300 cursor-pointer ${
            theme === 'light' 
              ? 'scale-125 ring-2 ring-[var(--accent-color)] ring-offset-2 ring-offset-[var(--surface-color)]' 
              : 'opacity-60 hover:scale-110'
          }`}
          style={{ backgroundColor: '#fcfbfa', borderColor: 'rgba(0,0,0,0.1)' }}
          title="Light Theme"
          aria-label="Switch to Light Theme"
        />
        <button
          onClick={() => setTheme('dark')}
          className={`w-3.5 h-3.5 rounded-full border transition-all duration-300 cursor-pointer ${
            theme === 'dark' 
              ? 'scale-125 ring-2 ring-[var(--accent-color)] ring-offset-2 ring-offset-[var(--surface-color)]' 
              : 'opacity-60 hover:scale-110'
          }`}
          style={{ backgroundColor: '#121110', borderColor: 'rgba(255,255,255,0.15)' }}
          title="Dark Theme"
          aria-label="Switch to Dark Theme"
        />
        <button
          onClick={() => setTheme('earth')}
          className={`w-3.5 h-3.5 rounded-full border transition-all duration-300 cursor-pointer ${
            theme === 'earth' 
              ? 'scale-125 ring-2 ring-[var(--accent-color)] ring-offset-2 ring-offset-[var(--surface-color)]' 
              : 'opacity-60 hover:scale-110'
          }`}
          style={{ backgroundColor: '#6F625D', borderColor: 'rgba(255,255,255,0.15)' }}
          title="Earth Theme"
          aria-label="Switch to Earth Theme"
        />
      </div>
    </>
  );
}
