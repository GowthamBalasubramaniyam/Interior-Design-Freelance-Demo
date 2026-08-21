import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Project } from '@/lib/supabase';

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-stretch sm:items-center justify-center">
      <div className="absolute inset-0 bg-ink-950/85 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-ivory-50 w-full sm:max-w-4xl sm:max-h-[90vh] overflow-y-auto no-scrollbar">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-ink-950/40 text-ivory-50 hover:bg-ink-950/70 transition-colors"
          aria-label="Close"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="aspect-[16/10] w-full overflow-hidden bg-ink-900">
          <img src={project.image_url} alt={project.name} className="h-full w-full object-cover" />
        </div>

        <div className="p-6 sm:p-10">
          <p className="text-gold-600 text-[11px] tracking-widest uppercase mb-3">
            {project.type} · {project.location}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink-950 font-medium leading-tight">{project.name}</h2>
          {project.description && (
            <p className="mt-5 text-stone-600 text-[15px] leading-relaxed max-w-2xl">{project.description}</p>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-8">
              {project.gallery.map((g, i) => (
                <div key={i} className="aspect-square overflow-hidden bg-ink-900">
                  <img src={g} alt={`${project.name} ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
