import { BreadcrumbItem, Breadcrumbs } from './Breadcrumbs';

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description?: string;
}

/**
 * Shared editorial page header carrying the subtle pink-to-yellow gradient
 * brand backbone consistently across every inner page while keeping
 * deep charcoal text highly legible (WCAG AA+).
 */
export function PageHeader({ breadcrumbs, eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="cft-brand-gradient-soft border-b border-[var(--clr-border)] relative">
      <div className="h-1 cft-brand-gradient" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} />
        <p className="text-xs font-semibold tracking-wide text-[var(--clr-text)] flex items-center gap-2">
          <span className="inline-block w-4 h-1 rounded-full bg-[var(--clr-primary)]" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-2.5 text-3xl sm:text-4xl font-display font-bold text-[var(--clr-text)] max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3.5 text-base sm:text-lg text-[var(--clr-muted)] leading-relaxed max-w-2xl">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
