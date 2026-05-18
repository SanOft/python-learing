import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/shared/lib/i18n/request.ts");

const nextConfig: NextConfig = {
  // COOP/COEP headers for Pyodide SharedArrayBuffer support
  // will be added when the playground feature is enabled.
};

export default withNextIntl(nextConfig);
