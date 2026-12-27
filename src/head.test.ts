import type { HeadEntry, Page, Site } from '@newses/pressroom/client';
import { describe, expect, it } from 'vitest';
import { head } from './head.ts';

const site: Site = { title: 'Newses', description: 'The site', url: 'https://newses.invalid' };
const page = (fields: Partial<Page>): Page => ({
  url: '/guide/feeds',
  filePath: 'guide/feeds.md',
  title: 'Feeds',
  description: 'Subscribing',
  frontmatter: {},
  ...fields,
});
const adr = {
  number: '0002',
  title: 'Two',
  status: 'Accepted',
  link: '/contributing/adr/0002-two',
};

function content(entry: HeadEntry, name: string): unknown {
  const tags = entry.meta as Record<string, unknown>[];
  return tags.find((tag) => [tag.name, tag.property].includes(name))?.content;
}

describe('head', () => {
  it("previews a page with its own title, description, and address on the stage's origin", () => {
    const entry = head(page({}), site, []);

    expect(entry.title).toBe('Feeds | Newses');
    expect(content(entry, 'og:title')).toBe('Feeds | Newses');
    expect(content(entry, 'og:description')).toBe('Subscribing');
    expect(content(entry, 'og:url')).toBe('https://newses.invalid/guide/feeds');
    expect(content(entry, 'og:image')).toBe('https://newses.invalid/social-card.png');
  });

  it("gives the home page the site's name with its title template", () => {
    const frontmatter = { titleTemplate: 'Self-hosted RSS reader' };
    const entry = head(page({ url: '/', title: '', description: '', frontmatter }), site, []);

    expect(entry.title).toBe('Newses | Self-hosted RSS reader');
    expect(content(entry, 'description')).toBe('The site');
  });

  it('describes a decision record by its title and status', () => {
    const entry = head(page({ url: adr.link, description: '' }), site, [adr]);

    expect(content(entry, 'description')).toBe(
      'Newses architecture decision record 0002: Two. Accepted.',
    );
  });

  it('gives the 404 page no preview', () => {
    expect(head(page({ isNotFound: true }), site, [])).toEqual({});
  });
});
