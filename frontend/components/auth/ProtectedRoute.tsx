'use clinent';

import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/lib/context/AuthContext';

interface ProtectRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectRouteProps) {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!user) {
      console.log('未認証ユーザー: ログイン画面へリダイレクトします...');
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">読み込み中...</p>
        </div>
      </div>
    );
  }
  //未認証ユーザー
  if (!user) {
    return null; //リダイレクト中は何もしない
  }
  //認証済み→　子コンポーネントを表示
  return <>{children}</>;
}
