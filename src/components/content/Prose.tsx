import React from "react";

export interface ProseProps {
  children: React.ReactNode;
  className?: string;
}

export const Prose: React.FC<ProseProps> = ({ children, className = "" }) => {
  return (
    <div
      className={`w-full max-w-3xl mx-auto flex flex-col gap-8 text-fg leading-relaxed ${className}`}
    >
      {children}
    </div>
  );
};
