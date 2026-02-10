import { getLocaleFromPathname } from '@/lib/i18n';

export default function ZhAboutLayout({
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