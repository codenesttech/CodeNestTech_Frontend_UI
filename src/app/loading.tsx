import { Container, Section } from "@/components/ui/container";

export default function Loading() {
  return (
    <Section>
      <Container className="space-y-8 animate-pulse">
        <div className="h-6 w-32 rounded-full bg-border/60" />
        <div className="h-12 w-full max-w-2xl rounded-2xl bg-border/60" />
        <div className="h-6 w-full max-w-xl rounded-xl bg-border/50" />
        <div className="grid gap-6 pt-4 md:grid-cols-3">
          {[0, 1, 2].map((key) => (
            <div key={key} className="h-52 rounded-2xl border border-border bg-background-subtle" />
          ))}
        </div>
      </Container>
    </Section>
  );
}
