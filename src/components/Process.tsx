import { PROCESS_STEPS } from '@/lib/content';
import { useReveal } from '@/lib/useReveal';

export default function Process() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="bg-ivory-50 py-24 sm:py-32">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 sm:px-8`}>
        <div className="mb-14">
          <p className="text-gold-600 text-xs tracking-widest uppercase mb-4">How It Works</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-ink-950 leading-[1.05]">
            Your space.
            <br />
            Our process.
          </h2>
        </div>

        <div className="relative">
          {/* Horizontal line on desktop */}
          <div className="hidden lg:block absolute top-[2.25rem] left-0 right-0 h-px bg-ink-900/10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="relative">
                <div className="flex lg:flex-col lg:items-start items-center gap-5 lg:gap-0">
                  <span className="relative z-10 flex items-center justify-center w-[4.5rem] h-[4.5rem] rounded-full bg-ivory-50 border border-ink-900/15 font-display text-2xl text-ink-950 shrink-0">
                    {step.num}
                  </span>
                  <div className="lg:mt-6">
                    <h3 className="font-display text-xl text-ink-950 font-medium leading-tight">{step.title}</h3>
                    <p className="mt-2 text-stone-600 text-[14px] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
