// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: "https://gitsy.de",
  redirects: {
    "/about-old": "/about/",
    "/ru/about.old": "/ru/about/",
    "/ru/about-old": "/ru/about/",
    "/download-old": "/download/",
    "/ru/download-old": "/ru/download/",
    "/updates": "/release-notes/",
    "/updates/update-1": "/release-notes/",
    "/updates/update-2": "/release-notes/",
    "/updates/update-3": "/release-notes/",
    "/rss.xml": "/release-notes/",
    "/terms": "/privacy/",
    "/ru/terms": "/ru/privacy/",
  },
  integrations: [preact()]
});
