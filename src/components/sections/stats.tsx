import { stats } from "@/lib/data";

export function Stats() {
  return (
    <section className="border-y border-border bg-surface-muted/50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-none px-6 py-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.title} className="px-4 text-center sm:text-left">
            <p className="text-base font-bold">{stat.title}</p>
            <p className="mt-1 text-sm text-muted">{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
