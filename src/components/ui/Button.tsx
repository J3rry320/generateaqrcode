import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", icon, children, className = "", disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] dark:focus-visible:outline-[#f7f7f6] disabled:opacity-50 disabled:pointer-events-none rounded-xl cursor-pointer select-none";

    const variantStyles = {
      primary:
        "bg-[#141414] text-[#fafaf9] hover:bg-[#262626] active:bg-[#000000] dark:bg-[#f7f7f6] dark:text-[#121212] dark:hover:bg-[#e5e5e3] dark:active:bg-[#ffffff] shadow-sm",
      secondary:
        "bg-neutral-100 text-[#141414] hover:bg-neutral-200 active:bg-neutral-300 dark:bg-[#202020] dark:text-[#f7f7f6] dark:hover:bg-[#2a2a2a]",
      outline:
        "border border-neutral-300 bg-transparent text-neutral-800 hover:bg-neutral-100 active:bg-neutral-200 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-[#1f1f1f]",
      ghost:
        "bg-transparent text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-[#1f1f1f]",
      danger:
        "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
    };

    const sizeStyles = {
      sm: "text-xs px-3 py-1.5 gap-1.5",
      md: "text-sm px-4 py-2.5 gap-2",
      lg: "text-base px-6 py-3.5 gap-2.5 font-semibold",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
