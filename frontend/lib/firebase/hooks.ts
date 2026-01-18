//認証関連のカスタムフック
//役割：
//- コンポーネントで認証状態を使いやすくする
//- 認証状態を自動的に追跡

'use client';

import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { onAuthStateChange } from './auth';

//認証状態を管理するカスタムフック
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  //認証状態の監視
  useEffect(() => {
    console.log('認証状態の監視');

    const unsubscribe = onAuthStateChange((user) => {
      console.log('認証状態が変化', user ? user.email : 'ログアウト中');

      setUser(user);
      setLoading(false);
    });
    return () => {
      console.log('認証状態の監視停止');
      unsubscribe();
    };
  }, []); //[]=初回マウント時のみ実行

  return {
    user,
    loading,
  };
}
