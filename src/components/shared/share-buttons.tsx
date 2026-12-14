'use client';

import { useState } from 'react';
import { Share2, Check, MessageCircle, Facebook, Twitter, Link as LinkIcon } from 'lucide-react';

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export default function ShareButtons({ title, slug }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  // In production, fallback to current origin if available
  const baseUrl =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://haliwawakpugung.com';
  const articleUrl = `${baseUrl}/edukasi/${slug}`;
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(`${title} — Eduwisata Polinator Pugung Raharjo`);

  const shareWhatsApp = () => {
    window.open(
      `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const shareFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const shareTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
      const textArea = document.createElement('textarea');
      textArea.value = articleUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 pt-2">
      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-ink-muted/70 mr-1">
        <Share2 className="w-3.5 h-3.5 text-brand-orange-500" /> Bagikan:
      </span>

      {/* WhatsApp */}
      <button
        type="button"
        onClick={shareWhatsApp}
        aria-label="Bagikan ke WhatsApp"
        className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700 transition hover:bg-green-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
      >
        <MessageCircle className="w-3.5 h-3.5 fill-current" /> WhatsApp
      </button>

      {/* Facebook */}
      <button
        type="button"
        onClick={shareFacebook}
        aria-label="Bagikan ke Facebook"
        className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        <Facebook className="w-3.5 h-3.5 fill-current" /> Facebook
      </button>

      {/* Twitter / X */}
      <button
        type="button"
        onClick={shareTwitter}
        aria-label="Bagikan ke X Twitter"
        className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 transition hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        <Twitter className="w-3.5 h-3.5 fill-current" /> X (Twitter)
      </button>

      {/* Salin Tautan */}
      <button
        type="button"
        onClick={copyToClipboard}
        aria-label="Salin Tautan Artikel"
        className="inline-flex items-center gap-1.5 rounded-full border border-brand-orange-200 bg-white px-3 py-1 text-xs font-medium text-brand-ink transition hover:bg-brand-surface-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-400"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-green-600" />
            <span className="text-green-700 font-semibold">Tersalin!</span>
          </>
        ) : (
          <>
            <LinkIcon className="w-3.5 h-3.5 text-brand-ink-muted" />
            <span>Salin Tautan</span>
          </>
        )}
      </button>
    </div>
  );
}
