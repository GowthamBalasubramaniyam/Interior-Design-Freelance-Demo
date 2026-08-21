import { Star, Award, Clock, Sparkles } from 'lucide-react';
import { useReveal } from '@/lib/useReveal';

const ITEMS = [
  { icon: Star, label: '4.9 Google Rating' },
  { icon: Sparkles, label: '61+ Customer Reviews' },
  { icon: Award, label: 'Quality Workmanship' },
  { icon: Clock, label: 'Timely Completion' },
  { icon: Sparkles, label: 'Personalized Design' },
];

export default function TrustBar() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="bg-ink-950 border-y border-ivory-200/10">
      <div
        ref={ref}
        className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 sm:px-8 py-8`}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-4">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-center sm:justify-start gap-3 text-ivory-100/80"
            >
              <item.icon size={18} strokeWidth={1.5} className="text-gold-400 shrink-0" />
              <span className="text-[12px] sm:text-[13px] tracking-wide">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
