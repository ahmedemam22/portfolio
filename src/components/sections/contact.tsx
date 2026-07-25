import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { education, profile } from "@/lib/data";
import { GitHubIcon } from "@/components/icons/github-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent">
            Get In Touch
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Education &amp; Contact
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <GraduationCap size={20} />
            </span>
            <p className="mt-4 font-bold">Education Background</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {education.degree}
              <br />
              {education.school}, {education.location}
              <br />
              {education.year}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Mail size={20} />
            </span>
            <p className="mt-4 font-bold">Contact Information</p>

            <div className="mt-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Call / WhatsApp
              </p>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="mt-1 block text-lg font-bold transition hover:text-accent"
              >
                {profile.phone}
              </a>
            </div>

            <div className="mt-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Chat Instantly
              </p>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-emerald-500 transition hover:brightness-110"
              >
                <WhatsAppIcon size={16} />
                Open in WhatsApp
              </a>
            </div>

            <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 text-muted transition hover:text-accent"
              >
                <Mail size={14} />
                {profile.email}
              </a>
              <p className="flex items-center gap-2 text-muted">
                <MapPin size={14} />
                {profile.location}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <GitHubIcon size={20} />
            </span>
            <p className="mt-4 font-bold">Online Presence</p>
            <div className="mt-3 space-y-2 text-sm">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-muted transition hover:text-accent"
              >
                <GitHubIcon size={14} />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-muted transition hover:text-accent"
              >
                <LinkedInIcon size={14} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
