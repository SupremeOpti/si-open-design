import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const site = process.env.OD_LANDING_SITE ?? 'https://open-design.dev';

export default defineConfig({
  output: 'static',
  site,
  srcDir: './app',
  outDir: './out',
  trailingSlash: 'always',
  // Astro 7 changed the default to 'jsx', which strips whitespace between
  // inline elements on separate lines (e.g. the space after </b> in the OG
  // lead copy). Keep the pre-7 behaviour so rendered HTML stays identical.
  compressHTML: true,
  integrations: [sitemap()],
});
