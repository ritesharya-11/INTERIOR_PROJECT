export default function AdminPageHeader({ eyebrow = 'Studio CMS', title, description, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#1E1B18]/15">
      <div className="space-y-1.5 min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8924A]">
          {eyebrow}
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-normal tracking-tight text-[#1E1B18] leading-none">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-[#5C534A] leading-relaxed max-w-2xl pt-0.5">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
}
