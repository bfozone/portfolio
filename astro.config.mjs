import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://bf.cerberusrisk.io",
  integrations: [sitemap()],
  // Hack Nerd Font, subset to Latin (src/assets/fonts). Astro serves the
  // files under hashed names, writes the @font-face rules, and adds a
  // fallback font sized to match, so text doesn't shift when it loads.
  // <Font cssVariable="--font-hack"> in Layout.astro outputs it.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Hack Nerd Font",
      cssVariable: "--font-hack",
      weights: [400, 700],
      styles: ["normal"],
      fallbacks: ["Hack", "ui-monospace", "monospace"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/HackNerdFont-Regular.woff2"],
            weight: 400,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/HackNerdFont-Bold.woff2"],
            weight: 700,
            style: "normal",
          },
        ],
      },
    },
  ],
  // Adds a Content-Security-Policy <meta> to every page that lists a hash of
  // each inline script and <style> Astro outputs, so nothing else inline can
  // run. It applies on top of the header in nginx.conf, which has to allow
  // 'unsafe-inline' because it can't know the hashes. Inline style=""
  // attributes (the transition delays) stay allowed.
  security: {
    csp: {
      scriptDirective: {
        resources: ["'self'", "https://analytics.cerberusrisk.io"],
      },
      styleDirective: {
        resources: [
          { resource: "'self'", kind: "element" },
          { resource: "'unsafe-inline'", kind: "attribute" },
        ],
      },
    },
  },
  // Shiki colors code blocks with inline styles, which the CSP above blocks.
  // No log entry has code blocks; a future one renders as plain <pre>.
  markdown: {
    syntaxHighlight: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
