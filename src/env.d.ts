/// <reference types="vite/client" />

// Vite bundles the theme's stylesheets.
declare module '*.css';

/** The app stage's downloads folder, ending in `/` (`downloads()` in `vite.config.ts`). */
declare const __DOWNLOADS_URL__: string;

/** Its `latest.json`; a same-origin path on the dev server, which proxies it. */
declare const __LATEST_JSON_URL__: string;
