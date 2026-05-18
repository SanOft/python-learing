/**
 * Root layout — passthrough only. The real <html>/<body> live in
 * [locale]/layout.tsx so that `lang` and intl providers attach to
 * the localized subtree. This file exists because Next.js requires a
 * top-level layout when any sibling (e.g. not-found.tsx) is at the root.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
