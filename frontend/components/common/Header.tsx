// components/common/Header.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

const navItems = [
  { label: 'HOME', href: '/dashboard' },
  { label: '記録', href: '/activity' },
  { label: '運動メニュー', href: '/menu' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#F3FFF8] border-b border-gray-200">
      <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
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
          <nav className="flex gap-6 text-sm font-medium text-gray-600">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + '/');

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`gmenu pb-1 border-b-2 transition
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

        {/* 右：ログアウト（表示のみ） */}
        <button
          type="button"
          className="text-sm px-3 py-1.5 rounded-md
                     bg-[#2FA4B9] text-white cursor-default"
        >
          ログアウト
        </button>
      </div>
    </header>
  );
}
