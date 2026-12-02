'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import TopBar from '@/components/TopBar';
import Navbar from '@/components/Navbar';
import Footer, {
  DEFAULT_FOOTER_DOC_LINKS,
  type FooterDocLinks,
} from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import ScrollProgress from '@/components/ScrollProgress';
import { DEFAULT_SITE_SETTINGS } from '@/sanity/lib/fallbacks';
import type { SiteSettingsData } from '@/sanity/lib/types';

/**
 * Renders the main site chrome (header, footer, floating actions) on public routes
 * while leaving the embedded Sanity Studio (/studio) clean without site navigation.
 */
export default function SiteShell({
  children,
  settings = DEFAULT_SITE_SETTINGS,
  docLinks = DEFAULT_FOOTER_DOC_LINKS,
}: {
  children: React.ReactNode;
  settings?: SiteSettingsData;
  docLinks?: FooterDocLinks;
}) {
  const pathname = usePathname();
  const isStudio = pathname === '/studio' || pathname?.startsWith('/studio/');

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <ScrollProgress />
      <TopBar settings={settings} />
      <Navbar settings={settings} />
      <main className="min-h-screen w-full max-w-full overflow-x-hidden">
        {children}
      </main>
      <Footer settings={settings} docLinks={docLinks} />
      <FloatingActions settings={settings} />
    </>
  );
}
