import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us & Campus Directions | Tapovan Vatsalyadham School, Ahmedabad',
  description:
    'Get in touch with Tapovan Vatsalyadham School near Tapovan Circle, Ahmedabad. Campus directions, admission helpline (+91 9104399672), WhatsApp, and office visiting hours.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
