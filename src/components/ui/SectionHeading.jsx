import { motion } from 'framer-motion';

export default function SectionHeading({ fileName, title, description }) {
  return (
    <div className="mb-12 sm:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mb-4 inline-flex items-center gap-2 rounded-t-md border border-b-0 border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-500 dark:border-white/10 dark:bg-ink-800 dark:text-slate-400"
      >
        <span className="h-2 w-2 rounded-full bg-brand-500" />
        {fileName}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="text-3xl font-semibold tracking-tight text-ink-900 dark:text-cloud-100 sm:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-3 max-w-2xl text-slate-500 dark:text-slate-400"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
