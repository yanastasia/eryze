import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "eryze",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-10-15",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["eryze.com"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
