import { useEffect, useRef } from 'react';

interface Annotation {
  x: number; // percentage
  y: number; // percentage
  label: string;
  subtitle: string;
  detail: string;
}

interface Room {
  id: string;
  name: string;
  photoId: string;
  accent: string;
  accentRgb: string;
  headline: string[];
  subtext: string;
  annotations?: Annotation[];
}

const rooms: Room[] = [
  {
    id: 'exterior',
    name: 'Exterior',
    photoId: 'photo-1613977257363-707ba9348227',
    accent: '#c9a870',
    accentRgb: '201, 168, 112',
    headline: ['HOUSIFY', 'VILLA'],
    subtext: 'A monolithic residential project set in the coastal cliffs. A careful integration of raw concrete, fumed oak, and sandblasted travertine that dialogues with the horizon.',
  },
  {
    id: 'foyer',
    name: 'The Foyer',
    photoId: 'photo-1600607687939-ce8a6c25118c',
    accent: '#b87c42',
    accentRgb: '184, 124, 66',
    headline: ['THE', 'FOYER'],
    subtext: 'The entrance gallery establishes a material prelude. Soft brushed clay plaster meets dark tobacco fumed oak and Honed travertine floorboards.',
    annotations: [
      { 
        x: 32, 
        y: 45, 
        label: 'CONSOLE ASSEMBLY', 
        subtitle: 'Rift-Cut White Oak',
        detail: 'A bespoke floating console table featuring finger-jointed white oak and custom oil coatings that protect the wood grain while highlighting its natural texture.' 
      },
      { 
        x: 68, 
        y: 30, 
        label: 'LIGHTING PIECE', 
        subtitle: 'Hand-Blown Amber Glass',
        detail: 'Organic amber glass pendant custom-designed to cast warm, texturized light patterns across the entrance plaster walls.' 
      },
      { 
        x: 48, 
        y: 78, 
        label: 'TIMBER SPECIFICATION', 
        subtitle: 'Fumed European Oak',
        detail: 'Tobacco-stained fumed oak planks arranged in a double herringbone configuration, providing a warm, tactile foundation.' 
      },
    ],
  },
  {
    id: 'living-room',
    name: 'Living Room',
    photoId: 'photo-1600210492493-0946911123ea',
    accent: '#4a7fa5',
    accentRgb: '74, 127, 165',
    headline: ['THE', 'GRAND', 'SALON'],
    subtext: 'A double-height volume curated for quiet rest. Minimal steel glazing frames the coastal landscape, washing the textured linen furnishings in natural light.',
    annotations: [
      { 
        x: 55, 
        y: 58, 
        label: 'SEATING SUITE', 
        subtitle: 'Belgian Linen Sectional',
        detail: 'Custom deep-slung sectional upholstered in structured Belgian boucle linen, fitted with sustainable down-feather cushions for relaxed lounging.' 
      },
      { 
        x: 78, 
        y: 50, 
        label: 'MID-CENTURY PROFILE', 
        subtitle: 'American Walnut Armchair',
        detail: 'Restored Danish-profile lounge chair made from solid American walnut and hand-woven paper cord detailing.' 
      },
      { 
        x: 28, 
        y: 38, 
        label: 'HEARTH BLOCK', 
        subtitle: 'Monolithic Travertine Fireplace',
        detail: 'Sculpted from a single block of raw Italian travertine stone, with raw chiseled edges and a recessed stainless steel gas insert.' 
      },
    ],
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    photoId: 'photo-1556909114-f6e7ad7d3136',
    accent: '#6a9e7e',
    accentRgb: '106, 158, 126',
    headline: ['THE', 'KITCHEN'],
    subtext: 'A highly engineered culinary studio. Rich timber paneling conceals premium appliances, while a massive marble slab anchors the spatial composition.',
    annotations: [
      { 
        x: 45, 
        y: 52, 
        label: 'CENTRAL ISLAND', 
        subtitle: 'Calacatta Gold Marble',
        detail: 'Monolithic 4-meter island featuring mitered waterfall edges, under-counter LED detailing, and a flush-integrated induction cooktop.' 
      },
      { 
        x: 62, 
        y: 34, 
        label: 'TAPWARE ASSEMBLY', 
        subtitle: 'Unlacquered Brushed Brass',
        detail: 'Minimalist deck-mounted gooseneck faucet. The raw unlacquered brass finish will oxidize and form an organic patina over time.' 
      },
      { 
        x: 82, 
        y: 62, 
        label: 'STORAGE SUITE', 
        subtitle: 'Wire-Brushed Oak Cabinetry',
        detail: 'Floor-to-ceiling storage units utilizing touch-latches and hidden pivot hinges to maintain a flush wall profile.' 
      },
    ],
  },
  {
    id: 'bedroom',
    name: 'The Suite',
    photoId: 'photo-1631049307264-da0ec9d70304',
    accent: '#8e6a9e',
    accentRgb: '142, 106, 158',
    headline: ['THE', 'SUITE'],
    subtext: 'An intimate sanctuary. Upholstered wall panels, soft organic linens, and patinated bronze details establish a calm atmosphere for evening restoration.',
    annotations: [
      { 
        x: 50, 
        y: 48, 
        label: 'BEDSTEAD PANEL', 
        subtitle: 'Plum Mohair Velvet',
        detail: 'Floating mohair velvet wall-to-wall headboard incorporating integrated solid brass light switches and recessed nightstand shelves.' 
      },
      { 
        x: 28, 
        y: 72, 
        label: 'TACTILE BASE', 
        subtitle: 'Hand-Knotted New Zealand Wool',
        detail: 'A thick, plush high-low pile rug woven from undyed wool fibers, adding soft acoustic insulation to the room.' 
      },
      { 
        x: 74, 
        y: 42, 
        label: 'TASK LUMINARY', 
        subtitle: 'Cast Bronze Bedside Sconce',
        detail: 'Hand-patinated bronze wall lights featuring adjustable hoods for glare-free bedtime reading.' 
      },
    ],
  },
  {
    id: 'cta',
    name: 'Housify',
    photoId: 'photo-1600585154340-be6161a56a0c',
    accent: '#8ab8d4',
    accentRgb: '138, 184, 212',
    headline: ['HOUSIFY', 'STUDIO'],
    subtext: 'We craft residential architecture and bespoke interiors that transcend trends, establishing spaces of timeless design integrity.',
  },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const roomsRef = useRef<(HTMLDivElement | null)[]>([]);
  const textOverlaysRef = useRef<(HTMLDivElement | null)[]>([]);
  const hotspotsRef = useRef<(HTMLDivElement | null)[]>([]);

  const targetProgress = useRef(0);
  const displayProgress = useRef(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolledAmount = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolledAmount / totalScrollable));
      targetProgress.current = progress;

      startAnimation();
    };

    const startAnimation = () => {
      if (isAnimating.current) return;
      isAnimating.current = true;
      requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    let animationFrameId: number;

    function tick() {
      // Lerp progress for buttery motion
      const diff = targetProgress.current - displayProgress.current;
      displayProgress.current += diff * 0.08;

      if (Math.abs(diff) < 0.0001) {
        displayProgress.current = targetProgress.current;
        isAnimating.current = false;
      }

      const progress = displayProgress.current;
      const roomCount = rooms.length;

      // Update room layers styles directly on DOM to prevent React re-renders
      for (let i = 0; i < roomCount; i++) {
        const roomCenter = i / (roomCount - 1);
        const delta = progress - roomCenter;

        // Calculate opacity based on proximity to center
        const opacity = Math.max(0, 1 - Math.abs(delta) * roomCount * 1.4);

        // Parallax and camera walkthrough zoom math:
        const scale = 1.0 + delta * 0.5;
        const translateY = delta * 40; // subtle vertical shift

        const photoEl = roomsRef.current[i];
        if (photoEl) {
          if (opacity > 0.001) {
            photoEl.style.display = 'block';
            photoEl.style.opacity = opacity.toFixed(4);
            photoEl.style.transform = `scale(${scale.toFixed(4)}) translateY(${translateY.toFixed(2)}px)`;
            photoEl.style.pointerEvents = opacity > 0.01 ? 'auto' : 'none';
          } else {
            photoEl.style.display = 'none';
            photoEl.style.opacity = '0';
          }
        }

        // Typography overlay opacity and vertical transition
        const textEl = textOverlaysRef.current[i];
        if (textEl) {
          if (opacity > 0.001) {
            textEl.style.display = 'flex';
            textEl.style.opacity = opacity.toFixed(4);
            const textY = (1 - opacity) * 20;
            textEl.style.transform = `translateY(${textY.toFixed(2)}px)`;
          } else {
            textEl.style.display = 'none';
            textEl.style.opacity = '0';
          }
        }

        // Hotspots (annotations container) opacity
        const hotspotEl = hotspotsRef.current[i];
        if (hotspotEl) {
          if (opacity > 0.3) {
            const hotOpacity = (opacity - 0.3) / 0.7; // fade in nicely
            hotspotEl.style.display = 'block';
            hotspotEl.style.opacity = hotOpacity.toFixed(4);
            hotspotEl.style.pointerEvents = 'auto';
          } else {
            hotspotEl.style.display = 'none';
            hotspotEl.style.opacity = '0';
            hotspotEl.style.pointerEvents = 'none';
          }
        }
      }

      // Schedule next tick only if animation is still running
      if (isAnimating.current) {
        animationFrameId = requestAnimationFrame(tick);
      }
    }

    startAnimation();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[600vh] z-10">
      {/* Sticky 100vh Inner Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[var(--bg-color)] transition-colors duration-400">
        {/* Room Photo Layers */}
        {rooms.map((room, index) => (
          <div
            key={room.id}
            ref={(el) => {
              roomsRef.current[index] = el;
            }}
            className="absolute inset-0 w-full h-full will-change-transform"
            style={{
              opacity: index === 0 ? 1 : 0,
              zIndex: index,
              display: index === 0 ? 'block' : 'none',
            }}
          >
            {/* Actual Image Background */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(https://images.unsplash.com/${room.photoId}?auto=format&fit=crop&w=1920&q=85)`,
              }}
            />

            {/* Light Gradient Overlay */}
            {index === 0 || index === rooms.length - 1 ? (
              <div 
                className="absolute inset-0 pointer-events-none z-10 transition-colors duration-400" 
                style={{ backgroundColor: 'var(--overlay-color)' }}
              />
            ) : (
              <div
                className="absolute inset-0 z-10 pointer-events-none transition-all duration-400"
                style={{
                  background: 'var(--overlay-gradient)',
                }}
              />
            )}
          </div>
        ))}

        {/* Hotspots Overlay Layer */}
        {rooms.map((room, index) => {
          if (!room.annotations) return null;

          return (
            <div
              key={room.id + '-hotspots'}
              ref={(el) => {
                hotspotsRef.current[index] = el;
              }}
              className="absolute inset-0 z-30"
              style={{ opacity: 0, pointerEvents: 'none', display: 'none' }}
            >
              {room.annotations.map((ann, annIdx) => (
                <div
                  key={annIdx}
                  className="absolute group pointer-events-auto"
                  style={{
                    left: `${ann.x}%`,
                    top: `${ann.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {/* Pulsing Hotspot Dot */}
                  <div className="relative flex items-center justify-center w-8 h-8 cursor-pointer z-10">
                    <div
                      className="absolute w-4.5 h-4.5 rounded-full animate-pulseGlow"
                      style={{ backgroundColor: room.accent }}
                    />
                    <div
                      className="relative w-2.5 h-2.5 rounded-full border border-white shadow-sm"
                      style={{ backgroundColor: room.accent }}
                    />
                  </div>

                  {/* Connection Line + Tooltip on Hover */}
                  <div className="absolute left-7 top-1/2 -translate-y-1/2 flex items-center opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-40">
                    {/* Decorative Line */}
                    <div
                      className="h-[1px] w-6 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 delay-75"
                      style={{ backgroundColor: room.accent }}
                    />

                    {/* Tooltip Glass Card */}
                    <div
                      className="p-5 rounded-xl border border-[var(--border-color)] w-72 shadow-2xl transition-all duration-300"
                      style={{
                        backgroundColor: 'var(--card-bg)',
                        opacity: 0.95,
                        backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                      }}
                    >
                      <div
                        className="text-[9px] font-mono tracking-[0.25em] uppercase mb-2 font-bold"
                        style={{ color: room.accent }}
                      >
                        {ann.label}
                      </div>
                      <div className="text-xs text-[var(--text-color)] font-semibold mb-1 font-sans">
                        {ann.subtitle}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] leading-relaxed font-sans font-light">
                        {ann.detail}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}

        {/* Typography Overlays */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center pointer-events-none">
          {rooms.map((room, index) => {
            const isCentered = index === 0 || index === rooms.length - 1;

            return (
              <div
                key={room.id + '-overlay'}
                ref={(el) => {
                  textOverlaysRef.current[index] = el;
                }}
                className={`absolute left-0 right-0 px-6 md:px-12 lg:px-24 flex flex-col transition-all duration-100 ${
                  isCentered ? 'items-center text-center' : 'items-start text-left'
                }`}
                style={{
                  opacity: index === 0 ? 1 : 0,
                  display: index === 0 ? 'flex' : 'none',
                }}
              >
                {isCentered ? (
                  <div className="max-w-4xl flex flex-col items-center">
                    <p className="text-[10px] font-mono tracking-[0.35em] uppercase text-[var(--text-color)]/50 mb-4 transition-colors duration-400">
                      {index === 0 ? 'Architectural Walkthrough' : 'Bespoke Architecture'}
                    </p>
                    <h1 className="font-display font-light text-[clamp(52px,9.5vw,135px)] leading-[0.95] tracking-tighter text-[var(--text-color)] mb-8 transition-colors duration-400">
                      {room.headline.map((line, idx) => (
                        <span key={idx} className="block">
                          {line}
                        </span>
                      ))}
                    </h1>
                    <p className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)] max-w-xl mb-8 font-body leading-relaxed transition-colors duration-400">
                      {room.subtext}
                    </p>

                    {index === 0 && (
                      <div className="mt-8 flex flex-col items-center gap-2.5">
                        <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-[var(--text-muted)]/45 transition-colors duration-400">
                          Scroll to begin walkthrough
                        </span>
                        <div className="w-[18px] h-[30px] rounded-full border border-[var(--border-color)] flex justify-center p-[2px] overflow-hidden transition-colors duration-400">
                          <div className="w-[3px] h-[6px] bg-[var(--accent-color)] rounded-full animate-scrollBar" />
                        </div>
                      </div>
                    )}

                    {index === rooms.length - 1 && (
                      <button
                        onClick={() => {
                          document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-9 py-4.5 rounded-full font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--bg-color)] transition-all duration-300 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 pointer-events-auto shadow-lg"
                        style={{
                          backgroundColor: room.accent,
                        }}
                      >
                        View Studio Services
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="max-w-2xl">
                    <div className="font-mono text-[10px] tracking-[0.3em] text-[var(--text-color)]/40 mb-3 uppercase transition-colors duration-400">
                      ROOM — 0{index}
                    </div>
                    <h2 className="font-display font-light text-[clamp(38px,5.8vw,80px)] leading-[0.98] tracking-tighter text-[var(--text-color)] mb-6 transition-colors duration-400">
                      {room.headline.map((line, idx) => (
                        <span key={idx} className="block">
                          {line}
                        </span>
                      ))}
                    </h2>
                    <p className="text-sm md:text-base text-[var(--text-muted)] max-w-md font-body leading-relaxed font-light transition-colors duration-400">
                      {room.subtext}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
