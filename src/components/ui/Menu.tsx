"use client";

import React, { useState, useRef, useEffect, useId } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";

export interface MenuItem {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  destructive?: boolean;
  section?: string;
}

export interface MenuProps {
  trigger: (props: { isOpen: boolean; toggle: () => void }) => React.ReactNode;
  items: MenuItem[];
  align?: "left" | "right";
  className?: string;
}

export const Menu: React.FC<MenuProps> = ({
  trigger,
  items,
  align = "right",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ top: number; left?: number; right?: number } | null>(null);
  const menuId = useId();

  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen || !containerRef.current) return;

    const updateCoords = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (align === "right") {
        setCoords({
          top: rect.bottom + 6,
          right: Math.max(8, window.innerWidth - rect.right),
        });
      } else {
        setCoords({
          top: rect.bottom + 6,
          left: Math.max(8, rect.left),
        });
      }
    };

    updateCoords();

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        containerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      close();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      }
    };

    const handleScrollOrResize = () => {
      updateCoords();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isOpen, align]);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      {trigger({ isOpen, toggle })}

      {isOpen &&
        coords &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-orientation="vertical"
            style={{
              position: "fixed",
              top: `${coords.top}px`,
              ...(coords.right !== undefined
                ? { right: `${coords.right}px` }
                : { left: `${coords.left}px` }),
            }}
            className="z-50 min-w-[13.5rem] max-h-[75vh] overflow-y-auto py-1.5 bg-surface border border-border rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-100"
          >
            {items.map((item, idx) => {
              const prevSection = idx > 0 ? items[idx - 1].section : undefined;
              const showSection = item.section && item.section !== prevSection;
              const itemClasses = `w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-left font-medium transition-colors cursor-pointer select-none ${
                item.destructive
                  ? "text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                  : "text-fg hover:bg-surface-hover"
              }`;

              return (
                <React.Fragment key={item.id}>
                  {showSection && (
                    <div
                      className={`px-3.5 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-subtle ${
                        idx > 0 ? "mt-1 border-t border-border-subtle" : ""
                      }`}
                    >
                      {item.section}
                    </div>
                  )}

                  {item.href ? (
                    <Link
                      href={item.href}
                      role="menuitem"
                      onClick={() => {
                        item.onClick?.();
                        close();
                      }}
                      className={itemClasses}
                    >
                      {item.icon && (
                        <span className="shrink-0 text-muted">{item.icon}</span>
                      )}
                      <span>{item.label}</span>
                    </Link>
                  ) : (
                    <button
                      role="menuitem"
                      type="button"
                      onClick={() => {
                        item.onClick?.();
                        close();
                      }}
                      className={itemClasses}
                    >
                      {item.icon && (
                        <span className="shrink-0 text-muted">{item.icon}</span>
                      )}
                      <span>{item.label}</span>
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
};
