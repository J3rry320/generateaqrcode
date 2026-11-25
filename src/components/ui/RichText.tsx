import React from "react";
import Link from "next/link";

export interface RichTextProps {
  content: string;
  className?: string;
}

/**
 * Renders a safe subset of inline markdown:
 * - **bold text**
 * - `inline code`
 * - [link text](/url)
 * Completely escapes any raw HTML tags to prevent XSS.
 */
export const RichText: React.FC<RichTextProps> = ({ content, className = "" }) => {
  if (!content) return null;

  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = content.split(regex);

  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          const text = part.slice(2, -2);
          return <strong key={i} className="font-semibold text-fg">{text}</strong>;
        }

        if (part.startsWith("`") && part.endsWith("`")) {
          const code = part.slice(1, -1);
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 rounded bg-surface-subtle border border-border-subtle font-mono text-[0.88em] text-fg break-all"
            >
              {code}
            </code>
          );
        }

        const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          const isInternal = href.startsWith("/");
          if (isInternal) {
            return (
              <Link
                key={i}
                href={href}
                className="text-fg underline underline-offset-2 hover:opacity-75 transition-opacity font-medium"
              >
                {label}
              </Link>
            );
          }
          return (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg underline underline-offset-2 hover:opacity-75 transition-opacity font-medium"
            >
              {label}
            </a>
          );
        }

        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </span>
  );
};
