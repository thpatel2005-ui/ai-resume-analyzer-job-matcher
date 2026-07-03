export default function PageHeader({ eyebrow, title, children }) {
  return (
    <div className="mb-6">
      {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">{eyebrow}</p>}
      <h1 className="text-3xl font-bold text-slate-950 dark:text-white">{title}</h1>
      {children && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500 dark:text-slate-400">{children}</p>}
    </div>
  );
}
