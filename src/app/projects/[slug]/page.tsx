import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, Layers } from "lucide-react";
import { projects } from "@/lib/data";
import { ProjectIcon } from "@/components/project/project-icon";
import { GitHubIcon } from "@/components/icons/github-icon";
import { WalkthroughPlayer } from "@/components/project/walkthrough-player";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const overview = project.overview ?? project.description;

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-accent"
      >
        <ArrowLeft size={16} />
        Return to Portfolio
      </Link>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-border bg-surface p-8">
        <div className="flex items-center gap-5">
          <ProjectIcon name={project.name} />
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">{project.name}</h1>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Case Study
            </p>
          </div>
        </div>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-surface-muted px-5 py-2.5 text-sm font-semibold ring-1 ring-border transition hover:ring-accent"
          >
            <GitHubIcon size={16} />
            GitHub
          </a>
        )}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-border bg-surface p-8">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Code2 size={18} className="text-accent" />
              Overview
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{overview}</p>
          </section>

          {project.capabilities && project.capabilities.length > 0 && (
            <section className="rounded-2xl border border-border bg-surface p-8">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <CheckCircle2 size={18} className="text-accent" />
                Core Capabilities
              </h2>
              <ul className="mt-4 space-y-3">
                {project.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.architecture && (
            <section className="rounded-2xl border border-border bg-surface p-8">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Layers size={18} className="text-accent" />
                Architecture
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{project.architecture}</p>
            </section>
          )}
        </div>

        <div className="space-y-6">
          {project.walkthroughs && project.walkthroughs.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-6">
              <WalkthroughPlayer walkthroughs={project.walkthroughs} />
            </div>
          )}

          {project.links && project.links.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Get The App
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl bg-surface-muted px-4 py-3 text-sm font-semibold text-foreground ring-1 ring-border transition hover:ring-accent"
                  >
                    {link.label}
                    <ArrowUpRight size={14} className="text-accent" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Technologies Employed
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-muted px-3 py-1.5 text-xs font-semibold text-foreground ring-1 ring-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
