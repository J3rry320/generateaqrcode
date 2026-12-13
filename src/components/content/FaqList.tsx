import React from "react";
import Link from "next/link";
import type { Faq } from "@/content/types";
import { RichText } from "@/components/ui/RichText";

export interface FaqListProps {
  faqs: Faq[];
  title?: string;
  description?: string;
  className?: string;
}

export const FaqList: React.FC<FaqListProps> = ({
  faqs,
  title = "Frequently Asked Questions",
  description,
  className = "",
}) => {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section
      className={`w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start ${className}`}
    >
      <div className="lg:col-span-4 flex flex-col gap-3 lg:sticky lg:top-24">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {description}
          </p>
        )}
        <p className="text-xs text-muted pt-1 leading-relaxed">
          Still curious? Read{" "}
          <Link
            href="/how-it-works"
            className="font-semibold text-fg underline decoration-border hover:decoration-fg underline-offset-4"
          >
            how it works
          </Link>{" "}
          or our{" "}
          <Link
            href="/privacy"
            className="font-semibold text-fg underline decoration-border hover:decoration-fg underline-offset-4"
          >
            privacy promise
          </Link>
          .
        </p>
      </div>

      <div className="lg:col-span-8 flex flex-col gap-3">
        {faqs.map((faq, idx) => (
          <details
            key={idx}
            className="group rounded-2xl bg-surface border border-border px-5 py-4 transition-colors open:border-fg/30"
          >
            <summary className="font-semibold text-sm sm:text-base text-fg cursor-pointer list-none flex items-center justify-between gap-4 select-none">
              <span>{faq.q}</span>
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-full bg-surface-subtle border border-border flex items-center justify-center text-muted group-hover:text-fg shrink-0 transition-transform duration-200 group-open:rotate-45"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <div className="pt-3 pr-8 text-xs sm:text-sm text-muted leading-relaxed">
              <RichText content={faq.a} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};
