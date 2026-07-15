import React from "react";
import Link from "next/link";
import { Layers } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-muted/30 py-8 text-sm">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground">
              <Layers className="h-3 w-3" />
            </div>
            <span className="font-semibold">NextJS Starter Template</span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              GitHub
            </Link>
            <Link href="https://ui.shadcn.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              Shadcn UI
            </Link>
            <Link href="https://framer.com/motion" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              Framer Motion
            </Link>
            <Link href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              Tailwind CSS
            </Link>
          </div>
        </div>

        <hr className="my-6 border-border/40" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-muted-foreground text-xs">
          <p>© {currentYear} NextJS Starter. All rights reserved.</p>
          <p>
            Built for developers by developers. Under MIT License.
          </p>
        </div>
      </div>
    </footer>
  );
}
