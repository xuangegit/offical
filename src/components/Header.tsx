import Link from "next/link";
import { getLocaleFromPathname, getPathWithLocale } from '@/lib/i18n';
import InteractiveHeader from './InteractiveHeader';

interface HeaderProps {
  currentPathname: string;
}

const Header = ({ currentPathname }: HeaderProps) => {
  // Extract locale from pathname
  const currentLocale = getLocaleFromPathname(currentPathname);
  
  // Get path for navigation links (maintaining current locale)
  const getLocalizedPath = (path: string) => {
    return getPathWithLocale(path, currentLocale);
  };



  // 服务端渲染静态部分，交互功能将通过单独的客户端组件处理
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href={getLocalizedPath('/')} className="text-2xl font-bold text-blue-900">
            Insuremo
          </Link>
          
          <InteractiveHeader currentPathname={currentPathname} />
        </div>
      </div>
    </header>
  );
};


export default Header;