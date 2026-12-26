import { cacheLife } from "next/cache";
import { codeToHtml } from "shiki";
import { CodeBlockCopyButton } from "@/components/ui/code-block-copy";
import { cn } from "@/lib/utils";

/**
 * Server-rendered dual-theme Shiki code block (github-dark + github-light).
 * Switches automatically with the active `.dark` class via CSS variables.
 */
export async function CodeBlock({
  code,
  lang = "typescript",
  filename,
  className,
}: {
  code: string;
  lang?: string;
  filename?: string;
  className?: string;
}) {
  "use cache";
  cacheLife("max");

  const html = await codeToHtml(code.trim(), {
    lang,
    themes: {
      light: "github-light",
      dark: "github-dark",
    },
    defaultColor: false,
  });

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border-strong bg-surface-1 shadow-soft",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border bg-surface-2 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
          </div>
          {filename && (
            <span className="ml-2 font-mono text-xs text-foreground-muted">{filename}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-surface-3 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground-muted">
            {lang}
          </span>
          <CodeBlockCopyButton code={code.trim()} />
        </div>
      </div>
      <div
        className="shiki-wrapper"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
