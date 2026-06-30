import { useMemo, useState } from 'react';
import SectionHeading from '../ui/SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../../data/projects.js';

const ALL = 'All';

export default function Projects() {
  const technologies = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return [ALL, ...Array.from(set).sort()];
  }, []);

  const [filter, setFilter] = useState(ALL);

  const filtered = useMemo(() => {
    if (filter === ALL) return projects;
    return projects.filter((p) => p.tech.includes(filter));
  }, [filter]);

  return (
    <section id="projects" className="section-pad scroll-mt-20 bg-cloud-300/50 dark:bg-ink-800/40">
      <div className="container-edge">
        <SectionHeading
          fileName="projects/"
          title="Projects"
          description="From a clinical dashboard built with a 10-person team to QA automation suites and solo front-end builds. Filter by technology to narrow it down."
        />

        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
          {technologies.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setFilter(tech)}
              aria-pressed={filter === tech}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                filter === tech
                  ? 'border-brand-500 bg-brand-500 text-white'
                  : 'border-slate-200 text-slate-500 hover:border-brand-500 hover:text-brand-500 dark:border-white/10 dark:text-slate-400'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} delay={(idx % 3) * 0.08} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-500 dark:text-slate-400">
            No projects match that filter yet.
          </p>
        )}
      </div>
    </section>
  );
}
