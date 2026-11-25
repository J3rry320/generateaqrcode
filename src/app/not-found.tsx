import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 gap-6">
      <div className="w-16 h-16 rounded-3xl bg-surface-subtle text-fg flex items-center justify-center font-bold text-2xl border border-border">
        404
      </div>
      <div className="flex flex-col gap-2 max-w-md">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-fg">
          Page Not Found
        </h1>
        <p className="text-sm text-muted">
          The page you are looking for doesn&apos;t exist or has been moved. You can return to our free generator or browse our guides.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Link href="/">
          <Button variant="primary">
            Back to Generator
          </Button>
        </Link>
        <Link href="/guides">
          <Button variant="outline">
            Browse Guides
          </Button>
        </Link>
      </div>
    </div>
  );
}
