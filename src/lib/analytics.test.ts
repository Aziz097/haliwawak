import { describe, it, expect } from 'vitest';
import {
  classifyPath,
  classifyReferrer,
  decodeGeoHeader,
  isBotUserAgent,
  parseDeviceType,
} from './analytics';

describe('analytics helpers', () => {
  it('classifies public article, species, and page paths while skipping admin routes', () => {
    expect(classifyPath('/edukasi/peran-kupu-kupu')).toEqual({
      path: '/edukasi/peran-kupu-kupu',
      entityType: 'article',
      entitySlug: 'peran-kupu-kupu',
    });
    expect(classifyPath('/katalog/graphium-sarpedon/')).toEqual({
      path: '/katalog/graphium-sarpedon',
      entityType: 'species',
      entitySlug: 'graphium-sarpedon',
    });
    expect(classifyPath('/')).toEqual({
      path: '/',
      entityType: 'page',
      entitySlug: null,
    });
    expect(classifyPath('/admin/posts')).toBeNull();
    expect(classifyPath('/api/posts')).toBeNull();
  });

  it('classifies referrer domains accurately', () => {
    expect(classifyReferrer('')).toBe('Direct');
    expect(classifyReferrer('https://wa.me/628123')).toBe('WhatsApp');
    expect(classifyReferrer('https://www.google.co.id/search?q=pugung')).toBe('Google Search');
    expect(classifyReferrer('https://m.facebook.com/post/1')).toBe('Facebook');
    expect(classifyReferrer('https://haliwawakpugung.com/katalog', 'haliwawakpugung.com')).toBe(
      'Internal',
    );
  });

  it('parses device types, bots, and URL-encoded geo headers', () => {
    expect(parseDeviceType('Mozilla/5.0 (iPhone; CPU iPhone OS 18_5)')).toBe('mobile');
    expect(parseDeviceType('Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)')).toBe('tablet');
    expect(parseDeviceType('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe('desktop');
    expect(isBotUserAgent('Googlebot/2.1 (+http://www.google.com/bot.html)')).toBe(true);
    expect(isBotUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe(false);
    expect(decodeGeoHeader('Bandar%20Lampung')).toBe('Bandar Lampung');
  });
});
