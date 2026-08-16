function BrandLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 via-primary-600 to-accent-500 shadow-[0_12px_28px_rgba(37,99,235,0.28)]">
        <span className="absolute h-7 w-7 rounded-full border-2 border-white/70" />
        <span className="absolute h-3 w-3 rounded-full bg-white" />
        <span className="absolute bottom-2 right-2 h-2 w-2 rounded-full bg-accent-100" />
      </div>
      {!compact && <div>
        <p className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">Imbiyow Technology</p>
        <p className="-mt-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-600">Learn. Build. Grow.</p>
      </div>}
    </div>
  );
}

export default BrandLogo;
