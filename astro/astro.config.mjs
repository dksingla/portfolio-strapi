// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";
import vercel from "@astrojs/vercel";

import partytown from "@astrojs/partytown";

// https://astro.build/config
export default defineConfig({
  // Changed to server to support API routes for reCAPTCHA
  output: "server",
  adapter: vercel(),

  redirects: {
    "/portfolio/pfscores": "/portfolio/financial-scoring-saas",
    "/portfolio/sanal-drone": "/portfolio/ai-video-commerce-platform",
    "/portfolio/mobile-dating-app": "/portfolio/ai-mobile-matching-platform",
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react(), partytown()],
});
