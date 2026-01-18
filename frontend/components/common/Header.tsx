// components/common/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { logout } from '@/lib/firebase/auth';
import { useState } from 'react';

// Heroicons（solid）
import {
  HomeIcon,
  UsersIcon,
  PencilSquareIcon,
  BookOpenIcon,
  ArrowLeftStartOnRectangleIcon,
} from '@heroicons/react/24/solid';

const navItems = [
  { label: 'HOME', href: '/dashboard', icon: HomeIcon },
  { label: '家族管理', href: '/family', icon: UsersIcon },
  { label: '記録', href: '/activity', icon: PencilSquareIcon },
  { label: '運動メニュー', href: '/menu', icon: BookOpenIcon },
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
        <div className="flex items-center gap-6 md:gap-10">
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

          {/* ナビ（SPはアイコンのみ、md以上でラベル表示） */}
          <nav className="flex gap-4 md:gap-6 text-md font-medium text-gray-600">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + '/');
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-1 pb-1 border-b-2 transition
                    ${
                      isActive
                        ? 'border-[#2FA4B9] text-[#2FA4B9]'
                        : 'border-transparent hover:text-[#2FA4B9]'
                    }
                  `}
                >
                  <Icon className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
                  {/* SPでは非表示、md以上で表示 */}
                  <span className="hidden md:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* ログアウトボタン（常にアイコンのみ） */}
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          aria-label="ログアウト"
          className="group text-gray-600 hover:text-[#FA6A6A] transition"
        >
          {isLoggingOut ? (
            <span className="text-sm">…</span>
          ) : (
            <ArrowLeftStartOnRectangleIcon className="w-5 h-5 rotate-180 transition-transform group-hover:translate-x-0.5" />
          )}
        </button>
      </div>
    </header>
  );
}
