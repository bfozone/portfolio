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
  vite: {
    plugins: [tailwindcss()],
  },
});
