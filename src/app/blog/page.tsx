import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, Clock, Sparkles, User } from "lucide-react";
import { getAllPosts, getBlogCategories } from "@/lib/blog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { JsonLd } from "@/components/ui/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Engineering Blog",
  description:
    "Practical guides on software development, SaaS architecture, Next.js performance, hiring developers, and AI automation from CodeNestTech.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getBlogCategories();
  const [featuredPost, ...remainingPosts] = posts;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16">
        <Container>
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Insights & engineering notes"
            title="Practical engineering & product guides"
            description="Straightforward playbooks written from real delivery experience — covering web performance, AI automation, SaaS architecture, and planning software projects wisely."
          />
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge variant="default">{posts.length} Published Guides</Badge>
            {categories.map((cat) => (
              <Badge key={cat} variant="neutral">
                {cat}
              </Badge>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-10">
          {/* Featured Latest Article */}
          {featuredPost && (
            <Link href={`/blog/${featuredPost.slug}`} className="group block">
              <SpotlightCard className="overflow-hidden border-border-strong/80 p-7 sm:p-9">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-8 space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Featured Guide
                      </span>
                      <Badge variant="default">{featuredPost.category}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-foreground-subtle">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {featuredPost.readingTime}
                      </span>
                    </div>

                    <h2 className="font-heading text-2xl font-extrabold leading-tight text-foreground group-hover:text-brand-blue sm:text-3xl">
                      {featuredPost.title}
                    </h2>
                    <p className="max-w-3xl text-sm leading-relaxed text-foreground-muted sm:text-base">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-foreground-subtle">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" aria-hidden="true" />
                        {featuredPost.author}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatDate(featuredPost.publishedAt)}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-4">
                    {featuredPost.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 lg:justify-end">
                        {featuredPost.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-border bg-background-subtle px-2 py-0.5 font-mono text-[10.5px] text-foreground-muted"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <span
                      className={cn(
                        buttonVariants({ variant: "accent", size: "md" }),
                        "inline-flex items-center gap-1.5"
                      )}
                    >
                      Read featured article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </Link>
          )}

          {/* All Remaining Guides */}
          {remainingPosts.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {remainingPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
                  <Card hover className="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="default">{post.category}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-foreground-subtle">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readingTime}
                      </span>
                    </div>
                    <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-foreground group-hover:text-brand-blue">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-foreground-muted">
                      {post.excerpt}
                    </p>
                    {post.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-border bg-background-subtle px-2 py-0.5 font-mono text-[10px] text-foreground-subtle"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-foreground-subtle">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatDate(post.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-brand-blue">
                        Read article
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {/* Editorial Architecture Callout */}
          <Card className="flex flex-col items-start justify-between gap-6 border-border-strong/70 bg-surface-1 p-7 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground sm:text-xl">
                  Planning a SaaS build, mobile app, or AI workflow?
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-foreground-muted">
                  Talk directly with our engineers for honest architecture recommendations and a realistic sprint roadmap.
                </p>
              </div>
            </div>
            <Link
              href="/contact#book"
              className={cn(buttonVariants({ variant: "primary", size: "md" }), "shrink-0")}
            >
              Book a scoping call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Card>
        </Container>
      </Section>
    </>
  );
}
