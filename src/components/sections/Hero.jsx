import { motion } from 'framer-motion';
import { ArrowDown, MapPin } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { profile } from '../../data/profile.js';
import Button from '../ui/Button.jsx';
import StatusBadge from '../ui/StatusBadge.jsx';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.15 },
  },
};

const line = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 sm:pt-16"
    >
      <div className="absolute inset-0 -z-10 bg-grid opacity-60" aria-hidden="true" />
      <div
        className="absolute -top-32 right-[-10%] -z-10 h-[520px] w-[520px] rounded-full bg-brand-500/10 blur-3xl dark:bg-brand-500/20"
        aria-hidden="true"
      />

      <div className="container-edge grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-500 dark:border-white/10 dark:bg-ink-800 dark:text-slate-400"
          >
            <MapPin size={12} />
            {profile.location}
            <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="flex items-center gap-1.5 text-signal-dim dark:text-signal-light">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-light" /> open to roles
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-ink-900 dark:text-cloud-100 sm:text-5xl lg:text-[3.4rem]"
          >
            Hi, I&apos;m {profile.name.split(' ')[0]} —
            <br />
            I build <span className="text-brand-500">React interfaces</span>
            <br />
            that are built to be tested.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-base text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            {profile.role} based in {profile.location}, with a parallel background in QA
            automation. I care about interfaces that hold up under real use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button as="a" href="#projects" variant="primary">
              View my work <ArrowDown size={15} />
            </Button>
            <Button as="a" href="#contact" variant="outline">
              Get in touch
            </Button>
            <a
              href="https://github.com/maii-assad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-brand-500 hover:text-brand-500 dark:border-white/10 dark:text-slate-400"
            >
              <SiGithub size={17} />
            </a>
            <a
              href="https://linkedin.com/in/mai-asaad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-brand-500 hover:text-brand-500 dark:border-white/10 dark:text-slate-400"
            >
              <FaLinkedin size={17} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-ink-800"
        >
          <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-ink-700">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal-light" />
            <span className="ml-3 font-mono text-xs text-slate-400">profile.js</span>
          </div>
          <motion.pre
            variants={container}
            initial="hidden"
            animate="show"
            className="overflow-x-auto p-6 font-mono text-[13px] leading-7 text-slate-700 dark:text-slate-300 sm:text-sm"
          >
            {profile.taglineLines.map((textLine, i) => (
              <motion.div key={i} variants={line}>
                <code>{textLine}</code>
              </motion.div>
            ))}
            <motion.span variants={line} className="inline-block h-4 w-2 animate-blink bg-brand-500 align-middle" />
          </motion.pre>
          <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-white/10 dark:bg-ink-700">
            <StatusBadge status="Tests passing" />
            <span className="font-mono text-[11px] text-slate-400">UTF-8 · JavaScript</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
