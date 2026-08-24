import { Check } from 'lucide-react';
import { useReveal } from '@/lib/useReveal';

const POINTS = [
  'Understanding customer needs',
  'Smart, functional design',
  'Quality finishing',
  'Professional execution',
  'Timely delivery',
  'Personalized solutions',
];

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="bg-ivory-100 py-24 sm:py-32">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 sm:px-8`}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/28254552/pexels-photo-28254552.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Fine Oak Interior workspace"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-ink-950 px-7 py-5">
              <p className="font-display text-3xl text-gold-400 font-medium">4.4</p>
              <p className="text-ivory-100/60 text-[11px] tracking-widest uppercase mt-1">Google Rating</p>
            </div>
          </div>

          <div>
            <p className="text-gold-600 text-xs tracking-widest uppercase mb-4">About Fine Oak</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-ink-950 leading-[1.05] text-balance">
              Designed around
              <br />
              the way you live.
            </h2>
            <p className="text-stone-600 mt-6 text-[15px] leading-relaxed max-w-lg">
              Fine Oak is a Chennai-based interior design and execution studio. We believe a great interior
              starts with listening — understanding how you live, what you need, and how you want a space to feel.
              From there, we design with intention and execute with care, so the finished space is both beautiful
              and genuinely liveable.
            </p>
            <p className="text-stone-600 mt-4 text-[15px] leading-relaxed max-w-lg">
              Our team is known for being professional and responsive, with strong coordination throughout the
              project and a focus on quality finishing and timely delivery.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mt-8">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-ink-950 text-[14px]">
                  <span className="w-5 h-5 rounded-full bg-gold-400/20 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-gold-600" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
