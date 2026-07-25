import { Code2, Layers, Users } from "lucide-react";
import { aboutFeatures, profile } from "@/lib/data";

const icons = [Layers, Users, Code2];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent">
            Engineering Philosophy
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            About Me
          </h2>
          <p className="mt-4 text-lg font-medium text-muted">
            Bridging diverse mobile products and scalable architecture
          </p>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-muted">
          I&apos;m {profile.name}, a Senior Software Engineer with 6+ years building
          Flutter applications end-to-end &mdash; from native Android roots to
          leading cross-platform products across fintech, education, and
          entertainment. I care about architecture that survives contact with
          production: testable, performant, and built to scale. As Acting Team
          Lead, I focus on making the whole team&apos;s output better, not just
          my own.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {aboutFeatures.map((feature, i) => {
            const Icon = icons[i];
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={20} />
                </span>
                <p className="mt-4 font-bold">{feature.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
