"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";
import { withBasePath } from "@/lib/base-path";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 pb-24 sm:pt-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-surface-muted px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent ring-1 ring-border">
            <Sparkles size={12} />
            {profile.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {profile.headlineTop}
            <br />
            <span className="text-accent">{profile.headlineAccent}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition hover:brightness-110"
            >
              View Projects
              <ArrowRight size={16} />
            </a>
            <a
              href={withBasePath(profile.cvHref)}
              download
              className="inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 text-sm font-semibold ring-1 ring-border transition hover:ring-accent"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-border shadow-xl shadow-black/10">
            <Image
              src={withBasePath("/images/ahmed-headshot.jpg")}
              alt={profile.name}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 384px"
              className="object-cover object-top"
            />
          </div>

          <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 shadow-lg">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <CheckCircle2 size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold text-muted">Current Role</p>
              <p className="text-sm font-bold">Acting Team Lead @ Inovola</p>
            </div>
          </div>

          <div className="absolute -right-6 -top-6 -z-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
