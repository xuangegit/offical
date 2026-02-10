import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 检查是否是根路径（没有子路径）
  if (request.nextUrl.pathname === '/') {
    // 重定向到 /en
    return NextResponse.redirect(new URL('/en', request.url));
  }
  
  return NextResponse.next();
}

// 配置中间件运行的路径
export const config = {
  matcher: [
    /*
     * 匹配根路径，但排除：
     * - api (API routes)
     * - _next/static (静态文件)
     * - _next/image (图片优化文件)
     * - favicon.ico (网站图标文件)
     */
    '/',
  ],
};