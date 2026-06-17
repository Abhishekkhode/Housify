import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useInView, AnimatePresence } from 'framer-motion';

const CATALOGS_DATA = [
  {
    id: 1,
    title: 'Wood & Wood Substitutes',
    desc: 'Premium fumed timber veneers, white oak slabs, fumed European parquetry, and sustainable engineered wood panels.',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=85',
    components: [
      {
        name: 'Fumed European Parquet',
        spec: 'Quarter-sawn smoked European Oak blocks. Organic hard-wax oiled finish.',
        source: 'Bordeaux region, France',
        thickness: '15mm (4mm wear layer)',
      },
      {
        name: 'Rift-Cut White Oak Panels',
        spec: 'Vertical grain linear matched veneer sheets. Class A fire-rated wood substrate.',
        source: 'Spessart Forest, Germany',
        thickness: '19mm panels',
      },
      {
        name: 'Smoked Walnut Burl Accents',
        spec: 'Bespoke mirror-matched root cluster veneer panels. Hand-rubbed French polish wax.',
        source: 'Piedmont, Italy',
        thickness: '18mm custom cabinet facing',
      },
    ],
  },
  {
    id: 2,
    title: 'Marble & Natural Stones',
    desc: 'Calacatta gold marble, honed travertine blocks, and raw Italian quartz slabs hand-selected for high veining character.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=85',
    components: [
      {
        name: 'Calacatta Gold Premium',
        spec: 'High-veined statuary marble slab. Selected for bold honey/grey diagonal configurations.',
        source: 'Apuan Alps, Carrara, Italy',
        thickness: '20mm polished/honed',
      },
      {
        name: 'Honed Silver Travertine',
        spec: 'Cross-cut travertine tiles. Unfilled open-pitted texture for high tactile raw feel.',
        source: 'Tivoli, Italy',
        thickness: '30mm architectural slabs',
      },
      {
        name: 'Pietra Grey Limestone',
        spec: 'Dense dark charcoal limestone with fine quartz white calcite hairline veins.',
        source: 'Isfahan, Iran',
        thickness: '20mm brushed matte',
      },
    ],
  },
  {
    id: 3,
    title: 'Tiles & Flooring',
    desc: 'Double-herringbone timber flooring, raw terrazzo slabs, fumed oak planks, and custom hand-glazed ceramics.',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=85',
    components: [
      {
        name: 'Hand-Cast Terrazzo Slabs',
        spec: 'Warm cream cement base embedded with medium-to-coarse Carrara and Siena marble chips.',
        source: 'Veneto, Italy',
        thickness: '25mm custom ground',
      },
      {
        name: 'Double-Herringbone Parisian Planks',
        spec: 'Fumed rustic oak planks arranged in a classic double-herringbone layout with bevel edges.',
        source: 'Vosges, France',
        thickness: '15mm engineered',
      },
      {
        name: 'Zellige Glazed Ceramic',
        spec: 'Hand-chiseled Moroccan clay tiles. Features light surface variations and glazed shine depth.',
        source: 'Fez, Morocco',
        thickness: '10-12mm tiles',
      },
    ],
  },
  {
    id: 4,
    title: 'Lighting Systems',
    desc: 'Hand-blown glass pendant luminaries, adjustable bronze bedside sconces, and custom architectural LED track systems.',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=85',
    components: [
      {
        name: 'Hand-Blown Alabaster Pendant',
        spec: 'Custom translucent alabaster and smoked glass orb with internally housed dimmable warm LED.',
        source: 'Murano, Italy',
        thickness: '320mm diameter globe',
      },
      {
        name: 'Dark Patinated Bronze Sconce',
        spec: 'Adjustable dual-axis reading sconce. Hand-waxed bronze surface with micro-knurled swivel joint.',
        source: 'London, UK',
        thickness: '120mm backplate, 280mm extension',
      },
      {
        name: 'Magnetic Recessed LED Track',
        spec: '48V magnetic track system. Flush ceiling integrations with snap-on linear spotlights and flood modules.',
        source: 'Stuttgart, Germany',
        thickness: '25mm slot width',
      },
    ],
  },
  {
    id: 5,
    title: 'Switches & Automation',
    desc: 'Tactile unlacquered brass push buttons, luxury dimmers, and integrated smart control touch modules.',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=85',
    components: [
      {
        name: 'Unlacquered Brass Toggle Switch',
        spec: 'Solid cast brass coverplate with heavy toggle switches. Designed to form a natural golden-brown patina.',
        source: 'Birmingham, UK',
        thickness: '4mm solid faceplate',
      },
      {
        name: 'Micro-Knurled Rotary Dimmer',
        spec: 'Precision rotary knob dial dimmer. Provides soft start lighting adjustments with tactile step clicks.',
        source: 'Munich, Germany',
        thickness: 'Fits standard UK/EU wall boxes',
      },
      {
        name: 'Smart OLED Glass Control Module',
        spec: 'Electrochromic glass panel touch pad. Controls lighting presets, HVAC climate, and shade scenes.',
        source: 'Tokyo, Japan',
        thickness: '8.5mm low-profile glass mount',
      },
    ],
  },
  {
    id: 6,
    title: 'Expanding Your Schema',
    desc: 'Bespoke architectural details, smart electrochromic glass partitions, custom moldings, and acoustic wall panels.',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=85',
    components: [
      {
        name: 'Liquid Crystal Smart Privacy Glass',
        spec: 'Electrochromic switchable glass panels. Instantly shifts from 99% transparent to frosted opaque via current.',
        source: 'Seoul, South Korea',
        thickness: '12.5mm laminated glass',
      },
      {
        name: 'Acoustic Timber Slat Panels',
        spec: 'Veneered white oak slats mounted onto sound-absorbing black PET felt backing. NRC rating: 0.85.',
        source: 'Gothenburg, Sweden',
        thickness: '22mm panel depth',
      },
      {
        name: 'Minimalist Indirect Plaster Moldings',
        spec: 'Pre-cast glass-reinforced gypsum cove moldings. Integrates indirect hidden LED strips.',
        source: 'Paris, France',
        thickness: '120mm x 80mm profile',
      },
    ],
  },
];

