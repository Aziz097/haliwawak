import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { pageViews } from '@/db/schema';
import {
  classifyPath,
  classifyReferrer,
  decodeGeoHeader,
  isBotUserAgent,
  parseDeviceType,
} from '@/lib/analytics';

function sanitizeOptional(value: unknown, maxLen = 100): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : null;
}

export async function POST(request: NextRequest) {
  try {
    const ua = request.headers.get('user-agent');
    if (isBotUserAgent(ua)) {
      return new NextResponse(null, { status: 204 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body.path !== 'string') {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const classified = classifyPath(body.path);
    if (!classified) {
      return new NextResponse(null, { status: 204 });
    }

    const host = request.headers.get('host');
    const forwardedFor = request.headers.get('x-forwarded-for') || '';
    const clientIp = forwardedFor.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
    const dayKey = new Date().toISOString().slice(0, 10);
    const salt = process.env.ANALYTICS_HASH_SALT || process.env.DATABASE_URL || 'pugung-analytics';
    const visitorHash = crypto
      .createHash('sha256')
      .update(`${clientIp}|${ua || ''}|${dayKey}|${salt}`)
      .digest('hex')
      .slice(0, 24);

    const referrerDomain = classifyReferrer(body.referrer, host);
    const utmSource = sanitizeOptional(body.utmSource);
    const utmMedium = sanitizeOptional(body.utmMedium);
    const utmCampaign = sanitizeOptional(body.utmCampaign);

    const country = decodeGeoHeader(request.headers.get('x-vercel-ip-country'));
    const region = decodeGeoHeader(request.headers.get('x-vercel-ip-country-region'));
    const city = decodeGeoHeader(request.headers.get('x-vercel-ip-city'));

    await db.insert(pageViews).values({
      path: classified.path,
      entityType: classified.entityType,
      entitySlug: classified.entitySlug,
      referrerDomain,
      utmSource,
      utmMedium,
      utmCampaign,
      country,
      region,
      city,
      deviceType: parseDeviceType(ua),
      visitorHash,
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('Track pageview error:', error);
    return new NextResponse(null, { status: 204 });
  }
}
