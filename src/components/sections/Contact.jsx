import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import SectionHeading from '../ui/SectionHeading.jsx';
import RevealOnScroll from '../ui/RevealOnScroll.jsx';
import Button from '../ui/Button.jsx';
import { profile, socials } from '../../data/profile.js';
import { iconMap } from '../../lib/iconMap.js';

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'That email address looks incomplete.';
    }
    if (!form.message.trim()) next.message = 'Add a short message so I know how to help.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // TODO(Mai): this form is UI-only right now. Wire it to a real endpoint — e.g. Formspree,
    // EmailJS, or your own API route — then replace this block with the actual request.
    // Example with Formspree:
    //   await fetch('https://formspree.io/f/your-id', {
    //     method: 'POST',
    //     headers: { Accept: 'application/json' },
    //     body: new FormData(e.target),
    //   });
    window.setTimeout(() => {
      setStatus('sent');
      setForm(initialForm);
    }, 600);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — email is still visible to copy manually.
    }
  };

  return (
    <section id="contact" className="section-pad scroll-mt-20">
      <div className="container-edge">
        <SectionHeading
          fileName="contact.ts"
          title="Let's work together"
          description="Open to front-end internships and full-time roles. The fastest way to reach me is email."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <RevealOnScroll className="panel flex flex-col gap-6 p-6">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-signal/30 bg-signal/10 px-2.5 py-1 font-mono text-[11px] font-medium text-signal-dim dark:text-signal-light">
                <span className="h-1.5 w-1.5 rounded-full bg-signal-light" /> Open to opportunities
              </span>
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                I usually reply within a day or two. If it's about an internship or role, feel
                free to attach the job description — it helps me respond with the right context.
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200 px-4 py-3 text-left font-mono text-sm text-slate-600 transition-colors hover:border-brand-500 hover:text-brand-500 dark:border-white/10 dark:text-slate-300"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail size={15} /> {profile.email}
                </span>
                {copied ? <Check size={15} className="text-signal" /> : <Copy size={15} />}
              </button>

              <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 font-mono text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
                <MapPin size={15} /> {profile.location}
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-wide text-slate-400">
                Elsewhere
              </p>
              <div className="flex gap-2">
                {socials.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-brand-500 hover:text-brand-500 dark:border-white/10 dark:text-slate-400"
                    >
                      {Icon && <Icon size={16} />}
                    </a>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <form onSubmit={handleSubmit} noValidate className="panel space-y-5 p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder="Jane Doe"
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder="jane@company.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-900 dark:text-cloud-100">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a bit about the role or project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:border-brand-500 dark:border-white/10 dark:bg-ink-700 dark:text-cloud-100"
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-xs text-red-500">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" variant="primary" disabled={status === 'sending'} className="w-full sm:w-auto">
                {status === 'sending' ? (
                  'Sending…'
                ) : (
                  <>
                    <Send size={15} /> Send message
                  </>
                )}
              </Button>

              {status === 'sent' && (
                <p role="status" className="flex items-center gap-1.5 text-sm text-signal-dim dark:text-signal-light">
                  <Check size={15} /> Thanks — your message has been queued. I'll get back to you soon.
                </p>
              )}
            </form>
          </RevealOnScroll>
        </div>

        <p className="mt-6 flex items-center gap-2 font-mono text-xs text-slate-400">
          <SiGithub size={13} /> Prefer GitHub? Open an issue or PR on any project above.
        </p>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', value, onChange, error, placeholder }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink-900 dark:text-cloud-100">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:border-brand-500 dark:border-white/10 dark:bg-ink-700 dark:text-cloud-100"
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
