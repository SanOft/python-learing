import * as React from "react";
import { cn } from "@shared/lib/utils";

/**
 * MDX component overrides for lesson rendering.
 * Provides consistent typography + dark-mode-friendly code blocks
 * without pulling in a heavy syntax-highlighting runtime on the client.
 */
export const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      {...props}
      className={cn(
        "scroll-m-20 text-2xl font-semibold tracking-tight mt-8 mb-4 first:mt-0",
        props.className,
      )}
    />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      className={cn(
        "scroll-m-20 text-xl font-semibold tracking-tight mt-8 mb-3 first:mt-0",
        props.className,
      )}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      className={cn(
        "scroll-m-20 text-lg font-semibold tracking-tight mt-6 mb-2",
        props.className,
      )}
    />
  ),
  h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      {...props}
      className={cn(
        "scroll-m-20 text-base font-semibold tracking-tight mt-4 mb-2",
        props.className,
      )}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      {...props}
      className={cn("leading-7 my-4 text-foreground/90", props.className)}
    />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      {...props}
      className={cn(
        "font-medium text-primary underline underline-offset-4 hover:opacity-80",
        props.className,
      )}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul {...props} className={cn("my-4 ml-6 list-disc space-y-1.5", props.className)} />
  ),
  ol: (props: React.OlHTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className={cn("my-4 ml-6 list-decimal space-y-1.5", props.className)}
    />
  ),
  li: (props: React.LiHTMLAttributes<HTMLLIElement>) => (
    <li {...props} className={cn("leading-7", props.className)} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLElement>) => (
    <blockquote
      {...props}
      className={cn(
        "mt-4 border-l-2 border-border/70 pl-4 italic text-muted-foreground",
        props.className,
      )}
    />
  ),
  hr: (props: React.HTMLAttributes<HTMLHRElement>) => (
    <hr {...props} className={cn("my-8 border-border/60", props.className)} />
  ),
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 w-full overflow-x-auto">
      <table
        {...props}
        className={cn(
          "w-full text-sm border-collapse [&_th]:px-3 [&_th]:py-2 [&_td]:px-3 [&_td]:py-2 [&_th]:border-b [&_td]:border-b [&_th]:border-border [&_td]:border-border/60 [&_th]:text-left [&_th]:font-semibold",
          props.className,
        )}
      />
    </div>
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      className={cn(
        "relative rounded bg-muted px-[0.35rem] py-[0.15rem] font-mono text-[0.85em]",
        props.className,
      )}
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      {...props}
      className={cn(
        "my-4 overflow-x-auto rounded-md bg-secondary/40 border border-border/50 p-4 text-sm font-mono leading-relaxed [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-foreground",
        props.className,
      )}
    />
  ),
  details: (props: React.HTMLAttributes<HTMLDetailsElement>) => (
    <details
      {...props}
      className={cn(
        "my-4 rounded-md border border-border/60 bg-secondary/30 px-4 py-2 group",
        props.className,
      )}
    />
  ),
  summary: (props: React.HTMLAttributes<HTMLElement>) => (
    <summary
      {...props}
      className={cn(
        "cursor-pointer font-medium text-foreground hover:opacity-80 select-none",
        props.className,
      )}
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong {...props} className={cn("font-semibold", props.className)} />
  ),
};
