import { pressroom, type PressroomOptions } from '@newses/pressroom';
import vue from '@vitejs/plugin-vue';
import { defineConfig, type UserConfig } from 'vite';

/** The stage's origin, for the sitemap and link previews. */
const SITE_URL = process.env.SITE_URL ?? 'https://newses.app';

/**
 * The app stage's downloads folder, whose `latest.json` and server files the download page and
 * the self-hosting guides read: `DOWNLOADS_URL`, else prod's for builds and dev's for the dev
 * server. The stage allows only the site's own origins to fetch them, so the dev server proxies
 * the folder.
 */
function downloads(command: 'build' | 'serve'): UserConfig {
  const url = new URL(
    process.env.DOWNLOADS_URL ??
      (command === 'serve'
        ? 'https://reader-dev.newses.app/downloads/'
        : 'https://reader.newses.app/downloads/'),
  );
  const latest = `${url.pathname}latest.json`;
  return {
    define: {
      __DOWNLOADS_URL__: JSON.stringify(url.href),
      __LATEST_JSON_URL__: JSON.stringify(command === 'serve' ? latest : new URL(latest, url).href),
    },
    server: { proxy: { [url.pathname]: { target: url.origin, changeOrigin: true } } },
  };
}

/** Mermaid fences become diagrams, drawn in the browser (MermaidDiagram.vue). */
const mermaidFences: NonNullable<PressroomOptions['markdown']> = {
  config(md) {
    const { rules } = md.renderer;
    const fence = rules['fence'];
    rules['fence'] = (tokens, idx, options, env, self) => {
      const token = tokens[idx];
      if (token?.info.trim() === 'mermaid') {
        return `<MermaidDiagram code="${encodeURIComponent(token.content)}" />`;
      }
      return fence?.(tokens, idx, options, env, self) ?? self.renderToken(tokens, idx, options);
    };
  },
};

/** The pages `pnpm docs:pull` copies from the app repository. */
const PULLED_PAGE = /^\/contributing\/(architecture$|adr\/\d)/;

export default defineConfig(({ command }) => ({
  ...downloads(command),
  plugins: [
    vue(),
    pressroom({
      site: {
        title: 'Newses',
        description: 'Self-hosted, multi-user RSS reader and Tiny Tiny RSS replacement',
        lang: 'en',
        url: SITE_URL,
      },
      theme: './src/index.ts',
      exclude: ['README.md', 'CONTRIBUTING.md', 'AGENTS.md', 'CLAUDE.md', 'app-docs/AGENTS.md'],
      rewrite: (file) => file.replace(/^app-docs\/docs\//, 'contributing/'),
      cleanUrls: true,
      search: true,
      markdown: mermaidFences,
      sitemap: {
        // Pulled pages aren't tracked here, so the only date they have is when they were pulled.
        items: (items) =>
          items.map(({ url, ...item }) => (PULLED_PAGE.test(url) ? { url } : { url, ...item })),
      },
    }),
  ],
}));
