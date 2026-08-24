import { ArrowRight, ChevronDown } from 'lucide-react';

type HeroProps = {
  onConsult: () => void;
};

export default function Hero({ onConsult }: HeroProps) {
  return (
    <section id="home" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink-950">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/7148849/pexels-photo-7148849.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Modern luxury living room interior by AG Interior"
          className="h-full w-full object-cover scale-105"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/40 to-ink-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full mx-auto max-w-7xl px-5 sm:px-8 flex flex-col justify-end pb-24 sm:pb-28">
        <div className="max-w-3xl">
          <p className="text-ivory-200/80 text-xs sm:text-sm tracking-widest uppercase mb-5 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Interior Design &amp; Execution · Chennai
          </p>
          <h1 className="font-display text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl font-medium text-ivory-50 text-balance animate-fade-up">
            Designing spaces
            <br />
            that feel like <span className="italic text-gold-400">you.</span>
          </h1>
          <p className="mt-6 text-ivory-100/70 text-base sm:text-lg max-w-xl leading-relaxed animate-fade-up" style={{ animationDelay: '0.15s' }}>
            Thoughtfully designed interiors. Beautifully executed. From concept to completion, Fine Oak Interior creates
            functional, elegant and personalized spaces for modern living.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={onConsult}
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-gold-400 hover:bg-gold-500 text-ink-950 text-[12px] tracking-widest uppercase font-medium transition-colors duration-300"
            >
              Start Your Project
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-ivory-200/30 hover:border-ivory-200/70 text-ivory-50 text-[12px] tracking-widest uppercase font-medium transition-colors duration-300"
            >
              Explore Our Work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ivory-200/50">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} strokeWidth={1.5} className="animate-bounce" />
      </div>
    </section>
  );
}
