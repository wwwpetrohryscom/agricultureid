import { LibraryLink } from '@/components/library/LibraryControls';
import { SiteLink } from '@/components/navigation/SiteLink';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { HeaderSearch } from '@/components/navigation/HeaderSearch';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { quickPaths, topicGroups } from '@/lib/navigation';
export function SiteHeader() {
  return (
    <header className="relative z-40 border-b border-ink-100 bg-white">
      <Container className="flex h-16 items-center justify-between gap-2">
        <Logo className="max-[380px]:gap-1.5 max-[380px]:[&>span]:text-base max-[380px]:[&>svg]:h-7 max-[380px]:[&>svg]:w-7" />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {quickPaths.map((s) => (
              <li key={s.href}>
                <SiteLink
                  href={s.href}
                  className="rounded-md px-1.5 py-3 text-sm font-medium text-ink-700 transition-colors hover:bg-[#FAFAF7] hover:text-forest-800 xl:px-2.5"
                >
                  {s.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-0 sm:gap-1">
          <LibraryLink />
          <HeaderSearch />
          <SiteLink
            href="/explore"
            className="hidden rounded-md bg-forest-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-900 lg:inline-block"
          >
            All topics
          </SiteLink>
          <MobileMenu links={quickPaths} groups={topicGroups} />
        </div>
      </Container>
      <noscript>
        <nav className="flex justify-center gap-6 py-3 text-sm font-semibold text-forest-800 lg:hidden">
          <SiteLink href="/explore">All topics</SiteLink>
          <SiteLink href="/crops">Crops</SiteLink>
          <SiteLink href="/journal">Journal</SiteLink>
        </nav>
      </noscript>
    </header>
  );
}
