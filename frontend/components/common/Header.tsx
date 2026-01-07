// components/common/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from './Button';
import { logout } from '@/lib/firebase/auth';
import { useState } from 'react';

const navItems = [
  { label: 'HOME', href: '/dashboard' },
  { label: '家族管理', href: '/family' },
  { label: '記録', href: '/activity' },
  { label: '運動メニュー', href: '/menu' },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (!window.confirm('ログアウトしますか？')) {
      return;
    }
    setIsLoggingOut(true);

    try {
      console.log('ログアウト処理開始...');

      //Firebaseからログアウト
      await logout();

      //ローカルストレージのトークンを削除
      localStorage.removeItem('idToken');
      localStorage.removeItem('firebaseUid');

      console.log('ローカルストレージクリア成功');
      router.push('/');
    } catch (error) {
      console.log('❌ ログアウトエラー:', error);

      //ログアウトエラーが発生してもログイン画面にリダイレクト
      router.push('/');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#F3FFF8] border-b border-gray-200">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        {/* 左：ロゴ + ナビ */}
        <div className="flex items-center gap-10">
          {/* ロゴ */}
          <Link href="/dashboard">
            <Image
              src="/images/logo.png"
              alt="かぞトレ"
              width={52}
              height={44}
              priority
            />
          </Link>

          {/* ナビ */}
          <nav className="flex gap-6 text-md font-medium text-gray-600">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + '/');

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`pb-1 border-b-2 transition
                    ${
                      isActive
                        ? 'border-[#2FA4B9] text-[#2FA4B9]'
                        : 'border-transparent hover:text-[#2FA4B9]'
                    }
                  `}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <Button onClick={handleLogout} disabled={isLoggingOut}>
          {isLoggingOut ? 'ログアウト中...' : 'ログアウト'}
        </Button>
      </div>
    </header>
  );
}
