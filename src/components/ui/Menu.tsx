"use client";

import React, { useState, useRef, useEffect, useLayoutEffect, useId, useCallback } from "react";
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
  placement?: "auto" | "top" | "bottom";
  className?: string;
}

const VIEWPORT_PADDING = 8;
const MENU_GAP = 6;

export const Menu: React.FC<MenuProps> = ({
  trigger,
  items,
  align = "right",
  placement = "auto",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{
    top: number;
    left: number;
    ready: boolean;
  } | null>(null);
  const menuId = useId();

  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  const computeCoords = useCallback(
    (menuRect?: DOMRect) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const menuWidth = menuRect?.width ?? 216;
      const menuHeight = menuRect?.height ?? 240;

      // Horizontal clamping strictly within viewport bounds
      let left = align === "right" ? rect.right - menuWidth : rect.left;
      const maxLeft = Math.max(VIEWPORT_PADDING, vw - menuWidth - VIEWPORT_PADDING);
      left = Math.min(Math.max(VIEWPORT_PADDING, left), maxLeft);

      // Vertical placement with automatic upward flip when near bottom edge
      const spaceBelow = vh - rect.bottom - VIEWPORT_PADDING - MENU_GAP;
      const spaceAbove = rect.top - VIEWPORT_PADDING - MENU_GAP;
      const shouldPlaceTop =
        placement === "top" ||
        (placement === "auto" && spaceBelow < menuHeight && spaceAbove > spaceBelow);

      let top: number;
      if (shouldPlaceTop) {
        top = Math.max(VIEWPORT_PADDING, rect.top - menuHeight - MENU_GAP);
      } else {
        top = Math.min(
          Math.max(VIEWPORT_PADDING, rect.bottom + MENU_GAP),
          Math.max(VIEWPORT_PADDING, vh - menuHeight - VIEWPORT_PADDING)
        );
      }

      setCoords({ top, left, ready: Boolean(menuRect) });
    },
    [align, placement]
  );

  // Measure actual rendered dimensions once portal mounts so clamping is exact
  useLayoutEffect(() => {
    if (!isOpen) return;
    const menuEl = menuRef.current;
    computeCoords(menuEl?.getBoundingClientRect());
  }, [isOpen, computeCoords]);

  useEffect(() => {
    if (!isOpen) return;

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
      computeCoords(menuRef.current?.getBoundingClientRect());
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
  }, [isOpen, computeCoords]);

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      {trigger({ isOpen, toggle })}

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-orientation="vertical"
            style={{
              position: "fixed",
              top: `${coords?.top ?? 0}px`,
              left: `${coords?.left ?? 0}px`,
              visibility: coords?.ready ? "visible" : "hidden",
            }}
            className="z-50 min-w-[13.5rem] max-w-[calc(100vw-16px)] max-h-[75dvh] overflow-y-auto py-1.5 bg-surface border border-border rounded-2xl shadow-2xl"
          >
            {items.map((item, idx) => {
              const prevSection = idx > 0 ? items[idx - 1].section : undefined;
              const showSection = item.section && item.section !== prevSection;
              const itemClasses = `w-full min-h-[40px] flex items-center gap-2.5 px-3.5 py-2 text-sm text-left font-medium transition-colors cursor-pointer select-none ${
                item.destructive
                  ? "text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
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
