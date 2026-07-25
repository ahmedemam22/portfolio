import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent">
            Career Path
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Key Professional Experience
          </h2>
        </div>

        <ol className="mt-14 space-y-10 border-l border-border pl-8">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span className="absolute -left-[calc(2rem+5px)] top-1.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-accent ring-4 ring-accent/15" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold">{job.company}</h3>
                <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {job.period}
                </span>
              </div>
              <p className="text-sm font-semibold text-accent">{job.role}</p>
              <ul className="mt-3 space-y-1.5">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
