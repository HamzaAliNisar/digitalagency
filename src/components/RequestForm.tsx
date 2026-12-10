import { useState } from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Props = {
  type: 'consultation' | 'contact';
  defaultIndustry?: string;
  submitLabel?: string;
};

const INDUSTRY_OPTIONS = [
  'Dental Clinic',
  'Beauty Salon',
  'Car Dealership',
  'Restaurant',
  'Educational Institute',
  'Gym / Fitness Centre',
  'Other Local Business',
];

export default function RequestForm({ type, defaultIndustry, submitLabel }: Props) {
  const [form, setForm] = useState({
    name: '',
    business_name: '',
    industry: defaultIndustry ?? '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update = (field: string, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email and message.');
      return;
    }

    const { error } = await supabase.from('consultation_requests').insert({
      name: form.name.trim(),
      business_name: form.business_name.trim() || null,
      industry: form.industry || null,
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      message: form.message.trim(),
      type,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong while sending your request. Please try again.');
      return;
    }

    setStatus('done');
  }

  if (status === 'done') {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/10 p-8 text-center animate-fade-in">
        <CheckCircle2 className="h-12 w-12 text-success mx-auto" />
        <h3 className="mt-4 font-display text-xl font-semibold text-white">
          Request received
        </h3>
        <p className="mt-2 text-sm text-mist-300 leading-relaxed max-w-sm mx-auto">
          Thank you, {form.name.split(' ')[0]}. We have your details and will get back
          to you within one business day to discuss how we can help.
        </p>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-navy-900 px-4 py-3 text-sm text-white placeholder-mist-500 outline-none transition-colors focus:border-accent-500 focus:ring-2 focus:ring-accent-500/30';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rf-name" className="mb-1.5 block text-xs font-medium text-mist-300">
            Your name *
          </label>
          <input
            id="rf-name"
            className={inputClass}
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Ahmed Khan"
            required
            maxLength={120}
          />
        </div>
        <div>
          <label htmlFor="rf-business" className="mb-1.5 block text-xs font-medium text-mist-300">
            Business name
          </label>
          <input
            id="rf-business"
            className={inputClass}
            value={form.business_name}
            onChange={(e) => update('business_name', e.target.value)}
            placeholder="BrightSmile Dental Clinic"
            maxLength={120}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rf-industry" className="mb-1.5 block text-xs font-medium text-mist-300">
            Industry
          </label>
          <select
            id="rf-industry"
            className={inputClass}
            value={form.industry}
            onChange={(e) => update('industry', e.target.value)}
          >
            <option value="">Select an industry</option>
            {INDUSTRY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="rf-phone" className="mb-1.5 block text-xs font-medium text-mist-300">
            Phone / WhatsApp
          </label>
          <input
            id="rf-phone"
            type="tel"
            className={inputClass}
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="+92 300 1234567"
            maxLength={30}
          />
        </div>
      </div>

      <div>
        <label htmlFor="rf-email" className="mb-1.5 block text-xs font-medium text-mist-300">
          Email *
        </label>
        <input
          id="rf-email"
          type="email"
          className={inputClass}
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          placeholder="you@business.com"
          required
          maxLength={160}
        />
      </div>

      <div>
        <label htmlFor="rf-message" className="mb-1.5 block text-xs font-medium text-mist-300">
          {type === 'consultation' ? 'What would you like to improve?' : 'Message'} *
        </label>
        <textarea
          id="rf-message"
          rows={4}
          className={inputClass}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder={
            type === 'consultation'
              ? 'Tell us about your business and what you need — a website, booking, automation…'
              : 'How can we help?'
          }
          required
          maxLength={5000}
        />
      </div>

      {status === 'error' && (
        <div className="flex items-start gap-2 rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-sm text-mist-200 animate-fade-in">
          <AlertCircle className="h-4 w-4 text-error mt-0.5 shrink-0" />
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-accent-500/30 transition-all hover:bg-accent-400 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === 'sending' ? 'Sending…' : submitLabel ?? 'Send request'}
      </button>
      <p className="text-center text-xs text-mist-500">
        We reply within one business day. Your details are never shared with anyone.
      </p>
    </form>
  );
}
