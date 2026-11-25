import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Campus Life Photo & Video Gallery | Tapovan Vatsalyadham School',
  description:
    'Explore authentic photographs and video of daily life, smart classrooms, science labs, assembly, sports day, and celebrations at Tapovan Vatsalyadham School.',
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
