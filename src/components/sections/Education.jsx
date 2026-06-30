import { GraduationCap } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import RevealOnScroll from '../ui/RevealOnScroll.jsx';
import { education } from '../../data/education.js';

export default function Education() {
  return (
    <section id="education" className="section-pad scroll-mt-20 bg-cloud-300/50 dark:bg-ink-800/40">
      <div className="container-edge">
        <SectionHeading fileName="education.md" title="Education" />

        <div className="space-y-5">
          {education.map((item) => (
            <RevealOnScroll key={item.degree}>
              <div className="panel flex flex-col gap-4 p-6 sm:flex-row sm:items-start">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-brand-500/10 text-brand-500 dark:text-brand-400">
                  <GraduationCap size={20} />
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-cloud-100">
                      {item.degree}
                    </h3>
                    <span className="font-mono text-xs text-slate-400">{item.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-brand-500">
                    {item.school} — {item.location}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
