import { useState } from 'react';
import { Check } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useReveal } from '@/lib/useReveal';

export default function CallbackForm() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [form, setForm] = useState({ name: '', phone: '', time: '', requirement: '' });
  const [sent, setSent] = useState(false);
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await supabase.from('leads').insert({
        name: form.name,
        phone: form.phone,
        requirements: form.requirement,
        timeline: form.time,
        status: 'new',
      });
    } catch {
      // ignore — still show success
    }
    setSaving(false);
    setSent(true);
  };

  return (
    <section className="bg-ink-950 py-24 sm:py-32">
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-5xl px-5 sm:px-8`}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <p className="text-gold-400 text-xs tracking-widest uppercase mb-4">Request a Callback</p>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-ivory-50 leading-[1.05]">
              Let’s talk about
              <br />
              your space.
            </h2>
            <p className="text-ivory-100/60 mt-5 text-[15px] leading-relaxed max-w-md">
              Leave your details and a preferred time. Our team will call you back to understand your project.
            </p>
          </div>

          {sent ? (
            <div className="bg-ink-900 border border-ivory-200/10 p-8 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-gold-400 flex items-center justify-center shrink-0">
                <Check size={22} className="text-ink-950" />
              </span>
              <div>
                <p className="font-display text-xl text-ivory-50">Thank you.</p>
                <p className="text-ivory-100/60 text-[14px] mt-1">Our team will get in touch with you shortly.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <input
                required
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3.5 bg-ink-900 border border-ivory-200/15 focus:border-gold-500 outline-none text-ivory-50 placeholder:text-ivory-200/40 text-[15px]"
              />
              <input
                required
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3.5 bg-ink-900 border border-ivory-200/15 focus:border-gold-500 outline-none text-ivory-50 placeholder:text-ivory-200/40 text-[15px]"
              />
              <input
                type="text"
                placeholder="Preferred Time to Call"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full px-4 py-3.5 bg-ink-900 border border-ivory-200/15 focus:border-gold-500 outline-none text-ivory-50 placeholder:text-ivory-200/40 text-[15px]"
              />
              <textarea
                placeholder="Brief Requirement"
                value={form.requirement}
                onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                rows={3}
                className="w-full px-4 py-3.5 bg-ink-900 border border-ivory-200/15 focus:border-gold-500 outline-none text-ivory-50 placeholder:text-ivory-200/40 text-[15px] resize-none"
              />
              <button
                type="submit"
                disabled={saving}
                className="w-full px-7 py-4 bg-gold-400 hover:bg-gold-500 text-ink-950 text-[12px] tracking-widest uppercase font-medium transition-colors disabled:opacity-50"
              >
                {saving ? 'Sending…' : 'Request a Callback'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
