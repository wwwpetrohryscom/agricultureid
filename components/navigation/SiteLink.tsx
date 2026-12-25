import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';

/**
 * Journal is an independent static site on the same origin. A Next Link
 * requests an RSC payload (e.g. /journal.txt) that its Worker cannot serve.
 * Use native document navigation for that section and retain Next routing
 * for pages owned by this app.
 */
export function SiteLink({
  href,
  ...props
}: Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { href: string }) {
  if (
    href.startsWith('/my-agricultureid') ||
    href.startsWith('/compare/custom')
  )
    return <a href={href} {...props} />;
  if (/^\/journal(?:[/?#]|$)/.test(href)) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}
