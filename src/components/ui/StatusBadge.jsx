const styles = {
  'Tests passing': 'bg-signal/10 text-signal-dim dark:text-signal-light border-signal/30',
  Live: 'bg-signal/10 text-signal-dim dark:text-signal-light border-signal/30',
  Stable: 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400 border-brand-500/30',
  'In progress': 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border-amber-500/30',
  Archived: 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400 border-slate-300/50 dark:border-white/10',
};

export default function StatusBadge({ status }) {
  const style = styles[status] || styles.Stable;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${style}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