interface CatalogCardProps {
  title: string;
  desc: string;
  image: string;
  index: number;
  onClick: () => void;
}

function CatalogCard({ title, desc, image, index, onClick }: CatalogCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inViewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(inViewRef, { once: true, margin: '-10%' });

  // Mouse tilt tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse positions to 3D rotation angles (-15 to 15 degrees)
  const rotateX = useTransform(y, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Normalized position from -0.5 to 0.5
    const width = rect.width;
    const height = rect.height;
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      ref={inViewRef}
      className="perspective-[1000px] w-full h-[380px] cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ 
          type: 'spring', 
          stiffness: 150, 
          damping: 20, 
          delay: index * 0.1 
        }}
        className="w-full h-full rounded-2xl relative overflow-hidden shadow-md border border-[var(--border-color)] bg-[var(--card-bg)] transition-colors duration-400"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
        
        {/* Dark Gradient Overlay for Typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent z-10" />

        {/* Content popping out in 3D Space */}
        <div 
          className="absolute inset-0 p-8 z-20 flex flex-col justify-end text-white"
          style={{ transform: 'translateZ(50px)' }}
        >
          <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-[var(--accent-color)] mb-2 block font-semibold">
            Category Spec
          </span>
          <h3 className="font-display text-2xl font-light mb-2 text-white">
            {title}
          </h3>
          <p className="text-[11px] text-white/70 font-body font-light leading-relaxed max-w-[240px]">
            {desc}
          </p>
        </div>

        {/* Hover Border Overlay */}
        <motion.div 
          className="absolute inset-0 border border-transparent rounded-2xl z-30 pointer-events-none transition-colors duration-500"
          whileHover={{ borderColor: 'rgba(var(--accent-rgb), 0.5)' }}
        />
      </motion.div>
    </div>
  );
}

