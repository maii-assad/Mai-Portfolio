import SectionHeading from '../ui/SectionHeading.jsx';
import RevealOnScroll from '../ui/RevealOnScroll.jsx';
import Tag from '../ui/Tag.jsx';
import { profile } from '../../data/profile.js';

export default function About() {
  return (
    <section id="about" className="section-pad scroll-mt-20">
      <div className="container-edge">
        <SectionHeading fileName="about.md" title="About me" />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <RevealOnScroll>
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-400">
              {profile.summary}
            </p>
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
              I graduated with a B.Sc. in Information Technology from South Valley National
              University in 2026, where I spent my final year as part of a 10-person team
              building <strong className="font-medium text-ink-900 dark:text-cloud-100">Nabd</strong>,
              an AI-assisted hospital management system — my focus was the login/auth module
              and the radiology dashboard. Outside of coursework, I completed an intensive
              software testing track through Egypt&apos;s Digital Pioneers Initiative and a
              backend Node.js program where I placed 1st among 49 trainees.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="panel p-6">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wide text-slate-400">
              quick_facts.json
            </h3>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Based in</dt>
                <dd className="font-medium text-ink-900 dark:text-cloud-100">{profile.location}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Role</dt>
                <dd className="font-medium text-ink-900 dark:text-cloud-100">{profile.role}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">Graduated</dt>
                <dd className="font-medium text-ink-900 dark:text-cloud-100">2026</dd>
              </div>
              <div className="border-t border-slate-200 pt-4 dark:border-white/10">
                <dt className="mb-2 text-slate-500 dark:text-slate-400">Languages</dt>
                <dd className="flex flex-wrap gap-2">
                  {profile.languages.map((lang) => (
                    <Tag key={lang.name}>
                      {lang.name} · {lang.level}
                    </Tag>
                  ))}
                </dd>
              </div>
            </dl>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.15} className="mt-10">
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-slate-400">
            soft_skills.list
          </h3>
          <div className="flex flex-wrap gap-2">
            {profile.softSkills.map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
