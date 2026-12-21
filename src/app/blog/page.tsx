import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { getAllPosts, getBlogCategories } from "@/lib/blog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";

export const metadata = buildMetadata({
  title: "Engineering Blog",
  description:
    "Practical guides on software development, SaaS architecture, Next.js performance, hiring developers, and AI automation from CodeNestTech.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getBlogCategories();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
            ]}
          />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Insights & notes"
            title="Practical engineering & product guides"
            description="Straightforward articles written from real delivery experience — covering web performance, AI automation, and how to plan software projects wisely."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Badge key={cat} variant="neutral">
                {cat}
              </Badge>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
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
        </Container>
      </Section>
    </>
  );
}
