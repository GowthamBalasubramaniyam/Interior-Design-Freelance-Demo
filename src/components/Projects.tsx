import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { supabase, type Project } from '@/lib/supabase';
import { useReveal } from '@/lib/useReveal';

type ProjectsProps = {
  onOpen: (p: Project) => void;
};

const FALLBACK: Project[] = [
  {
    id: '1', name: 'Modern 3BHK Apartment', type: 'Residential', location: 'Thoraipakkam, Chennai',
    description: 'A complete interior execution for a young family — warm wood tones, soft stone surfaces and a calm, functional layout across living, dining and bedrooms.',
    image_url: 'https://images.pexels.com/photos/7148849/pexels-photo-7148849.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [], featured: true, sort_order: 1,
  },
  {
    id: '2', name: 'Contemporary Living Room', type: 'Living & Bedroom', location: 'Chennai',
    description: 'A sculpted living space balancing natural light, textured walls and bespoke storage — designed for everyday comfort and quiet luxury.',
    image_url: 'https://images.pexels.com/photos/28254550/pexels-photo-28254550.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [], featured: true, sort_order: 2,
  },
  {
    id: '3', name: 'Elegant Modular Kitchen', type: 'Modular Kitchen', location: 'Greater Chennai',
    description: 'A space-efficient modular kitchen with warm cabinetry, stone counters and considered lighting — built for cooking, gathering and hosting.',
    image_url: 'https://images.pexels.com/photos/18285887/pexels-photo-18285887.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [], featured: true, sort_order: 3,
  },
  {
    id: '4', name: 'Minimalist Master Bedroom', type: 'Living & Bedroom', location: 'Tamil Nadu',
    description: 'A restful master suite with a muted palette, integrated wardrobes and layered lighting — minimal in form, warm in feel.',
    image_url: 'https://images.pexels.com/photos/27164969/pexels-photo-27164969.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [], featured: true, sort_order: 4,
  },
  {
    id: '5', name: 'Premium Office Interior', type: 'Commercial', location: 'Chennai',
    description: 'A focused, modern workspace with clean lines, acoustic comfort and a professional material palette suited to a growing practice.',
    image_url: 'https://images.pexels.com/photos/27604104/pexels-photo-27604104.png?auto=compress&cs=tinysrgb&w=1600',
    gallery: [], featured: true, sort_order: 5,
  },
  {
    id: '6', name: 'Compact Space Transformation', type: 'Renovation', location: 'Thoraipakkam',
    description: 'A compact home reimagined — smart storage, multi-use zones and a light palette that makes every square foot feel larger and calmer.',
    image_url: 'https://images.pexels.com/photos/36353381/pexels-photo-36353381.png?auto=compress&cs=tinysrgb&w=1600',
    gallery: [], featured: true, sort_order: 6,
  },
];

export default function Projects({ onOpen }: ProjectsProps) {
  const [projects, setProjects] = useState<Project[]>(FALLBACK);
  const { ref, visible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true });
      if (data && data.length > 0) setProjects(data as Project[]);
    })();
  }, []);

  return (
    <section id="projects" className="bg-ivory-50 py-24 sm:py-32">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-7xl px-5 sm:px-8`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-gold-600 text-xs tracking-widest uppercase mb-4">Selected Work</p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-ink-950 leading-[1.05] text-balance">
              Spaces we’re proud
              <br />
              to create.
            </h2>
          </div>
          <p className="text-stone-600 max-w-sm text-[15px] leading-relaxed">
            A selection of completed interiors across Chennai — each designed for the way real people live, and built to last.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className={`group relative overflow-hidden bg-ink-900 cursor-pointer ${
                i % 3 === 0 ? 'md:row-span-2 aspect-[4/5] md:aspect-auto' : 'aspect-[4/3]'
              }`}
              onClick={() => onOpen(p)}
            >
              <img
                src={p.image_url}
                alt={p.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />

              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                <p className="text-gold-400 text-[11px] tracking-widest uppercase mb-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  {p.type} · {p.location}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-ivory-50 font-medium leading-tight">
                  {p.name}
                </h3>
                <div className="flex items-center gap-2 mt-3 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-75">
                  <span className="text-[12px] tracking-widest uppercase text-ivory-100/80">View Project</span>
                  <ArrowUpRight size={16} className="text-gold-400" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
