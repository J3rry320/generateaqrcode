import React from "react";

export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  errorText?: string;
}

export const Field = React.forwardRef<HTMLInputElement, FieldProps>(
  ({ label, helperText, errorText, id, required, className = "", ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-neutral-800 dark:text-neutral-200 flex items-center justify-between"
        >
          <span>
            {label}
            {required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
          </span>
        </label>
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={!!errorText}
          aria-describedby={errorText ? errorId : helperText ? helperId : undefined}
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-colors
            bg-white dark:bg-[#181818]
            text-[#141414] dark:text-[#f7f7f6]
            placeholder:text-neutral-400 dark:placeholder:text-neutral-500
            focus:outline-none focus:ring-1 focus:ring-[#141414] dark:focus:ring-[#f7f7f6] focus:border-[#141414] dark:focus:border-[#f7f7f6]
            ${
              errorText
                ? "border-red-500 focus:ring-red-500"
                : "border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600"
            }
            ${className}`}
          {...props}
        />
        {errorText && (
          <p id={errorId} className="text-xs font-medium text-red-600 dark:text-red-400">
            {errorText}
          </p>
        )}
        {!errorText && helperText && (
          <p id={helperId} className="text-xs text-neutral-500 dark:text-neutral-400">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Field.displayName = "Field";

export interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  helperText?: string;
  errorText?: string;
}

export const TextAreaField = React.forwardRef<HTMLTextAreaElement, TextAreaFieldProps>(
  ({ label, helperText, errorText, id, required, className = "", rows = 3, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-neutral-800 dark:text-neutral-200"
        >
          {label}
          {required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
        </label>
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          required={required}
          aria-invalid={!!errorText}
          aria-describedby={errorText ? errorId : helperText ? helperId : undefined}
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-colors resize-y
            bg-white dark:bg-[#181818]
            text-[#141414] dark:text-[#f7f7f6]
            placeholder:text-neutral-400 dark:placeholder:text-neutral-500
            focus:outline-none focus:ring-1 focus:ring-[#141414] dark:focus:ring-[#f7f7f6] focus:border-[#141414] dark:focus:border-[#f7f7f6]
            ${
              errorText
                ? "border-red-500 focus:ring-red-500"
                : "border-neutral-300 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-600"
            }
            ${className}`}
          {...props}
        />
        {errorText && (
          <p id={errorId} className="text-xs font-medium text-red-600 dark:text-red-400">
            {errorText}
          </p>
        )}
        {!errorText && helperText && (
          <p id={helperId} className="text-xs text-neutral-500 dark:text-neutral-400">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

TextAreaField.displayName = "TextAreaField";
