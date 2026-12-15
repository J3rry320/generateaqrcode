import { SITE } from "@/lib/site";
import React from "react";

export const SupportNoticeBar: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 pt-3">
      <div className="px-4 text-center py-2 rounded-2xl bg-surface border border-border text-xs text-muted leading-6">
        <span>
          Facing any issue with a QR code or export? Contact us at{" "}
          <a
            href={`mailto:${SITE.creator.email}`}
            className="font-semibold text-fg underline decoration-border hover:decoration-fg underline-offset-4 transition-colors"
          >
            {SITE.creator.email}
          </a>{" "}
          or via the{" "}
          <a
            href={SITE.creator.contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fg underline decoration-border hover:decoration-fg underline-offset-4 transition-colors"
          >
            {SITE.creator.name} contact form
          </a>
          .
        </span>
      </div>
    </div>
  );
};
