import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const PROJECTS = [
  {
    id: 1,
    title: 'Maison Lumière',
    year: '2024',
    place: 'Paris, FR',
    tag: 'Residential',
    image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1200',
    wide: true,
  },
  {
    id: 2,
    title: 'The Strand Loft',
    year: '2023',
    place: 'London, UK',
    tag: 'Renovation',
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200',
    wide: false,
  },
  {
    id: 3,
    title: 'Villa Ombra',
    year: '2023',
    place: 'Amalfi, IT',
    tag: 'Architecture',
    image: 'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1200',
    wide: false,
  },
  {
    id: 4,
    title: 'Galerie Blanc',
    year: '2022',
    place: 'Geneva, CH',
    tag: 'Commercial',
    image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200',
    wide: true,
  },
];

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <motion.div
      ref={ref}
      className={`relative flex-shrink-0 ${project.wide ? 'w-[min(72vw,780px)]' : 'w-[min(50vw,540px)]'} h-[70vh] min-h-[450px]`}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
    >
      {/* Image with clip-path reveal */}
      <div className="absolute inset-0 overflow-hidden rounded-lg">
        <motion.div
          className="absolute inset-0"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={inView ? { clipPath: 'inset(0% 0 0 0)' } : {}}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 + 0.1 }}
        >
          <motion.img
            src={project.image}
            alt={project.title}
            className="absolute inset-[-8%] w-[116%] h-[116%] object-cover"
            style={{ y: imgY }}
          />
          <div className="absolute inset-0 bg-black/15 z-10" />
        </motion.div>
      </div>

      {/* Caption */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-20 rounded-b-lg"
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 + 0.6 }}
      >
        <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--accent-color)] mb-2">{project.tag}</p>
        <h3 className="font-display text-white italic font-light" style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)' }}>
          {project.title}
        </h3>
        <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/60 mt-2">{project.place} · {project.year}</p>
      </motion.div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 border border-transparent transition-all duration-700 pointer-events-none rounded-lg z-30"
        whileHover={{ borderColor: 'rgba(var(--accent-rgb), 0.6)' }}
      />
    </motion.div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [windowWidth, setWindowWidth] = useState(1200);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowWidth(window.innerWidth);
      const handleResize = () => setWindowWidth(window.innerWidth);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  const trackWidth = PROJECTS.reduce((acc, p) => acc + (p.wide ? 800 : 560) + 40, 0) - windowWidth + 120;
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -Math.max(trackWidth, 0)]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative z-20 bg-[var(--bg-color)] transition-colors duration-400"
      style={{ height: `${PROJECTS.length * 80 + 40}vh` }}
    >
      {/* Sticky container */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        {/* Header */}
        <div ref={headerRef} className="px-6 md:px-12 lg:px-24 mb-10 flex items-end justify-between">
          <div>
            <motion.p
              className="text-[10px] font-mono tracking-[0.3em] uppercase text-[var(--accent-color)] mb-3"
              initial={{ opacity: 0, x: -16 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              SELECTED WORK
            </motion.p>
            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-[var(--text-color)] animate-duration-400"
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              Featured
              <span className="italic text-[var(--accent-color)]"> Projects</span>
            </motion.h2>
          </div>
          <motion.div
            className="hidden md:flex items-center gap-3 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--text-muted)]/60"
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="w-10 h-px bg-[var(--text-muted)]/30" />
          </motion.div>
        </div>

        {/* Horizontal scrolling track */}
        <div className="overflow-hidden pl-6 md:pl-12 lg:pl-24">
          <motion.div
            ref={trackRef}
            className="flex gap-8 md:gap-10 will-change-transform"
            style={{ x }}
          >
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </motion.div>
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <motion.div
            className="h-[1px] bg-[var(--text-color)]/15 w-[120px] transition-colors duration-400"
          >
            <motion.div
              className="h-full bg-[var(--accent-color)]"
              style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
