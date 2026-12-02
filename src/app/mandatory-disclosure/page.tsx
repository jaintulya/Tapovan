import React from 'react';
import MandatoryDisclosureClient from '@/components/MandatoryDisclosureClient';
import { getComplianceDocuments, getSiteSettings } from '@/sanity/lib/data';

export const revalidate = 60;

export default async function MandatoryDisclosurePage() {
  const [docs, settings] = await Promise.all([
    getComplianceDocuments(),
    getSiteSettings(),
  ]);

  return <MandatoryDisclosureClient docs={docs} settings={settings} />;
}
