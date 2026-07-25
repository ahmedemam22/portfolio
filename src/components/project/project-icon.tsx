function initials(name: string) {
  return name
    .replace(/\|.*/, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function ProjectIcon({ name }: { name: string }) {
  return (
    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-lg font-extrabold text-accent ring-1 ring-border">
      {initials(name)}
    </span>
  );
}