export function Catalogs() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });
  
  const [selectedCatalog, setSelectedCatalog] = useState<typeof CATALOGS_DATA[0] | null>(null);
  const [inquiryStatus, setInquiryStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Lock scroll when modal is open
  useEffect(() => {
    if (selectedCatalog) {
      document.body.style.overflow = 'hidden';
      if (window.lenis) window.lenis.stop();
    } else {
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    }
    return () => {
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    };
  }, [selectedCatalog]);

  const handleInquire = () => {
    setInquiryStatus('submitting');
    setTimeout(() => {
      setInquiryStatus('success');
      setTimeout(() => {
        setInquiryStatus('idle');
      }, 2500);
    }, 1000);
  };

  return (
    <section className="relative z-20 bg-[#fcfbfa] pt-32 pb-24 md:pb-36 px-6 md:px-12 lg:px-24">
      {/* Header section */}
      <div ref={headerRef} className="max-w-[1400px] mx-auto mb-16 md:mb-24 flex flex-col items-start">
        <motion.span 
          className="font-mono text-[10px] tracking-[0.3em] text-[#b87c42] uppercase block mb-4"
          initial={{ opacity: 0, y: 15 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Bespoke Components
        </motion.span>
        <h1 className="font-display text-4xl md:text-6xl font-light text-black leading-tight tracking-tight mb-6 max-w-4xl flex items-center flex-wrap">
          {"Design Catalogs &".split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-3">
              <motion.span
                initial={{ y: "100%" }}
                animate={headerInView ? { y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
          <span className="w-full h-0 block" />
          {"Material Systems".split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-3">
              <motion.span
                initial={{ y: "100%" }}
                animate={headerInView ? { y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.08 }}
                className="inline-block italic text-[#b87c42]"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="text-sm md:text-base text-[var(--text-muted)] max-w-xl font-body font-light leading-relaxed transition-colors duration-400"
          initial={{ opacity: 0, y: 15 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          An immersive archive of curated timber specimens, stone cuts, and home automation switches. We source raw finishes globally to compile an architectural framework of timeless luxury. Click on any category to view individual design specifications.
        </motion.p>
      </div>

      {/* Grid containing the 3D Cards */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CATALOGS_DATA.map((cat, idx) => (
          <CatalogCard 
            key={cat.id} 
            title={cat.title} 
            desc={cat.desc} 
            image={cat.image} 
            index={idx}
            onClick={() => {
              setSelectedCatalog(cat);
              setInquiryStatus('idle');
            }}
          />
        ))}
      </div>

      {/* Dynamic Catalog Component Detail Modal */}
      <AnimatePresence>
        {selectedCatalog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/75 backdrop-blur-md"
            onClick={() => setSelectedCatalog(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="relative w-full max-w-4xl bg-[var(--bg-color)] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[640px] border border-[var(--border-color)] transition-colors duration-400"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Column: Image */}
              <div 
                className="relative w-full md:w-[40%] h-48 md:h-auto bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: `url(${selectedCatalog.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white md:hidden">
                  <h3 className="font-display text-2xl font-light">{selectedCatalog.title}</h3>
                </div>
              </div>

              {/* Right Column: Spec Sheets */}
              <div className="w-full md:w-[60%] p-6 md:p-10 overflow-y-auto flex flex-col justify-between">
                <div>
                  {/* Close button top right */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="font-mono text-[9px] tracking-[0.3em] text-[var(--accent-color)] uppercase font-bold block mb-1">
                        Sourced Material Library
                      </span>
                      <h2 className="font-display text-2xl md:text-3xl font-light text-[var(--text-color)] md:block hidden">
                        {selectedCatalog.title}
                      </h2>
                    </div>
                    <button
                      onClick={() => setSelectedCatalog(null)}
                      className="text-[var(--text-muted)]/60 hover:text-[var(--text-color)] transition-colors p-2 -mr-2 cursor-pointer text-xl font-light"
                      aria-label="Close modal"
                    >
                      ✕
                    </button>
                  </div>

                  <p className="text-xs text-[var(--text-muted)] font-body leading-relaxed mb-6 font-light">
                    {selectedCatalog.desc}
                  </p>

                  <h4 className="font-mono text-[9px] tracking-[0.2em] text-[var(--text-muted)]/45 uppercase font-bold mb-4 pb-2 border-b border-[var(--border-color)]">
                    Catalog Components & Specs
                  </h4>

                  <div className="space-y-4">
                    {selectedCatalog.components.map((comp, i) => (
                      <div 
                        key={i} 
                        className="p-4 bg-[var(--text-color)]/[0.015] border border-[var(--border-color)] rounded-xl hover:border-[var(--accent-color)]/30 transition-colors"
                      >
                        <div className="flex justify-between items-start gap-4 mb-2">
                          <h5 className="font-display text-base font-medium text-[var(--text-color)]">
                            {comp.name}
                          </h5>
                          <span className="font-mono text-[9px] tracking-wider bg-[var(--surface-color)] border border-[var(--border-color)] px-2.5 py-0.5 rounded text-[var(--accent-color)] flex-shrink-0 font-medium">
                            {comp.thickness}
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--text-muted)] font-body leading-relaxed mb-2 font-light">
                          {comp.spec}
                        </p>
                        <div className="text-[9px] font-mono text-[var(--text-muted)]/60">
                          Origin: <span className="text-[var(--text-muted)]/80">{comp.source}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-8 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={handleInquire}
                    disabled={inquiryStatus !== 'idle'}
                    className="w-full sm:w-auto px-6 py-3 bg-[var(--text-color)] hover:bg-[var(--text-color)]/90 disabled:bg-[var(--text-muted)]/40 text-[var(--bg-color)] font-mono text-[10px] tracking-[0.2em] uppercase rounded-lg transition-all duration-300 cursor-pointer font-semibold"
                  >
                    {inquiryStatus === 'idle' && 'Request Spec Sheet'}
                    {inquiryStatus === 'submitting' && 'Connecting...'}
                    {inquiryStatus === 'success' && '✓ Specs Requested'}
                  </button>
                  <button
                    onClick={() => setSelectedCatalog(null)}
                    className="w-full sm:w-auto px-6 py-3 border border-[var(--border-color)] hover:border-[var(--text-color)] text-[var(--text-color)] font-mono text-[10px] tracking-[0.2em] uppercase rounded-lg transition-all duration-300 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
