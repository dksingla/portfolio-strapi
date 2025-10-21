// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Changed to server to support API routes for reCAPTCHA
  output: 'server',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()]
});