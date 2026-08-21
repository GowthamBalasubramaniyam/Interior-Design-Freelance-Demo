import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { SERVICES } from '@/lib/content';
import { useReveal } from '@/lib/useReveal';

export default function Services() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="bg-ivory-100 py-24 sm:py-32">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 sm:px-8`}>
        <div className="mb-14">
          <p className="text-gold-600 text-xs tracking-widest uppercase mb-4">What We Do</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-ink-950 leading-[1.05]">
            From idea
            <br />
            to execution.
          </h2>
        </div>

        <div className="divide-y divide-ink-900/10 border-y border-ink-900/10">
          {SERVICES.map((s, i) => {
            const open = openIdx === i;
            return (
              <div key={s.num} className="group">
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="w-full flex items-center gap-6 sm:gap-10 py-7 text-left"
                >
                  <span className="font-display text-2xl sm:text-3xl text-gold-500/70 font-medium w-12 shrink-0">{s.num}</span>
                  <span className="flex-1 font-display text-2xl sm:text-4xl text-ink-950 font-medium leading-tight">
                    {s.title}
                  </span>
                  <span className="shrink-0 w-10 h-10 flex items-center justify-center border border-ink-900/15 text-ink-900 group-hover:bg-ink-950 group-hover:text-ivory-50 transition-colors duration-300">
                    {open ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
                  </span>
                </button>
                <div
                  className="grid transition-all duration-500 ease-out"
                  style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-7 pl-[4.5rem] sm:pl-[5.5rem] pr-16 text-stone-600 text-[15px] leading-relaxed max-w-2xl">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
