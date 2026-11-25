import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CBSE Mandatory Public Disclosure (Appendix IX) | Tapovan Vatsalyadham School',
  description:
    'Official statutory compliance documents, affiliation certificates, safety clearances, and institutional details for CBSE Affiliation #430592, School Code 11722.',
};

export default function MandatoryDisclosureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
