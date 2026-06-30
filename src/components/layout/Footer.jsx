import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { profile, socials } from '../../data/profile.js';
import { iconMap } from '../../lib/iconMap.js';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — fail silently, the email is still visible/selectable.
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-ink-900">
      <div className="container-edge flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-sm text-ink-900 dark:text-cloud-100">
            <span className="text-brand-500">©</span> {new Date().getFullYear()} {profile.name}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 font-mono text-xs text-slate-600 transition-colors hover:border-brand-500 hover:text-brand-500 dark:border-white/10 dark:text-slate-300 dark:hover:border-brand-400 dark:hover:text-brand-400"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : profile.email}
          </button>

          <div className="flex items-center gap-1">
            {socials.map((social) => {
              const Icon = iconMap[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-500 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-brand-400"
                >
                  {Icon && <Icon size={16} />}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
