import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block h-full">
      <SpotlightCard className="flex h-full flex-col">
        {/* Executive visual preview frame */}
        <div
          className={`relative flex h-44 flex-col justify-between bg-gradient-to-br ${project.accentGradient} p-5 text-white`}
        >
          <div className="absolute inset-0 bg-grid-pattern opacity-15" aria-hidden="true" />
          <div className="relative flex items-center justify-between gap-2">
            <span className="rounded-md border border-white/25 bg-black/25 px-2.5 py-1 text-[11px] font-semibold tracking-wide backdrop-blur">
              {project.category}
            </span>
            <span className="font-mono text-[11px] text-white/85">{project.year}</span>
          </div>

          <div className="relative rounded-xl border border-white/20 bg-black/25 px-3.5 py-2.5 backdrop-blur-md">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-white/70">
              Architecture Stack
            </p>
            <p className="mt-0.5 truncate font-mono text-[11px] font-medium text-white">
              {project.stack.slice(0, 4).join(" · ")}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-blue">
            {project.client}
          </p>
          <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-brand-blue">
            {project.title}
          </h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-foreground-muted">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-medium text-foreground-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <span className="text-xs font-medium text-foreground-subtle">{project.duration}</span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground transition-colors group-hover:text-brand-blue">
              Read case study
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
