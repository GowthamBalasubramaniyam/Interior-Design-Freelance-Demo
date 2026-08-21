import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER } from '@/lib/content';
import { useReveal } from '@/lib/useReveal';

export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const { ref, visible } = useReveal<HTMLDivElement>();

  const current = BEFORE_AFTER[active];

  return (
    <section className="bg-ink-950 py-24 sm:py-32">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 sm:px-8`}>
        <div className="text-center mb-14">
          <p className="text-gold-400 text-xs tracking-widest uppercase mb-4">Transformations</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-ivory-50 leading-[1.05]">
            Before <span className="text-stone-400">→</span> After
          </h2>
          <p className="text-ivory-100/60 mt-4 max-w-xl mx-auto text-[15px]">
            See how AG Interior can transform living rooms, kitchens, bedrooms and compact spaces.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {BEFORE_AFTER.map((b, i) => (
            <button
              key={b.label}
              onClick={() => {
                setActive(i);
                setPos(50);
              }}
              className={`px-5 py-2.5 text-[12px] tracking-widest uppercase transition-colors duration-300 ${
                active === i
                  ? 'bg-gold-400 text-ink-950'
                  : 'border border-ivory-200/20 text-ivory-100/70 hover:border-ivory-200/50'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Slider */}
        <div className="relative aspect-[16/10] w-full overflow-hidden select-none">
          <img src={current.after} alt={`${current.label} after`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img
              src={current.before}
              alt={`${current.label} before`}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ width: `${(100 / pos) * 100}%`, maxWidth: 'none' }}
              draggable={false}
            />
          </div>

          {/* Labels */}
          <span className="absolute top-4 left-4 px-3 py-1.5 bg-ink-950/70 text-ivory-50 text-[10px] tracking-widest uppercase">Before</span>
          <span className="absolute top-4 right-4 px-3 py-1.5 bg-gold-400 text-ink-950 text-[10px] tracking-widest uppercase">After</span>

          {/* Handle */}
          <div className="absolute top-0 bottom-0 w-px bg-ivory-50" style={{ left: `${pos}%` }}>
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 w-11 h-11 rounded-full bg-ivory-50 flex items-center justify-center shadow-lg">
              <MoveHorizontal size={18} className="text-ink-950" />
            </div>
          </div>

          {/* Range input overlay */}
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            className="ba-range absolute inset-0 w-full h-full opacity-0"
            aria-label={`${current.label} before and after comparison`}
          />
        </div>
        <p className="text-center text-ivory-100/40 text-xs mt-4">Drag to compare</p>
      </div>
    </section>
  );
}
