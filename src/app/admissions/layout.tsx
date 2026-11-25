import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admissions 2027–28 | Tapovan Vatsalyadham School, Ahmedabad',
  description:
    'Admissions open for Academic Session 2027–28 at Tapovan Vatsalyadham School (English Medium), near Tapovan Circle, Ahmedabad. Classes 1 to 12 Commerce, CBSE Boys Day School.',
};

export default function AdmissionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
