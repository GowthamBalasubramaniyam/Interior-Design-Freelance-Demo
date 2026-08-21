import { useState } from 'react';
import { Check, ArrowRight, ArrowLeft, X, MessageCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useSettings } from '@/lib/settings';
import {
  PROPERTY_TYPES,
  SPACE_OPTIONS,
  SIZE_OPTIONS,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
} from '@/lib/content';

type FormState = {
  propertyType: string;
  spaces: string[];
  size: string;
  budget: string;
  timeline: string;
  area: string;
  city: string;
  name: string;
  phone: string;
  email: string;
  requirements: string;
  images: string[];
};

const TOTAL_STEPS = 9;

const empty: FormState = {
  propertyType: '',
  spaces: [],
  size: '',
  budget: '',
  timeline: '',
  area: '',
  city: '',
  name: '',
  phone: '',
  email: '',
  requirements: '',
  images: [],
};

type ConsultationFormProps = {
  open: boolean;
  onClose: () => void;
};

export default function ConsultationForm({ open, onClose }: ConsultationFormProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(empty);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const { settings } = useSettings();

  if (!open) return null;

  const update = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  const toggleSpace = (s: string) =>
    setForm((f) => ({
      ...f,
      spaces: f.spaces.includes(s) ? f.spaces.filter((x) => x !== s) : [...f.spaces, s],
    }));

  const canProceed = (): boolean => {
    switch (step) {
      case 1: return !!form.propertyType;
      case 2: return form.spaces.length > 0;
      case 3: return !!form.size;
      case 4: return !!form.budget;
      case 5: return !!form.timeline;
      case 6: return !!form.area && !!form.city;
      case 7: return !!form.name && !!form.phone;
      default: return true;
    }
  };

  const next = () => setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const handleImages = (files: FileList | null) => {
    if (!files) return;
    const names: string[] = [];
    for (let i = 0; i < files.length && i < 5; i++) {
      names.push(files[i].name);
    }
    update({ images: [...form.images, ...names].slice(0, 5) });
  };

  const buildMessage = () => {
    const lines = [
      'Hello AG Interior 👋',
      '',
      "I'm interested in an interior design consultation.",
      '',
      `🏠 Property Type: ${form.propertyType}`,
      '',
      '📐 Spaces:',
      form.spaces.join(', '),
      '',
      '📏 Property Size:',
      form.size,
      '',
      '💰 Estimated Budget:',
      form.budget,
      '',
      '📅 Expected Timeline:',
      form.timeline,
      '',
      '📍 Location:',
      `${form.area}, ${form.city}`,
      '',
      '👤 Name:',
      form.name,
      '',
      '📞 Phone:',
      form.phone,
    ];
    if (form.email) {
      lines.push('', '✉️ Email:', form.email);
    }
    lines.push('', '📝 Project Requirements:', form.requirements || '—');
    lines.push('', "I'd like to discuss my project and book a consultation.", '', 'Thank you!');
    return lines.join('\n');
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      // 1. Save the lead to the database
      const { error } = await supabase.from('leads').insert({
        property_type: form.propertyType,
        spaces: form.spaces,
        property_size: form.size,
        budget: form.budget,
        timeline: form.timeline,
        area: form.area,
        city: form.city,
        name: form.name,
        phone: form.phone,
        email: form.email || null,
        requirements: form.requirements || null,
        image_urls: form.images,
        status: 'new',
      });

      if (error) throw error;

      // 2. Trigger the secure backend function to send the Twilio message
      // We pass the formatted message string to the backend
      await supabase.functions.invoke('send-twilio-whatsapp', {
        body: { 
          message: buildMessage(), // Reusing your existing message formatter
          ownerPhone: settings.whatsapp // The number to send the message to
        },
      });

    } catch (err) {
      console.error("Failed to submit lead or send WhatsApp", err);
    }
    
    setSaving(false);
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(buildMessage())}`;

  const close = () => {
    setStep(1);
    setForm(empty);
    setSubmitted(false);
    onClose();
  };

  const stepLabels = ['Property Type', 'Spaces', 'Property Size', 'Budget', 'Timeline', 'Location', 'Your Details', 'Tell Us More', 'Inspiration'];

  return (
    <div className="fixed inset-0 z-[80] flex items-stretch sm:items-center justify-center">
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={close} />
      <div className="relative bg-ivory-50 w-full sm:max-w-2xl sm:max-h-[92vh] overflow-y-auto no-scrollbar flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-ivory-50/95 backdrop-blur px-6 sm:px-10 pt-7 pb-5 border-b border-ink-900/10">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gold-600 text-[11px] tracking-widest uppercase mb-1.5">
                {submitted ? 'Enquiry Sent' : `Step ${step} of ${TOTAL_STEPS}`}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-ink-950 font-medium leading-tight">
                {submitted ? 'Your Project Summary' : 'Start Your Interior Project'}
              </h2>
              {!submitted && (
                <p className="text-stone-600 text-[13px] mt-1.5">
                  Tell us a little about your space and we’ll get in touch.
                </p>
              )}
            </div>
            <button onClick={close} className="p-1.5 text-ink-900 hover:text-gold-600 transition-colors" aria-label="Close form">
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          {/* Progress bar */}
          {!submitted && (
            <div className="mt-5 h-px bg-ink-900/10 relative">
              <div
                className="absolute top-0 left-0 h-px bg-gold-500 transition-all duration-500"
                style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 px-6 sm:px-10 py-8">
          {!submitted ? (
            <>
              {step === 1 && (
                <ChoiceGrid
                  options={PROPERTY_TYPES}
                  value={form.propertyType}
                  onPick={(v) => update({ propertyType: v })}
                  label="What kind of property is it?"
                />
              )}
              {step === 2 && (
                <ChoiceGrid
                  options={SPACE_OPTIONS}
                  values={form.spaces}
                  onToggle={toggleSpace}
                  multi
                  label="Which spaces do you want to design?"
                />
              )}
              {step === 3 && (
                <ChoiceGrid options={SIZE_OPTIONS} value={form.size} onPick={(v) => update({ size: v })} label="How large is your property?" />
              )}
              {step === 4 && (
                <ChoiceGrid options={BUDGET_OPTIONS} value={form.budget} onPick={(v) => update({ budget: v })} label="What is your estimated budget?" />
              )}
              {step === 5 && (
                <ChoiceGrid options={TIMELINE_OPTIONS} value={form.timeline} onPick={(v) => update({ timeline: v })} label="When do you want to start?" />
              )}
              {step === 6 && (
                <div className="space-y-5">
                  <p className="font-display text-xl text-ink-950">Where is your project located?</p>
                  <input
                    type="text"
                    placeholder="Area (e.g. Thoraipakkam)"
                    value={form.area}
                    onChange={(e) => update({ area: e.target.value })}
                    className="w-full px-4 py-3.5 bg-ivory-100 border border-ink-900/10 focus:border-gold-500 outline-none text-ink-950 placeholder:text-stone-500 text-[15px]"
                  />
                  <input
                    type="text"
                    placeholder="City (e.g. Chennai)"
                    value={form.city}
                    onChange={(e) => update({ city: e.target.value })}
                    className="w-full px-4 py-3.5 bg-ivory-100 border border-ink-900/10 focus:border-gold-500 outline-none text-ink-950 placeholder:text-stone-500 text-[15px]"
                  />
                </div>
              )}
              {step === 7 && (
                <div className="space-y-5">
                  <p className="font-display text-xl text-ink-950">How can we reach you?</p>
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => update({ name: e.target.value })}
                    className="w-full px-4 py-3.5 bg-ivory-100 border border-ink-900/10 focus:border-gold-500 outline-none text-ink-950 placeholder:text-stone-500 text-[15px]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={form.phone}
                    onChange={(e) => update({ phone: e.target.value })}
                    className="w-full px-4 py-3.5 bg-ivory-100 border border-ink-900/10 focus:border-gold-500 outline-none text-ink-950 placeholder:text-stone-500 text-[15px]"
                  />
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    value={form.email}
                    onChange={(e) => update({ email: e.target.value })}
                    className="w-full px-4 py-3.5 bg-ivory-100 border border-ink-900/10 focus:border-gold-500 outline-none text-ink-950 placeholder:text-stone-500 text-[15px]"
                  />
                </div>
              )}
              {step === 8 && (
                <div className="space-y-4">
                  <p className="font-display text-xl text-ink-950">Tell us about your dream space.</p>
                  <textarea
                    placeholder="Share your ideas, requirements, style preferences or anything you’d like us to know…"
                    value={form.requirements}
                    onChange={(e) => update({ requirements: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3.5 bg-ivory-100 border border-ink-900/10 focus:border-gold-500 outline-none text-ink-950 placeholder:text-stone-500 text-[15px] resize-none"
                  />
                </div>
              )}
              {step === 9 && (
                <div className="space-y-4">
                  <p className="font-display text-xl text-ink-950">Upload inspiration (optional)</p>
                  <p className="text-stone-600 text-[13px]">Add reference images — current space photos, Pinterest ideas, floor plans or design references.</p>
                  <label className="block border-2 border-dashed border-ink-900/15 hover:border-gold-500 transition-colors p-8 text-center cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => handleImages(e.target.files)}
                    />
                    <span className="text-stone-600 text-[14px]">Tap to select up to 5 images</span>
                  </label>
                  {form.images.length > 0 && (
                    <ul className="space-y-1.5">
                      {form.images.map((img, i) => (
                        <li key={i} className="flex items-center gap-2 text-[13px] text-ink-950">
                          <Check size={14} className="text-gold-600" /> {img}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </>
          ) : (
            /* Summary screen */
            <div>
              <div className="bg-ivory-100 border border-ink-900/10 p-6 space-y-3 text-[14px]">
                <SummaryRow label="Property Type" value={form.propertyType} />
                <SummaryRow label="Spaces" value={form.spaces.join(', ')} />
                <SummaryRow label="Property Size" value={form.size} />
                <SummaryRow label="Budget" value={form.budget} />
                <SummaryRow label="Timeline" value={form.timeline} />
                <SummaryRow label="Location" value={`${form.area}, ${form.city}`} />
                <SummaryRow label="Name" value={form.name} />
                <SummaryRow label="Phone" value={form.phone} />
                {form.email && <SummaryRow label="Email" value={form.email} />}
                {form.requirements && <SummaryRow label="Requirements" value={form.requirements} />}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#25D366] hover:bg-[#1fae54] text-white text-[13px] tracking-widest uppercase font-medium transition-colors"
              >
                <MessageCircle size={18} />
                Start a Conversation on WhatsApp
              </a>
              <p className="text-center text-stone-600 text-[12px] mt-4">
                Your enquiry has been received. Our team will get in touch with you shortly.
              </p>
            </div>
          )}
        </div>

        {/* Footer nav */}
        {!submitted && (
          <div className="sticky bottom-0 bg-ivory-50/95 backdrop-blur border-t border-ink-900/10 px-6 sm:px-10 py-5 flex items-center justify-between">
            <button
              onClick={prev}
              disabled={step === 1}
              className="inline-flex items-center gap-2 text-[13px] tracking-wide text-ink-900 disabled:opacity-30 hover:text-gold-600 transition-colors"
            >
              <ArrowLeft size={16} /> Back
            </button>
            {step < TOTAL_STEPS ? (
              <button
                onClick={next}
                disabled={!canProceed()}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-ink-950 hover:bg-ink-800 disabled:opacity-30 disabled:cursor-not-allowed text-ivory-50 text-[12px] tracking-widest uppercase font-medium transition-colors"
              >
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={saving}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-400 hover:bg-gold-500 text-ink-950 text-[12px] tracking-widest uppercase font-medium transition-colors"
              >
                {saving ? 'Sending…' : 'Submit Enquiry'} <ArrowRight size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ChoiceGrid({
  options,
  value,
  values,
  onPick,
  onToggle,
  multi,
  label,
}: {
  options: string[];
  value?: string;
  values?: string[];
  onPick?: (v: string) => void;
  onToggle?: (v: string) => void;
  multi?: boolean;
  label: string;
}) {
  const selected = (opt: string) => (multi ? values?.includes(opt) : value === opt);
  return (
    <div className="space-y-5">
      <p className="font-display text-xl text-ink-950">{label}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((opt) => {
          const sel = selected(opt);
          return (
            <button
              key={opt}
              onClick={() => (multi ? onToggle?.(opt) : onPick?.(opt))}
              className={`flex items-center justify-between px-5 py-4 border text-left text-[15px] transition-colors duration-200 ${
                sel
                  ? 'border-gold-500 bg-gold-400/10 text-ink-950'
                  : 'border-ink-900/10 hover:border-ink-900/30 text-ink-900'
              }`}
            >
              {opt}
              <span
                className={`w-5 h-5 flex items-center justify-center border ${
                  sel ? 'bg-gold-500 border-gold-500' : 'border-ink-900/20'
                }`}
              >
                {sel && <Check size={12} className="text-ivory-50" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="text-stone-500 w-28 shrink-0 text-[12px] tracking-wide uppercase">{label}</span>
      <span className="text-ink-950">{value}</span>
    </div>
  );
}
