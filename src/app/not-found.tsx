import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="uz">
      <body className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm uppercase tracking-wider text-muted-foreground">404</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Sahifa topilmadi
          </h1>
          <Link
            href="/uz"
            className="mt-4 inline-block text-sm text-primary underline underline-offset-4"
          >
            Bosh sahifaga qaytish
          </Link>
        </div>
      </body>
    </html>
  );
}
