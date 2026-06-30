import { Award } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import RevealOnScroll from '../ui/RevealOnScroll.jsx';
import { certificates } from '../../data/certificates.js';

export default function Certificates() {
  return (
    <section id="certificates" className="section-pad scroll-mt-20">
      <div className="container-edge">
        <SectionHeading fileName="certs.yaml" title="Certifications & training" />

        <div className="grid gap-5 sm:grid-cols-2">
          {certificates.map((cert, idx) => (
            <RevealOnScroll key={cert.title} delay={idx * 0.06}>
              <div
                className={`h-full rounded-xl border p-5 ${
                  cert.highlight
                    ? 'border-brand-500/40 bg-brand-50/60 dark:bg-brand-500/5'
                    : 'border-slate-200 bg-white dark:border-white/10 dark:bg-ink-800'
                }`}
              >
                <div className="mb-3 flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-brand-500/10 text-brand-500 dark:text-brand-400">
                    <Award size={16} />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold leading-snug text-ink-900 dark:text-cloud-100">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {cert.issuer} · {cert.period}
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">{cert.detail}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
