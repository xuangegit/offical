import { getLocaleFromPathname } from '@/lib/i18n';

export default function ZhProductsLayout({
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