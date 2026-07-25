"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/data";
import { withBasePath } from "@/lib/base-path";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#top" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">
            AE
          </span>
          <span className="text-sm font-bold tracking-tight">{profile.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={withBasePath(profile.cvHref)}
            download
            className="hidden items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-foreground shadow-sm ring-1 ring-border transition hover:ring-accent sm:flex"
          >
            Download CV
            <Download size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
