import React from "react";
import Link from "next/link";

export interface RichTextProps {
  content: string;
  className?: string;
}

/**
 * Renders a safe subset of inline markdown:
 * - **bold text**
 * - [link text](/url)
 * Completely escapes any raw HTML tags to prevent XSS.
 */
export const RichText: React.FC<RichTextProps> = ({ content, className = "" }) => {
  if (!content) return null;

  // Regex to match **bold** or [text](url)
  const regex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = content.split(regex);

  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          const text = part.slice(2, -2);
          return <strong key={i} className="font-semibold text-[#141414] dark:text-[#f7f7f6]">{text}</strong>;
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
                className="text-[#141414] dark:text-[#f7f7f6] underline underline-offset-2 hover:opacity-75 transition-opacity font-medium"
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
              className="text-[#141414] dark:text-[#f7f7f6] underline underline-offset-2 hover:opacity-75 transition-opacity font-medium"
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
