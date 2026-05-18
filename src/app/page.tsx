import { redirect } from "next/navigation";
import { routing } from "@shared/lib/i18n/routing";

/**
 * Visits to "/" are normally redirected by the next-intl middleware
 * to the default locale. This page exists as a fallback (and to satisfy
 * Next.js typed-routes validation at the root).
 */
export default function RootIndex() {
  redirect(`/${routing.defaultLocale}`);
}
