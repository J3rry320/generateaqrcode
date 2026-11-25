import React from "react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageIntroProps {
  breadcrumbs?: BreadcrumbItem[];
  title: string;
  lede?: string;
  className?: string;
}

export const PageIntro: React.FC<PageIntroProps> = ({
  breadcrumbs,
  title,
  lede,
  className = "",
}) => {
  return (
    <div className={`w-full max-w-4xl mx-auto flex flex-col items-center text-center pt-8 pb-6 px-4 ${className}`}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="text-xs text-muted flex items-center gap-2 mb-4">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={idx}>
                {crumb.href && !isLast ? (
                  <Link href={crumb.href} className="hover:text-fg transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={isLast ? "text-fg font-medium" : ""}>
                    {crumb.label}
                  </span>
                )}
                {!isLast && <span>/</span>}
              </React.Fragment>
            );
          })}
        </nav>
      )}

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-fg max-w-3xl leading-tight text-balance">
        {title}
      </h1>

      {lede && (
        <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
          {lede}
        </p>
      )}
    </div>
  );
};
