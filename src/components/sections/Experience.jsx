import SectionHeading from '../ui/SectionHeading.jsx';
import RevealOnScroll from '../ui/RevealOnScroll.jsx';
import { experience } from '../../data/experience.js';

export default function Experience() {
  return (
    <section id="experience" className="section-pad scroll-mt-20">
      <div className="container-edge">
        <SectionHeading
          fileName="experience.ts"
          title="Experience & activities"
          description="Internships, ongoing roles, and the communities I build alongside."
        />

        <ol className="relative space-y-8 border-l border-slate-200 pl-8 dark:border-white/10">
          {experience.map((item, idx) => (
            <RevealOnScroll as="li" key={item.role + item.org} delay={idx * 0.06} className="relative">
              <span
                className={`absolute -left-[2.36rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                  item.current
                    ? 'border-signal bg-signal/20'
                    : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-ink-900'
                }`}
              >
                {item.current && <span className="h-1.5 w-1.5 rounded-full bg-signal" />}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-cloud-100">
                  {item.role}
                </h3>
                <span className="font-mono text-xs text-slate-400">{item.period}</span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-brand-500">{item.org}</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </RevealOnScroll>
          ))}
        </ol>
      </div>
    </section>
  );
}
