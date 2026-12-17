import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "satyakusuma-portfolio",
    compatibilityDate: "2026-12-17",
    assets: {
      notFoundHandling: "single-page-application",
    },
    domains: ["satyakusuma.id", "www.satyakusuma.id"],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
