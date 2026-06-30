import SectionHeading from '../ui/SectionHeading.jsx';
import RevealOnScroll from '../ui/RevealOnScroll.jsx';
import { skillGroups } from '../../data/skills.js';
import { iconMap } from '../../lib/iconMap.js';

export default function Skills() {
  return (
    <section id="skills" className="section-pad scroll-mt-20 bg-cloud-300/50 dark:bg-ink-800/40">
      <div className="container-edge">
        <SectionHeading
          fileName="skills.json"
          title="Skills & tools"
          description="Grouped the way I actually use them — day-to-day frontend work, the backend/data side, QA tooling, and the platforms I build with."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <RevealOnScroll key={group.title} delay={idx * 0.08}>
              <div className="panel h-full p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-mono text-sm font-medium text-ink-900 dark:text-cloud-100">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-400">{group.file}</span>
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {group.skills.map((skill) => {
                    const Icon = iconMap[skill.icon];
                    return (
                      <li
                        key={skill.name}
                        className="flex flex-col items-start gap-2 rounded-lg border border-slate-200/70 bg-white px-3 py-3 text-xs transition-colors hover:border-brand-500/50 dark:border-white/5 dark:bg-ink-700 dark:hover:border-brand-400/40"
                      >
                        {Icon && <Icon size={18} className="text-brand-500 dark:text-brand-400" />}
                        <span className="font-medium leading-tight text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
