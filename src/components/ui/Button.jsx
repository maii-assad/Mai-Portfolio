import { forwardRef } from 'react';

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium text-sm transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none';

const variants = {
  primary:
    'bg-brand-500 text-white px-5 py-2.5 hover:bg-brand-600 shadow-sm shadow-brand-500/20 hover:shadow-md hover:-translate-y-0.5',
  outline:
    'border border-slate-300 dark:border-white/15 px-5 py-2.5 hover:border-brand-500 hover:text-brand-500 dark:hover:border-brand-400 dark:hover:text-brand-400',
  ghost: 'px-4 py-2 hover:bg-slate-100 dark:hover:bg-white/5',
};

const Button = forwardRef(function Button(
  { as: Comp = 'button', variant = 'primary', className = '', children, ...props },
  ref
) {
  return (
    <Comp ref={ref} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Comp>
  );
});

export default Button;
