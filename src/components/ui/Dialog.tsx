"use client";

import React, { useEffect, useRef } from "react";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  mobileSheet?: boolean;
  children: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({
  open,
  onClose,
  title,
  description,
  mobileSheet = true,
  children,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    if (open) {
      if (!el.open) {
        el.showModal();
      }
    } else {
      if (el.open) {
        el.close();
      }
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      className={
        mobileSheet
          ? "fixed inset-0 m-0 sm:m-auto mt-auto bg-transparent p-0 sm:p-4 max-w-full sm:max-w-lg w-full max-h-[92dvh] sm:max-h-[88dvh] backdrop:bg-black/60 backdrop:backdrop-blur-xs outline-none overflow-visible"
          : "fixed inset-0 m-auto bg-transparent p-3 sm:p-4 max-w-lg w-full max-h-[90dvh] backdrop:bg-black/60 backdrop:backdrop-blur-xs outline-none overflow-visible"
      }
    >
      {open && (
        <div
          className={`bg-surface border border-border shadow-2xl text-fg flex flex-col max-h-[92dvh] sm:max-h-[85dvh] overflow-hidden ${
            mobileSheet
              ? "rounded-t-3xl sm:rounded-3xl border-b-0 sm:border-b animate-sheet-up"
              : "rounded-3xl animate-panel-in"
          }`}
        >
          {mobileSheet && (
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-border" />
            </div>
          )}

          <div className="flex items-start justify-between gap-4 px-5 sm:px-6 pt-3 sm:pt-5 pb-3 border-b border-border-subtle shrink-0">
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-fg leading-snug">
                {title}
              </h2>
              {description && (
                <p className="text-xs text-muted leading-relaxed">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 -mr-1 -mt-0.5 rounded-full flex items-center justify-center text-muted hover:text-fg hover:bg-surface-hover transition-colors cursor-pointer shrink-0"
              aria-label="Close dialog"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="overflow-y-auto overscroll-contain px-5 sm:px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-6 flex flex-col gap-4">
            {children}
          </div>
        </div>
      )}
    </dialog>
  );
};
