import { motion } from 'framer-motion';

const servicesList = [
  {
    num: '01',
    title: 'Residential Design',
    desc: 'Bespoke living spaces designed for custom comfort. We coordinate premium private homes, penthouses, and estates that reflect personal legacy.',
    accent: '#b87c42',
    icon: (color: string) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="mb-6 opacity-85 group-hover:scale-110 transition-transform duration-500">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Hospitality Venues',
    desc: 'Artful commercial environments, retail spaces, and lounges. We design spaces that elevate spatial experience and cultivate customer loyalty.',
    accent: '#4a7fa5',
    icon: (color: string) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="mb-6 opacity-85 group-hover:scale-110 transition-transform duration-500">
        <path d="M2 22h20" />
        <path d="M20 12v10H4V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v5" />
        <path d="M20 8h-4v4" />
        <circle cx="7" cy="5" r="0.5" />
        <circle cx="7" cy="10" r="0.5" />
        <circle cx="7" cy="15" r="0.5" />
        <circle cx="11" cy="5" r="0.5" />
        <circle cx="11" cy="10" r="0.5" />
        <circle cx="11" cy="15" r="0.5" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Bespoke Renovation',
    desc: 'Restoring historic structures and modernizing heritage layouts. We merge traditional features with clean contemporary finishes.',
    accent: '#6a9e7e',
    icon: (color: string) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="mb-6 opacity-85 group-hover:scale-110 transition-transform duration-500">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="relative z-20 bg-[#fcfbfa] pt-24 md:pt-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-16">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#b87c42] uppercase block mb-3">Expertise</span>
        <h2 className="font-display text-4xl md:text-5xl font-light text-[#1a1918] flex items-center flex-wrap">
          {"Studio Services".split(" ").map((word, i) => (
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
          className="grid grid-cols-1 md:grid-cols-3 bg-black/5 gap-[1px] border border-black/5 rounded-lg overflow-hidden"
        >
          {servicesList.map((service, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="relative group bg-[#fcfbfa] p-10 md:p-12 min-h-[380px] flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-[#1a1918]/45 uppercase block mb-8">
                    {service.num}
                  </span>
                  {service.icon(service.accent)}
                </div>
                <h3 className="font-display text-3xl font-light text-black mb-4 transition-colors duration-300 group-hover:text-[#1a1918]">
                  {service.title}
                </h3>
                <p className="text-xs md:text-sm text-[#5e5c58] leading-relaxed font-light font-body max-w-xs">
                  {service.desc}
                </p>
              </div>

              <div className="relative pt-6">
                <div className="translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-[0.25em] uppercase font-semibold" style={{ color: service.accent }}>
                    Explore Service
                  </span>
                  <span className="text-sm transition-transform duration-300 group-hover:translate-x-1" style={{ color: service.accent }}>
                    →
                  </span>
                </div>
              </div>

              <div
                className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ backgroundColor: service.accent }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
