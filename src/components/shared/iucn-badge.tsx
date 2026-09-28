import { cn } from '@/lib/utils';

/**
 * The single IUCN status badge. Before this, the mapping was written five
 * times with three different greens for "Least Concern". Accepts full names
 * ("Least Concern"), abbreviations ("LC"), any casing; unknown or empty
 * values render a neutral "NE" (not evaluated) badge.
 */
const IUCN = {
  LC: { label: 'Least Concern', className: 'bg-brand-iucn-lc' },
  NT: { label: 'Near Threatened', className: 'bg-brand-iucn-nt' },
  VU: { label: 'Vulnerable', className: 'bg-brand-iucn-vu' },
  EN: { label: 'Endangered', className: 'bg-brand-iucn-en' },
  CR: { label: 'Critically Endangered', className: 'bg-brand-iucn-cr' },
} as const;

type IucnCode = keyof typeof IUCN;

export function iucnCode(status: string | null | undefined): IucnCode | null {
  const s = (status ?? '').trim().toLowerCase();
  const hit = (Object.keys(IUCN) as IucnCode[]).find(
    (code) => code.toLowerCase() === s || IUCN[code].label.toLowerCase() === s,
  );
  return hit ?? null;
}

export default function IucnBadge({
  status,
  full = false,
  className,
}: {
  status: string | null | undefined;
  /** Show "Least Concern" instead of "LC". */
  full?: boolean;
  className?: string;
}) {
  const code = iucnCode(status);
  const text = code ? (full ? IUCN[code].label : code) : 'NE';
  return (
    <span
      title={code ? IUCN[code].label : 'Not Evaluated'}
      className={cn(
        'inline-block rounded-md px-2 py-0.5 text-xs font-bold text-white',
        code ? IUCN[code].className : 'bg-brand-iucn-na',
        className,
      )}
    >
      {text}
    </span>
  );
}
