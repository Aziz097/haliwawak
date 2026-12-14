export type TrackedEntityType = 'article' | 'species' | 'page';
export type TrackedDeviceType = 'desktop' | 'mobile' | 'tablet';

const BOT_UA_RE =
  /bot|crawl|spider|slurp|mediapartners|bingpreview|facebookexternalhit|whatsapp|headless|lighthouse|pingdom|uptimerobot|curl|wget|python-requests/i;

export function isBotUserAgent(ua: string | null | undefined): boolean {
  if (!ua) return false;
  return BOT_UA_RE.test(ua);
}

/** Classify a public URL pathname into article, species, or page entity. */
export function classifyPath(rawPath: string): {
  path: string;
  entityType: TrackedEntityType;
  entitySlug: string | null;
} | null {
  const cleaned = rawPath.split('?')[0].split('#')[0].trim();
  if (!cleaned.startsWith('/')) return null;

  const normalized = cleaned.length > 1 && cleaned.endsWith('/') ? cleaned.slice(0, -1) : cleaned;
  if (
    normalized.startsWith('/admin') ||
    normalized.startsWith('/api') ||
    normalized.startsWith('/login') ||
    normalized.startsWith('/_next')
  ) {
    return null;
  }

  const articleMatch = normalized.match(/^\/edukasi\/([^/]+)$/);
  if (articleMatch) {
    return {
      path: normalized,
      entityType: 'article',
      entitySlug: decodeURIComponent(articleMatch[1]),
    };
  }

  const speciesMatch = normalized.match(/^\/katalog\/([^/]+)$/);
  if (speciesMatch) {
    return {
      path: normalized,
      entityType: 'species',
      entitySlug: decodeURIComponent(speciesMatch[1]),
    };
  }

  return {
    path: normalized,
    entityType: 'page',
    entitySlug: null,
  };
}

/** Map raw document.referrer into readable traffic origin label. */
export function classifyReferrer(rawReferrer: string | null | undefined, hostHeader?: string | null): string {
  if (!rawReferrer || !rawReferrer.trim()) return 'Direct';
  try {
    const url = new URL(rawReferrer);
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    if (!host) return 'Direct';

    if (hostHeader) {
      const ownHost = hostHeader.split(':')[0].toLowerCase().replace(/^www\./, '');
      if (host === ownHost) return 'Internal';
    }

    if (host === 'wa.me' || host.includes('whatsapp')) return 'WhatsApp';
    if (host.includes('google.')) return 'Google Search';
    if (host.includes('bing.com') || host.includes('yahoo.com') || host.includes('duckduckgo.com')) {
      return 'Search Engine';
    }
    if (host === 'fb.com' || host.endsWith('facebook.com')) return 'Facebook';
    if (host.endsWith('instagram.com')) return 'Instagram';
    if (host === 't.co' || host === 'x.com' || host.endsWith('twitter.com')) return 'X / Twitter';
    if (host.endsWith('linkedin.com') || host === 'lnkd.in') return 'LinkedIn';
    if (host.endsWith('tiktok.com')) return 'TikTok';
    if (host.endsWith('youtube.com') || host === 'youtu.be') return 'YouTube';
    return host;
  } catch {
    return 'Direct';
  }
}

export function parseDeviceType(ua: string | null | undefined): TrackedDeviceType {
  if (!ua) return 'desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua)) return 'tablet';
  if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) return 'mobile';
  return 'desktop';
}

export function decodeGeoHeader(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const decoded = decodeURIComponent(value).trim();
    return decoded || null;
  } catch {
    return value.trim() || null;
  }
}
