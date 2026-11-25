"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getSavedQrCodes,
  deleteSavedQrCode,
  renameSavedQrCode,
  toggleBookmarkQrCode,
  clearSavedQrCodes,
  loadSavedItemIntoDraft,
  SAVED_CODES_EVENT,
  type SavedQrItem,
} from "@/lib/qr/saved-codes";
import { encodeQr } from "@/lib/qr/encode";
import { buildScene, type Scene } from "@/lib/qr/scene";
import { renderSvg } from "@/lib/qr/render-svg";
import { renderSceneToCanvas } from "@/lib/qr/render-canvas";
import { ALL_TYPES } from "./types-meta";
import { Button } from "@/components/ui/Button";

function renderItemSvg(item: SavedQrItem): { svg: string; scene: Scene | null } {
  try {
    const { matrix } = encodeQr(item.payload, item.style.ecc);
    const scene = buildScene(matrix, item.style);
    const svg = renderSvg(scene, { xmlDeclaration: false });
    return { svg, scene };
  } catch {
    return { svg: "", scene: null };
  }
}

function formatRelativeTime(timestamp: number): string {
  const diffSec = Math.round((Date.now() - timestamp) / 1000);
  if (diffSec < 60) return "Just now";
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.round(diffHr / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Date(timestamp).toLocaleDateString();
}

export const SavedCodesView: React.FC = () => {
  const router = useRouter();
  const [items, setItems] = useState<SavedQrItem[]>(() => getSavedQrCodes());
  const [filter, setFilter] = useState<"all" | "saved">("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState<string>("");

  useEffect(() => {
    const refresh = () => setItems(getSavedQrCodes());
    window.addEventListener(SAVED_CODES_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(SAVED_CODES_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (filter === "saved") {
      return items.filter((i) => i.saved);
    }
    return items;
  }, [items, filter]);

  const savedCount = useMemo(() => items.filter((i) => i.saved).length, [items]);

  const handleOpenInEditor = (item: SavedQrItem) => {
    loadSavedItemIntoDraft(item);
    router.push("/?level=studio");
  };

  const handleOpenInQuick = (item: SavedQrItem) => {
    loadSavedItemIntoDraft(item);
    router.push("/");
  };

  const handleDelete = (id: string) => {
    setItems(deleteSavedQrCode(id));
  };

  const handleToggleBookmark = (id: string) => {
    setItems(toggleBookmarkQrCode(id));
  };

  const handleStartRename = (item: SavedQrItem) => {
    setEditingId(item.id);
    setEditingName(item.name);
  };

  const handleCommitRename = (id: string) => {
    if (editingName.trim()) {
      setItems(renameSavedQrCode(id, editingName));
    }
    setEditingId(null);
  };

  const handleClearAll = () => {
    clearSavedQrCodes();
    setItems([]);
  };

  const handleDownloadSvg = (item: SavedQrItem, scene: Scene | null) => {
    if (!scene) return;
    const svgStr = renderSvg(scene, { xmlDeclaration: true });
    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `qrcode-${item.type}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = async (item: SavedQrItem, scene: Scene | null) => {
    if (!scene) return;
    try {
      const { toBlob } = await renderSceneToCanvas(scene, { pixelSize: 1024 });
      const blob = await toBlob("image/png");
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `qrcode-${item.type}-1024px.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 min-w-0">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-fg">
            Saved &amp; Recent QR Codes
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-surface-subtle border border-border text-muted">
            {items.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <>
              <div className="inline-flex items-center p-0.5 bg-surface-subtle border border-border rounded-xl text-xs">
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                    filter === "all"
                      ? "bg-surface text-fg font-semibold shadow-2xs"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  All ({items.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter("saved")}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                    filter === "saved"
                      ? "bg-surface text-fg font-semibold shadow-2xs"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  Saved ({savedCount})
                </button>
              </div>

              <button
                type="button"
                onClick={handleClearAll}
                className="px-3 py-1.5 rounded-xl border border-border text-xs font-medium text-muted hover:text-red-600 dark:hover:text-red-400 hover:bg-surface-hover transition-colors cursor-pointer"
              >
                Clear All
              </button>
            </>
          )}

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-fg hover:bg-primary-hover text-xs font-semibold transition-colors shadow-xs"
          >
            <span>+ New QR</span>
          </Link>
        </div>
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 ? (
        <div className="p-12 rounded-2xl border border-dashed border-border bg-surface text-center flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-subtle border border-border flex items-center justify-center text-muted">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-fg">
            {filter === "saved"
              ? "No bookmarked QR codes yet"
              : "No saved or recent QR codes in browser storage"}
          </p>
          <p className="text-xs text-muted max-w-md">
            Codes you save or download are stored locally in your browser so you can reload, edit, or re-export them anytime.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <Link
              href="/"
              className="px-4 py-2 rounded-xl bg-primary text-primary-fg text-xs font-semibold hover:bg-primary-hover transition-colors"
            >
              Open Generator
            </Link>
            <Link
              href="/?level=studio"
              className="px-4 py-2 rounded-xl border border-border bg-surface text-fg text-xs font-semibold hover:bg-surface-hover transition-colors"
            >
              Open Pro Editor
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const typeMeta = ALL_TYPES.find((t) => t.type === item.type);
            const { svg, scene } = renderItemSvg(item);
            const isEditing = editingId === item.id;

            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-surface border border-border shadow-xs flex flex-col justify-between gap-4 hover:border-muted/60 transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  {/* Miniature QR Preview */}
                  <button
                    type="button"
                    onClick={() => handleOpenInEditor(item)}
                    title="Open in Editor"
                    className="w-20 h-20 rounded-xl border border-border bg-white p-1.5 shrink-0 flex items-center justify-center overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform"
                  >
                    {svg ? (
                      <div
                        className="w-full h-full flex items-center justify-center"
                        dangerouslySetInnerHTML={{ __html: svg }}
                      />
                    ) : (
                      <span className="text-[10px] text-muted">QR</span>
                    )}
                  </button>

                  {/* Metadata */}
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface-subtle border border-border text-[11px] font-semibold text-fg">
                        {typeMeta?.shortLabel || item.type}
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleToggleBookmark(item.id)}
                          aria-label={item.saved ? "Remove bookmark" : "Bookmark QR code"}
                          title={item.saved ? "Saved" : "Save to bookmarks"}
                          className={`p-1 rounded-lg transition-colors cursor-pointer ${
                            item.saved
                              ? "text-fg"
                              : "text-muted/50 hover:text-fg"
                          }`}
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill={item.saved ? "currentColor" : "none"}
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label="Delete saved QR code"
                          title="Delete"
                          className="p-1 rounded-lg text-muted hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {isEditing ? (
                      <div className="flex items-center gap-1 mt-0.5">
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleCommitRename(item.id);
                            if (e.key === "Escape") setEditingId(null);
                          }}
                          onBlur={() => handleCommitRename(item.id)}
                          autoFocus
                          className="w-full px-2 py-0.5 text-xs font-semibold rounded border border-border bg-surface text-fg focus:outline-none focus:ring-1 focus:ring-ring"
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleStartRename(item)}
                        title="Click to rename"
                        className="text-left font-bold text-sm text-fg truncate hover:underline underline-offset-2 cursor-pointer"
                      >
                        {item.name}
                      </button>
                    )}

                    <p className="text-[11px] text-muted font-mono truncate">
                      {item.payload.replace(/\r?\n/g, " ")}
                    </p>

                    <span className="text-[10px] text-muted">
                      {formatRelativeTime(item.updatedAt)}
                    </span>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="flex items-center gap-1.5 pt-3 border-t border-border-subtle">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleOpenInEditor(item)}
                    className="flex-1"
                  >
                    Pro Editor
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleOpenInQuick(item)}
                  >
                    Generate
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadPng(item, scene)}
                    title="Download PNG"
                  >
                    PNG
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadSvg(item, scene)}
                    title="Download SVG"
                  >
                    SVG
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
