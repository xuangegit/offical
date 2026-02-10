import { getLocaleFromPathname } from '@/lib/i18n';

export default function ZhTwAboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
    </>
  );
}