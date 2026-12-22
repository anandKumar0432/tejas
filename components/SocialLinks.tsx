import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import { SOCIAL_LINKS, type SocialLinkItem } from '@/lib/seo';
import { cn } from '@/lib/utils';

const SOCIAL_ICON_MAP: Record<SocialLinkItem['id'], LucideIcon> = {
  instagram: Instagram,
  facebook: Facebook,
  x: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,
};

export default function SocialLinks({
  variant = 'dark',
  showLabels = false,
  className,
}: {
  variant?: 'dark' | 'light';
  showLabels?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn('flex flex-wrap items-center gap-2.5', className)}
      aria-label="Tejas Fort Tech social media links"
    >
      {SOCIAL_LINKS.map((item) => {
        const Icon = SOCIAL_ICON_MAP[item.id];
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow Tejas Fort Tech on ${item.name}`}
            title={item.name}
            className={cn(
              'inline-flex items-center justify-center gap-2 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6410e]',
              showLabels ? 'px-3 py-2 text-xs font-medium' : 'h-9 w-9',
              variant === 'dark'
                ? 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-[#c6410e] hover:bg-[#c6410e] hover:text-white'
                : 'border-neutral-200 bg-[#f5f5f6] text-[#111111] hover:border-[#c6410e] hover:text-[#c6410e]'
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {showLabels && <span>{item.name}</span>}
          </a>
        );
      })}
    </div>
  );
}
