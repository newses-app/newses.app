import type { HeadEntry, Page, Site } from '@newses/pressroom/client';
import type { Adr } from './adr.ts';

/** Pulled pages have no frontmatter to describe them. */
function describe(page: Page, site: Site, adrs: Adr[]): string | undefined {
  const adr = adrs.find(({ link }) => link === page.url);
  if (adr) return `Newses architecture decision record ${adr.number}: ${adr.title}. ${adr.status}.`;
  if (page.url === '/contributing/architecture') {
    return 'How Newses is built and deployed: stack, components, data model, APIs, and deployment.';
  }
  return page.description || site.description;
}

/**
 * A page's title and description, for search engines and link previews, with the social card
 * (`pnpm social-card`). `titleTemplate` in a page's frontmatter replaces the site's name.
 */
export function head(page: Page, site: Site, adrs: Adr[]): HeadEntry {
  if (page.isNotFound) return {};
  const { titleTemplate } = page.frontmatter;
  const suffix = typeof titleTemplate === 'string' ? titleTemplate : site.title;
  const title = `${page.title || site.title} | ${suffix}`;
  const description = describe(page, site, adrs);
  const absolute = (path: string) => new URL(path, site.url).href;
  return {
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.title },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: absolute(page.url) },
      { property: 'og:image', content: absolute('/social-card.png') },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Newses: your feeds, on your own server' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  };
}
