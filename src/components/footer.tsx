import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 text-center">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">
          AE
        </span>
        <p className="text-sm font-bold">{profile.name}</p>
        <p className="text-xs uppercase tracking-wide text-muted">
          Senior Flutter Developer
        </p>
        <p className="mt-2 text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
