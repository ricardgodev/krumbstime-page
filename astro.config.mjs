import { defineConfig } from 'astro/config';

// Static build served by Workers Assets only (no Worker).
export default defineConfig({
  output: 'static',
  site: 'https://krumbstime.rkdlabs.dev',
  build: { format: 'directory', inlineStylesheets: 'never' },
});
