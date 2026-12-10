'use client';

import type { CSSProperties, ReactNode } from 'react';
import { trackEvent } from '@/lib/track';

interface Props {
  href: string;
  event: string;
  location: string;
  className?: string;
  style?: CSSProperties;
  external?: boolean;
  download?: boolean;
  children: ReactNode;
}

export default function MerciTrackedLink({
  href,
  event,
  location,
  className,
  style,
  external,
  download,
  children,
}: Props) {
  return (
    <a
      href={href}
      className={className}
      style={style}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
      onClick={() =>
        trackEvent(event, { link_url: href, page_location: location, guide: 'trouvable-seo-geo' })
      }
    >
      {children}
    </a>
  );
}
