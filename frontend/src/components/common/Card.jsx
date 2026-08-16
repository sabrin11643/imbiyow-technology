import clsx from 'clsx';

function Card({ title, subtitle, children, className }) {
  return (
    <div className={clsx('glass rounded-[28px] border border-white/30 p-6 shadow-glow transition hover:-translate-y-1 hover:shadow-xl', className)}>
      {(title || subtitle) && (
        <div className="mb-5 space-y-2">
          {title && <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>}
          {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}

export default Card;
