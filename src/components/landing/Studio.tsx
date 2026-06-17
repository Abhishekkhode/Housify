import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function Studio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <section ref={ref} id="studio" className="relative z-20 bg-[var(--bg-color)] py-24 md:py-36 px-6 md:px-12 lg:px-24 border-t border-[var(--border-color)] transition-colors duration-400">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column - Image with motion fade in */}
        <motion.div 
          className="relative h-[50vh] min-h-[350px] rounded-lg overflow-hidden shadow-md"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85" 
            alt="Housify Team Work" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--bg-color)]/10 mix-blend-overlay z-10" />
        </motion.div>

        {/* Right Column - Text Content with motion fade/slide */}
        <motion.div 
          className="flex flex-col items-start"
          initial={{ opacity: 0, x: 20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--accent-color)] uppercase block mb-4">The Studio</span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--text-color)] mb-6 leading-tight">
            Crafting Spaces with <br/>
            <span className="italic text-[var(--accent-color)]">Intent and Precision</span>
          </h2>
          <p className="text-sm md:text-base text-[var(--text-muted)] leading-relaxed font-light font-body mb-6">
            Founded in Mayfair, London, Housify is a design collective formed by architects, spatial designers, and material craftsmen. We specialize in luxury residential properties, hotels, and retail galleries worldwide.
          </p>
          <p className="text-xs md:text-sm text-[var(--text-muted)]/80 leading-relaxed font-light font-body mb-8">
            Our approach is deeply architectural. We examine the spatial volume, daylight cycles, acoustic properties, and historical context before selecting a single material. This guarantees that each space is unique, functioning as a serene refuge from the busy outer world.
          </p>

          <a 
            href="#contact"
            className="px-8 py-3.5 rounded-full font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--bg-color)] bg-[var(--text-color)] hover:bg-[var(--accent-color)] transition-colors duration-300 pointer-events-auto"
          >
            Work With Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
