import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const testimonials = [
  {
    quote: "Housify completely transformed our Mayfair townhouse. Their appreciation for the natural traits of materials and light created a serene residence that perfectly fits our rhythm of living.",
    author: "Eleanor & Charles Vance",
    role: "Private Residence, London"
  },
  {
    quote: "The design process was collaborative and thorough. They managed to conceal high-performance details behind beautifully minimalist timber cabinetry. Truly remarkable execution.",
    author: "Marcus Aurelius",
    role: "Penthouse Owner, Milan"
  },
  {
    quote: "Housify's focus on tactile, raw beauty creates spaces that are incredibly calm and sophisticated. Their attention to bespoke details is unmatched.",
    author: "Sophia Laurent",
    role: "Boutique Gallery, Geneva"
  }
];

export function Testimonial() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <motion.section 
      ref={ref} 
      className="relative z-20 bg-[var(--surface-color)] py-24 md:py-32 px-6 md:px-12 border-t border-[var(--border-color)] transition-colors duration-400"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--accent-color)] mb-12">Client Testimonials</span>
        
        <div className="min-h-[220px] flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="font-display italic text-2xl md:text-3xl font-light text-[var(--text-color)] leading-relaxed max-w-3xl"
            >
              "{testimonials[current].quote}"
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-xs font-mono tracking-[0.1em] uppercase text-[var(--text-color)] font-bold">
            {testimonials[current].author}
          </span>
          <span className="text-[10px] font-mono tracking-[0.15em] uppercase text-[var(--text-muted)]/75 mt-1">
            {testimonials[current].role}
          </span>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-6 mt-10">
          <button 
            onClick={prev} 
            className="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center text-sm text-[var(--text-color)] hover:bg-[var(--text-color)] hover:text-[var(--bg-color)] hover:border-transparent transition-all duration-300 cursor-pointer"
          >
            ←
          </button>
          <div className="text-[10px] font-mono text-[var(--text-muted)]">
            {current + 1} / {testimonials.length}
          </div>
          <button 
            onClick={next} 
            className="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center text-sm text-[var(--text-color)] hover:bg-[var(--text-color)] hover:text-[var(--bg-color)] hover:border-transparent transition-all duration-300 cursor-pointer"
          >
            →
          </button>
        </div>
      </div>
    </motion.section>
  );
}
