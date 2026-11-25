import React from "react";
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
    <section className={`w-full max-w-3xl mx-auto flex flex-col gap-6 ${className}`}>
      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl font-bold tracking-tight text-fg">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-muted">
            {description}
          </p>
        )}
      </div>

      <div className="flex flex-col divide-y divide-border border-y border-border">
        {faqs.map((faq, idx) => (
          <details
            key={idx}
            className="group py-4 transition-colors"
          >
            <summary className="font-semibold text-base text-fg cursor-pointer list-none flex items-center justify-between select-none">
              <span>{faq.q}</span>
              <span className="text-muted group-open:rotate-180 transition-transform duration-200 ml-4 shrink-0">
                ↓
              </span>
            </summary>
            <div className="pt-3 text-sm text-muted leading-relaxed">
              <RichText content={faq.a} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};
