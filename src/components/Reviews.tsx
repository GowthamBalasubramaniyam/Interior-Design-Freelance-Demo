import { useEffect, useState } from 'react';
import { Star, ExternalLink, Quote } from 'lucide-react';
import { supabase, type Review } from '@/lib/supabase';
import { useSettings } from '@/lib/settings';
import { useReveal } from '@/lib/useReveal';

const FALLBACK: Review[] = [
  { id: '1', author: 'Demo Client', location: 'Thoraipakkam', rating: 5, text: 'The team was professional and responsive throughout. The finishing quality is excellent and the design feels truly modern.', sort_order: 1 },
  { id: '2', author: 'Demo Homeowner', location: 'Chennai', rating: 5, text: 'They understood exactly what we wanted and delivered on time. Attention to detail was impressive from start to handover.', sort_order: 2 },
  { id: '3', author: 'Demo Customer', location: 'Greater Chennai', rating: 5, text: 'Reasonable pricing for the quality offered. Our modular kitchen turned out beautiful and very functional.', sort_order: 3 },
  { id: '4', author: 'Demo Resident', location: 'Tamil Nadu', rating: 4, text: 'Good coordination and timely completion. The living room design feels personal and well thought out.', sort_order: 4 },
  { id: '5', author: 'Demo Client', location: 'Chennai', rating: 5, text: 'A supportive team that made the whole interior process easy. Highly recommend AG Interior for personalized solutions.', sort_order: 5 },
];

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(FALLBACK);
  const { settings } = useSettings();
  const { ref, visible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('reviews').select('*').order('sort_order', { ascending: true });
      if (data && data.length > 0) setReviews(data as Review[]);
    })();
  }, []);

  return (
    <section id="reviews" className="bg-ivory-50 py-24 sm:py-32">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 sm:px-8`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-gold-600 text-xs tracking-widest uppercase mb-4">Client Reviews</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-ink-950 leading-[1.05]">
              Loved by our clients.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className={i < 4 ? 'fill-gold-400 text-gold-400' : 'fill-gold-400 text-gold-400'} />
              ))}
            </div>
            <div>
              <p className="font-display text-2xl text-ink-950 font-medium">4.4 / 5</p>
              <p className="text-stone-600 text-[12px]">Based on 10+ Google Reviews</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <figure key={r.id} className="bg-ivory-100 border border-ink-900/8 p-7 flex flex-col">
              <Quote size={26} className="text-gold-400/60 mb-4" />
              <blockquote className="text-ink-900 text-[15px] leading-relaxed flex-1">“{r.text}”</blockquote>
              <figcaption className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-ink-950 font-medium text-[14px]">{r.author}</p>
                  {r.location && <p className="text-stone-500 text-[12px]">{r.location}</p>}
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className={i < r.rating ? 'fill-gold-400 text-gold-400' : 'text-ink-900/20'} />
                  ))}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={settings.google_review_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-ink-900/15 hover:border-ink-900/40 text-ink-950 text-[12px] tracking-widest uppercase font-medium transition-colors"
          >
            Read Our Google Reviews <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
