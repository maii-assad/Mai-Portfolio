import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import Button from '../ui/Button.jsx';
import { useScrollSpy } from '../../hooks/useScrollSpy.js';
import { profile } from '../../data/profile.js';

const NAV_ITEMS = [
  { id: 'about', label: 'About', file: 'about.md' },
  { id: 'skills', label: 'Skills', file: 'skills.json' },
  { id: 'experience', label: 'Experience', file: 'experience.ts' },
  { id: 'projects', label: 'Projects', file: 'projects/' },
  { id: 'certificates', label: 'Certificates', file: 'certs.yaml' },
  { id: 'contact', label: 'Contact', file: 'contact.ts' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(NAV_ITEMS.map((i) => i.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-white/10 dark:bg-ink-900/85'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="container-edge flex h-16 items-center justify-between">
        <a
          href="#home"
          className="font-mono text-sm font-semibold tracking-tight text-ink-900 dark:text-cloud-100"
        >
          <span className="text-brand-500">&lt;</span>
          {profile.name.split(' ')[0]}
          <span className="text-brand-500">/&gt;</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[13px] transition-colors ${
                  isActive
                    ? 'text-brand-500'
                    : 'text-slate-500 hover:text-ink-900 dark:text-slate-400 dark:hover:text-cloud-100'
                }`}
              >
                {item.file}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-2 right-2 h-0.5 rounded-full bg-brand-500"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button as="a" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" variant="primary">
            <Download size={15} /> Resume
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-ink-900 dark:border-white/10 dark:text-cloud-100"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-white/10 dark:bg-ink-900 lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-edge flex flex-col py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-3 font-mono text-sm text-slate-600 hover:text-brand-500 dark:text-slate-300"
                >
                  {item.file} <span className="text-slate-400">— {item.label}</span>
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white"
              >
                <Download size={15} /> Download Resume
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
