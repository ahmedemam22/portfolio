"use client";

import { useEffect, useState } from "react";
import { PlayCircle } from "lucide-react";
import type { Walkthrough } from "@/lib/data";
import { withBasePath } from "@/lib/base-path";

export function WalkthroughPlayer({ walkthroughs }: { walkthroughs: Walkthrough[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [status, setStatus] = useState<"checking" | "ready" | "missing">("checking");

  const active = walkthroughs[activeIndex];
  const resolvedSrc = withBasePath(active.videoSrc);

  useEffect(() => {
    let cancelled = false;
    setStatus("checking");

    fetch(resolvedSrc, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setStatus(res.ok ? "ready" : "missing");
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });

    return () => {
      cancelled = true;
    };
  }, [resolvedSrc]);

  return (
    <div>
      <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted">
        Video Walkthrough Playback
      </p>

      <div className="relative mx-auto w-full max-w-[280px] rounded-[2.5rem] border-[6px] border-foreground/90 bg-black p-2 shadow-2xl">
        <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[1.75rem] bg-surface-muted">
          {status === "ready" ? (
            <video
              key={resolvedSrc}
              className="h-full w-full object-cover"
              controls
              playsInline
              onError={() => setStatus("missing")}
            >
              <source src={resolvedSrc} />
            </video>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center text-xs text-muted">
              <PlayCircle size={28} className="text-muted" />
              <p>{status === "checking" ? "Loading…" : "Video coming soon"}</p>
              {status === "missing" && (
                <p className="text-[10px] opacity-70">{active.videoSrc}</p>
              )}
            </div>
          )}
        </div>
      </div>

      {walkthroughs.length > 1 && (
        <div className="mt-6">
          <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted">
            Switch Walkthrough Version
          </p>
          <div className="flex flex-col items-center gap-2">
            {walkthroughs.map((w, i) => (
              <button
                key={w.label}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`w-full max-w-[280px] rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  i === activeIndex
                    ? "bg-accent text-accent-foreground"
                    : "bg-surface text-foreground ring-1 ring-border hover:ring-accent"
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
