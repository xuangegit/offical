import { redirect } from 'next/navigation';

// 重定向根路径到英文版本
export default function HomePage() {
  redirect('/en');
}