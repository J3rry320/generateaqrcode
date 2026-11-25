import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", icon, children, className = "", disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none rounded-xl cursor-pointer select-none";

    const variantStyles = {
      primary:
        "bg-primary text-primary-fg hover:bg-primary-hover active:opacity-95 shadow-xs font-semibold",
      secondary:
        "bg-surface-subtle text-fg hover:bg-surface-hover active:bg-surface-hover border border-border-subtle",
      outline:
        "border border-border bg-transparent text-fg hover:bg-surface-hover active:bg-surface-hover",
      ghost:
        "bg-transparent text-muted hover:text-fg hover:bg-surface-hover active:bg-surface-hover",
      danger:
        "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
    };

    const sizeStyles = {
      sm: "text-xs px-3 py-2 gap-1.5 min-h-[36px]",
      md: "text-sm px-4 py-2.5 gap-2 min-h-[42px]",
      lg: "text-base px-6 py-3.5 gap-2.5 font-semibold min-h-[48px]",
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
