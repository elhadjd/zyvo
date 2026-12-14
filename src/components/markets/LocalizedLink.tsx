'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useMarket } from '@/contexts/market-context';

type LocalizedLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
};

export default function LocalizedLink({ href, prefetch, ...props }: LocalizedLinkProps) {
  const { localizedHref } = useMarket();
  const isExternalRedirectRoute = href === '/getting-started' || href.startsWith('/getting-started?');
  return (
    <Link
      href={localizedHref(href)}
      prefetch={isExternalRedirectRoute ? false : prefetch}
      {...props}
    />
  );
}
