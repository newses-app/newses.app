import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { siteRoutes } from './site-routes.ts';

const route = (host: string, uri: string): unknown =>
  runInNewContext(`${siteRoutes('newses.invalid')}\nhandler(event)`, {
    event: { request: { uri, headers: { host: { value: host } }, querystring: {} } },
  });

describe('siteRoutes', () => {
  it('serves clean URLs and folders from their HTML files', () => {
    expect(route('newses.invalid', '/guide/self-hosting')).toMatchObject({
      uri: '/guide/self-hosting.html',
    });
    expect(route('newses.invalid', '/')).toMatchObject({ uri: '/index.html' });
    expect(route('newses.invalid', '/contributing/adr/')).toMatchObject({
      uri: '/contributing/adr/index.html',
    });
    expect(route('newses.invalid', '/assets/app.Bx1.js')).toMatchObject({
      uri: '/assets/app.Bx1.js',
    });
  });

  it('redirects other hosts to the same path on the domain', () => {
    expect(route('www.newses.invalid', '/guide/self-hosting')).toEqual({
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: 'https://newses.invalid/guide/self-hosting' } },
    });
  });
});
