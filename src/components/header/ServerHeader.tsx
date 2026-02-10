import Link from "next/link";
import { getLocaleFromPathname, getPathWithLocale } from '@/lib/i18n';
import ClientHeader from './ClientHeader';

interface ServerHeaderProps {
  pathname: string;
}

async function ServerHeader({ pathname }: ServerHeaderProps) {
  // 从传入的 pathname 获取当前语言
  const currentLocale = getLocaleFromPathname(pathname);
  
  // 获取路径的翻译版本
  const getLocalizedPath = (path: string) => {
    return getPathWithLocale(path, currentLocale);
  };

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo - 静态内容，可在服务端渲染 */}
          <Link href={getLocalizedPath('/')} className="text-2xl font-bold text-blue-900">
            Insuremo
          </Link>
          
          {/* 客户端交互组件 */}
          <ClientHeader currentLocale={currentLocale} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}

export default ServerHeader;