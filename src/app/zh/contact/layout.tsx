import { getLocaleFromPathname } from '@/lib/i18n';

export default function ZhContactLayout({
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