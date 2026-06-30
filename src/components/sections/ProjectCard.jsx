import { ExternalLink, ImageOff } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import RevealOnScroll from '../ui/RevealOnScroll.jsx';
import Tag from '../ui/Tag.jsx';
import StatusBadge from '../ui/StatusBadge.jsx';

export default function ProjectCard({ project, delay = 0 }) {
  return (
    <RevealOnScroll delay={delay} className="group h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-900/5 dark:border-white/10 dark:bg-ink-800">
        <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-white/10 dark:bg-ink-700">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-signal-light" />
          <span className="ml-2 truncate font-mono text-[11px] text-slate-400">
            {project.slug}.tsx
          </span>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-ink-700">
          {project.image ? (
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-50 to-slate-100 text-slate-400 dark:from-ink-700 dark:to-ink-900">
              <ImageOff size={22} />
              <span className="font-mono text-[11px]">screenshot placeholder</span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-2 flex items-start justify-between gap-3">
            <h3 className="font-display text-base font-semibold text-ink-900 dark:text-cloud-100">
              {project.title}
            </h3>
            <StatusBadge status={project.status} />
          </div>
          <p className="mb-1 font-mono text-[11px] text-slate-400">{project.period}</p>
          <p className="mb-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
            {project.description}
          </p>

          <div className="mt-auto space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-brand-500 hover:text-brand-500 dark:border-white/10 dark:text-slate-300"
              >
                <SiGithub size={14} /> Code
              </a>
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-500 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-600"
                >
                  <ExternalLink size={14} /> Live demo
                </a>
              ) : (
                <span
                  title="Live demo link coming soon"
                  className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-200 px-3 py-2 text-xs font-medium text-slate-300 dark:border-white/10 dark:text-slate-600"
                >
                  <ExternalLink size={14} /> Demo soon
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </RevealOnScroll>
  );
}
