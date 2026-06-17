import { motion } from 'framer-motion';

export function Marquee() {
  return (
    <section className="relative z-20 overflow-hidden bg-[var(--surface-color)] border-y border-[var(--border-color)] py-8 md:py-12 flex whitespace-nowrap transition-colors duration-400">
      <motion.div 
        className="flex gap-16 pr-16"
        animate={{ x: [0, -1000] }}
        transition={{
          ease: "linear",
          duration: 25,
          repeat: Infinity,
        }}
      >
        {[...Array(8)].map((_, idx) => (
          <div key={idx} className="flex items-center gap-16 text-2xl md:text-3xl font-display font-light uppercase tracking-[0.2em] text-[var(--text-color)]">
            <span>Housify</span>
            <span className="text-[var(--accent-color)] text-lg">✦</span>
            <span className="italic font-light">Bespoke Interiors</span>
            <span className="text-[var(--accent-color)] text-lg">✦</span>
            <span>Timeless Design</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
