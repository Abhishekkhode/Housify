import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    phase: 'Discovery',
    desc: 'Establishing alignments. We consult on space goals, texture guidelines, architectural constraints, and lifestyle aspirations.',
  },
  {
    num: '02',
    phase: 'Concept',
    desc: 'Drafting initial layout ideas, custom color schemes, mood boards, and lighting ideas to map the visual philosophy.',
  },
  {
    num: '03',
    phase: 'Design',
    desc: 'Developing precise CAD elevations, material listings, hardware sourcing, and tailored furniture selections.',
  },
  {
    num: '04',
    phase: 'Delivery',
    desc: 'Overseeing local craftsmen, delivery dates, styling, and final handover to guarantee absolute spatial perfection.',
  },
];

export function Process() {
  return (
    <section id="process" className="relative z-20 bg-[var(--bg-color)] border-t border-[var(--border-color)] py-24 md:py-32 transition-colors duration-400">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-20">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--accent-color)] uppercase block mb-3">Our Process</span>
        <h2 className="font-display text-4xl md:text-5xl font-light text-[var(--text-color)] flex items-center flex-wrap">
          {"The Design Journey".split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-3">
              <motion.span
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8"
        >
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="flex flex-col relative group overflow-hidden pb-8 pt-4"
            >
              {/* Massive backdropped decorative number
              <div className="absolute bottom-0 right-0 text-[6rem] md:text-[7rem] font-display italic font-light text-[var(--text-color)]/[0.02] select-none pointer-events-none z-0 leading-none translate-y-4 translate-x-4 transition-transform duration-500 group-hover:scale-105">
                {step.num}
              </div> */}

              <div className="relative z-10 flex flex-col h-full">
                <span className="font-mono text-xs tracking-widest text-[var(--accent-color)] font-semibold block mb-4">
                  {step.num}
                </span>

                {/* Growing line decoration */}
                <div className="relative w-full h-[1px] bg-[var(--border-color)] mb-6">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: idx * 0.15 }}
                    className="absolute top-0 left-0 h-[1.5px] bg-[var(--accent-color)] w-16 origin-left"
                  />
                </div>

                <h3 className="font-display text-2xl font-light text-[var(--text-color)] mb-4">
                  {step.phase}
                </h3>
                <p className="text-xs md:text-sm text-[var(--text-muted)] leading-relaxed font-light font-body">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
