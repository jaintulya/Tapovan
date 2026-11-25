import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tapovanvatsalyadham.com';
  const lastModified = new Date('2026-11-25');

  return [
    { url: `${baseUrl}`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/academics`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/facilities`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/school-life`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/admissions`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/mandatory-disclosure`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/gallery`, lastModified, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
  ];
}
