import React from "react";

export interface AccordionProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  title,
  description,
  icon,
  defaultOpen = false,
  children,
  className = "",
}) => {
  return (
    <details
      open={defaultOpen}
      className={`group border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#181818] overflow-hidden transition-all duration-200 ${className}`}
    >
      <summary className="flex items-center justify-between p-4 cursor-pointer select-none list-none outline-none focus-visible:bg-neutral-50 dark:focus-visible:bg-[#202020] hover:bg-neutral-50/80 dark:hover:bg-[#202020] transition-colors">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-[#242424] flex items-center justify-center text-neutral-700 dark:text-neutral-300 shrink-0">
              {icon}
            </div>
          )}
          <div className="flex flex-col text-left">
            <span className="text-sm font-semibold text-[#141414] dark:text-[#f7f7f6]">
              {title}
            </span>
            {description && (
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {description}
              </span>
            )}
          </div>
        </div>
        <div className="w-5 h-5 flex items-center justify-center text-neutral-400 dark:text-neutral-500 group-open:rotate-180 transition-transform duration-200">
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </summary>
      <div className="p-4 pt-1 border-t border-neutral-100 dark:border-neutral-800 flex flex-col gap-4">
        {children}
      </div>
    </details>
  );
};
