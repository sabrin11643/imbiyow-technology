import clsx from 'clsx';

const variantStyles = {
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-200',
  approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-200',
  rejected: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200',
  category: 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-200'
};

function Badge({ children, variant = 'category', className }) {
  return (
    <span className={clsx('inline-flex rounded-full px-3 py-1 text-sm font-medium', variantStyles[variant], className)}>
      {children}
    </span>
  );
}

export default Badge;
