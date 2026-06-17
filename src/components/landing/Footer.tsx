export function Footer() {
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer 
      id="contact" 
      className="relative z-20 py-24 md:py-32 px-6 md:px-12 text-white"
      style={{
        background: 'linear-gradient(90deg, #6F625D 0%, #B7ABA5 35%, #8F817A 60%, #5F5551 100%)'
      }}
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10 mb-24">
        {/* Left Column */}
        <div>
          <h2 className="font-display text-4xl md:text-6xl font-light text-white leading-[1.05] tracking-tight mb-8">
            Let's create something <br />
            <span className="italic text-[#f5f3ef]">remarkable.</span>
          </h2>
          <a
            href="mailto:hello@housify.com"
            className="inline-block font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-white hover:text-white/80 border-b border-white hover:border-white/80 pb-2 transition-all duration-300 font-semibold hover:tracking-[0.28em]"
          >
            hello@housify.com
          </a>
        </div>

        {/* Right Column */}
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/50 mb-4">Studio</h4>
            <p className="text-xs text-white/80 leading-relaxed font-light">
              14 Savile Row<br />
              Mayfair, London<br />
              W1S 3JN
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/50 mb-4">Social</h4>
            <ul className="flex flex-col gap-2.5">
              {['Instagram', 'Pinterest', 'LinkedIn', 'Journal'].map((social) => (
                <li key={social}>
                  <a 
                    href="#" 
                    className="text-xs text-white/80 hover:text-white transition-all duration-300 hover:translate-x-1.5 inline-block font-light font-body"
                  >
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom copyright & Logo */}
      <div className="max-w-[1400px] mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <button
          onClick={scrollToTop}
          className="font-display italic text-2xl text-white hover:text-white/80 transition-colors cursor-pointer"
        >
          Housify
        </button>
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-white/40 text-center md:text-right">
          © {new Date().getFullYear()} HOUSIFY. ALL RIGHTS RESERVED.
        </span>
      </div>
    </footer>
  );
}
