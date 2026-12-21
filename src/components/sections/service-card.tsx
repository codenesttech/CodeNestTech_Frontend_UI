import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { ServiceIcon } from "@/components/ui/service-icon";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  featuredWide = false,
}: {
  service: ServiceItem;
  featuredWide?: boolean;
}) {
  return (
    <Link href={`/services/${service.slug}`} className="group block h-full">
      <SpotlightCard className="h-full">
        <div className="flex h-full flex-col p-6">
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-brand-blue-soft text-brand-blue transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
              <ServiceIcon name={service.icon} className="h-5 w-5" />
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-foreground-subtle">
              {service.category}
            </span>
          </div>

          <h3
            className={cn(
              "font-heading font-bold text-foreground transition-colors group-hover:text-brand-blue",
              featuredWide ? "text-xl sm:text-2xl" : "text-lg"
            )}
          >
            {service.shortTitle}
          </h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-foreground-muted">
            {service.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {service.technologies.slice(0, featuredWide ? 5 : 3).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-medium text-foreground-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-brand-blue">
            Learn more
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
