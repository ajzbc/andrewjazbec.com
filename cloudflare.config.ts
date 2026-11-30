import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "andrewjazbec-com",
    compatibilityDate: "2026-11-30",
    domains: ["andrewjazbec.com"],
    assets: { notFoundHandling: "404-page" },
    observability: { enabled: true },
  },
});
