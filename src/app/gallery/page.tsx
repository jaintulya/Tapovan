import React from 'react';
import GalleryClient from '@/components/GalleryClient';
import { getGalleryData, getSiteSettings } from '@/sanity/lib/data';

export const revalidate = 60;

export default async function GalleryPage() {
  const [{ groups }, settings] = await Promise.all([
    getGalleryData(),
    getSiteSettings(),
  ]);
  return <GalleryClient groups={groups} bannerImage={settings.galleryBannerImage} />;
}
