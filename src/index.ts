import type { Page, Theme } from '@newses/pressroom/client';
import { docsTheme } from '@newses/pressroom/theme-docs';
import { data as adrs } from './adr.data.ts';
import MermaidDiagram from './components/MermaidDiagram.vue';
import ServerInstall from './components/ServerInstall.vue';
import { head } from './head.ts';
import './style.css';

const GITHUB = 'https://github.com/newses-app';
/** Pages from the app repository (`pnpm docs:pull`), which owns them. */
const PULLED = 'app-docs/';
const isPulled = (page: Page) => page.filePath.startsWith(PULLED);

export default {
  ...docsTheme({
    logo: '/favicon.svg',
    footer: 'Released under the AGPL-3.0-or-later license.',
    nav: [
      { text: 'Guide', link: '/guide/getting-started', activeMatch: /^\/guide\// },
      { text: 'Contributing', link: '/contributing/', activeMatch: /^\/contributing\// },
      { text: 'Download', link: '/download' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Run Newses',
          items: [
            { text: 'Getting started', link: '/guide/getting-started' },
            { text: 'Self-hosting with Docker', link: '/guide/self-hosting' },
            { text: 'Migrating from TTRSS', link: '/guide/migration-ttrss' },
          ],
        },
        {
          text: 'Use Newses',
          items: [
            { text: 'Reading', link: '/guide/reading' },
            { text: 'Feeds', link: '/guide/feeds' },
            { text: 'Labels, tags, notes, and scores', link: '/guide/organising' },
            { text: 'Keyboard shortcuts', link: '/guide/shortcuts' },
            { text: 'Sharing', link: '/guide/sharing' },
            { text: 'Account and security', link: '/guide/account' },
            { text: 'Plugins', link: '/guide/plugins' },
          ],
        },
        {
          text: 'Apps',
          items: [
            { text: 'Desktop and Android apps', link: '/guide/apps' },
            { text: 'Third-party clients', link: '/guide/clients' },
          ],
        },
        {
          text: 'Build on Newses',
          items: [{ text: 'Writing plugins', link: '/guide/plugin-authors' }],
        },
        { text: 'Help', items: [{ text: 'FAQ', link: '/guide/faq' }] },
      ],
      '/contributing/': [
        {
          text: 'Contributing',
          items: [
            { text: 'Setup and conventions', link: '/contributing/' },
            { text: 'Architecture', link: '/contributing/architecture' },
          ],
        },
        {
          text: 'Decision records',
          link: '/contributing/adr/',
          collapsed: true,
          items: adrs.map(({ number, title, link }) => ({ text: `${number}. ${title}`, link })),
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: `${GITHUB}/newses` }],
    editLink: (page) =>
      isPulled(page)
        ? `${GITHUB}/newses/edit/dev/${page.filePath.slice(PULLED.length)}`
        : `${GITHUB}/newses.app/edit/dev/${page.filePath}`,
    // Pulled pages aren't tracked here, so git has no date for them.
    lastUpdated: (page) => !isPulled(page),
    notFound: {
      text: "This page doesn't exist, or has moved. Search the site, or start from one of these:",
      links: [
        { text: 'Home', link: '/' },
        { text: 'Getting started', link: '/guide/getting-started' },
        { text: 'Download', link: '/download' },
        { text: 'Contributing', link: '/contributing/' },
      ],
    },
  }),
  enhanceApp({ app }) {
    app.component('MermaidDiagram', MermaidDiagram);
    // The self-hosting guide's regions are included in other pages.
    app.component('ServerInstall', ServerInstall);
  },
  head: (page, { site }) => head(page, site, adrs),
} satisfies Theme;
