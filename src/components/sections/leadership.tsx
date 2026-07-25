import { Award, TrendingUp, Users2 } from "lucide-react";
import { leadership } from "@/lib/data";

export function Leadership() {
  return (
    <section id="leadership" className="bg-surface-muted/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent">
            Mentorship & Ownership
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Leadership & Impact
          </h2>
          <p className="mt-4 text-muted">{leadership.intro}</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {leadership.roles.map((role) => (
            <div
              key={role.org}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                <Users2 size={12} />
                {role.tag}
              </span>
              <p className="mt-4 text-sm font-semibold text-muted">{role.org}</p>
              <h3 className="mt-1 text-lg font-bold">{role.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {role.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-surface p-8">
          <div className="flex items-center gap-2">
            <Award size={18} className="text-accent" />
            <p className="font-bold">Measurable Impact</p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {leadership.highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-2 rounded-xl bg-surface-muted px-4 py-3 text-sm"
              >
                <TrendingUp size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                <span className="text-muted">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
