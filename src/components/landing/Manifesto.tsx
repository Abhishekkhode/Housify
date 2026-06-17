import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <section ref={ref} className="relative z-20 bg-[var(--bg-color)] py-24 md:py-40 px-6 md:px-12 lg:px-24 transition-colors duration-400">
      <div className="max-w-4xl mx-auto">
        <motion.p 
          className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--accent-color)] mb-6 block"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Our Philosophy
        </motion.p>
        <motion.h2 
          className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-[var(--text-color)] leading-[1.1] tracking-tight mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
        >
          We believe that architecture should be felt, not just seen. A home is a living canvas where light, materials, and form dialogue with daily rituals.
        </motion.h2>
        <motion.div 
          className="h-[1px] bg-[var(--border-color)] w-24 mb-8"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ transformOrigin: 'left' }}
        />
        <motion.p 
          className="text-sm md:text-base text-[var(--text-muted)] leading-relaxed font-light font-body max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Housify crafts luxury spaces by celebrating the natural character of materials—honed travertine, fumed oak, unlacquered brass. We strip away the unnecessary, giving breathing room to clean silhouettes and raw architectural beauty.
        </motion.p>
      </div>
    </section>
  );
}
