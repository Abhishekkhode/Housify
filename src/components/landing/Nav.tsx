import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';

const rooms = [
  { name: 'Exterior', accent: '#c9a870' },
  { name: 'Foyer', accent: '#b87c42' },
  { name: 'Living Room', accent: '#4a7fa5' },
  { name: 'Kitchen', accent: '#6a9e7e' },
  { name: 'Bedroom', accent: '#8e6a9e' },
  { name: 'CTA', accent: '#8ab8d4' },
];

export function Nav() {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    // Only track room scrolls on homepage
    if (location !== '/') return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const scrolledAmount = window.scrollY;
      const totalScrollable = window.innerHeight * 5;
      const progress = Math.max(0, Math.min(1, scrolledAmount / totalScrollable));
      const closestRoom = Math.max(0, Math.min(rooms.length - 1, Math.round(progress * (rooms.length - 1))));
      setActiveRoomIndex(closestRoom);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once initially to capture state
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]);

  // Track scroll state separately for other pages to add background blur on scroll
  useEffect(() => {
    if (location === '/') return;
    
    const handleGenericScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleGenericScroll, { passive: true });
    handleGenericScroll();

    return () => window.removeEventListener('scroll', handleGenericScroll);
  }, [location]);

  // Handle hash scrolling when transitioning routes or on homepage
  useEffect(() => {
    if (location === '/') {
      const hash = window.location.hash;
      if (hash) {
        // Wait for components to mount and render
        const timer = setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, [location]);

  const scrollToRoom = (index: number) => {
    window.scrollTo({
      top: index * window.innerHeight,
      behavior: 'smooth',
    });
  };

  const handleLogoClick = () => {
    if (location !== '/') {
      window.location.hash = ''; // Clear hash so it starts at the top
      setLocation('/');
    } else {
      scrollToRoom(0);
    }
  };

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    if (location !== '/') {
      setLocation('/');
      // Set hash in window.location manually so wouter/browser updates and scroll effect triggers
      window.location.hash = hash;
    } else {
      // Clear hash or set it
      window.location.hash = hash;
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-6 md:px-12 flex justify-between items-center ${
          scrolled
            ? 'backdrop-blur-md border-b shadow-sm'
            : 'bg-transparent border-b border-transparent'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent',
          borderColor: scrolled ? 'var(--border-color)' : 'transparent',
        }}
      >
        <button
          onClick={handleLogoClick}
          className="font-display italic font-semibold text-2xl tracking-tight transition-colors duration-500 cursor-pointer"
          style={{ color: location === '/' ? rooms[activeRoomIndex].accent : 'var(--accent-color)' }}
        >
          Housify
        </button>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10">
          <a
            href={location === '/' ? '#services' : '/#services'}
            onClick={(e) => handleNavLinkClick(e, '#services')}
            className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--text-color)]/60 hover:text-[var(--text-color)] transition-colors"
          >
            Services
          </a>
          <a
            href={location === '/' ? '#portfolio' : '/#portfolio'}
            onClick={(e) => handleNavLinkClick(e, '#portfolio')}
            className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--text-color)]/60 hover:text-[var(--text-color)] transition-colors"
          >
            Portfolio
          </a>
          <a
            href="/catalogs"
            onClick={(e) => {
              e.preventDefault();
              setLocation('/catalogs');
            }}
            className={`text-[10px] font-mono tracking-[0.3em] uppercase transition-colors ${
              location === '/catalogs' ? 'text-[var(--accent-color)] font-semibold' : 'text-[var(--text-color)]/60 hover:text-[var(--text-color)]'
            }`}
          >
            Catalogs
          </a>
          <a
            href={location === '/' ? '#process' : '/#process'}
            onClick={(e) => handleNavLinkClick(e, '#process')}
            className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--text-color)]/60 hover:text-[var(--text-color)] transition-colors"
          >
            Process
          </a>
          <a
            href={location === '/' ? '#contact' : '/#contact'}
            onClick={(e) => handleNavLinkClick(e, '#contact')}
            className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--text-color)]/60 hover:text-[var(--text-color)] transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Horizontal Navigation Dots - Only on Home Page */}
        {location === '/' ? (
          <div className="flex items-center gap-2.5">
            {rooms.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToRoom(i)}
                className="h-[6px] rounded-full transition-all duration-500 cursor-pointer"
                style={{
                  width: activeRoomIndex === i ? '20px' : '6px',
                  backgroundColor: activeRoomIndex === i ? rooms[i].accent : 'var(--border-color)',
                }}
                title={`Go to ${rooms[i].name}`}
              />
            ))}
          </div>
        ) : (
          <div className="h-[6px]" />
        )}
      </nav>

      {/* Floating Vertical Pill Indicators (Screen Right Edge) - Only on Home Page */}
      {location === '/' && (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3.5 pointer-events-auto">
          {rooms.map((room, i) => (
            <button
              key={i}
              onClick={() => scrollToRoom(i)}
              className="group flex items-center justify-end gap-3.5 focus:outline-none cursor-pointer"
            >
              <span className="text-[9px] font-mono tracking-[0.25em] uppercase opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-[var(--text-muted)]/75 pr-1">
                {room.name}
              </span>
              <div
                className="w-1.5 rounded-full transition-all duration-500"
                style={{
                  height: activeRoomIndex === i ? '24px' : '10px',
                  backgroundColor: activeRoomIndex === i ? room.accent : 'var(--border-color)',
                }}
              />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
