//認証コンテキスト
//役割:
//- アプリ全体で認証状態を共有、どのコンポーネントからでも認証状態にアクセスできる

'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { User } from 'firebase/auth';
import { useAuth } from '@/lib/firebase/hooks';

// コンテキストの型
interface AuthContextType {
  user: User | null; // 現在のユーザー
  loading: boolean; // ローディング中かどうか
}

// Provider の Props の型
interface AuthProviderProps {
  children: ReactNode; // 子要素
}

//初期値はundefinedにし、Provider外で使うとエラーになるように設定
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
  const { user, loading } = useAuth();

  const value = {
    user,
    loading,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

//カスタムフック
export function useAuthContext(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error(
      'useAuthContext は AuthProvider 内で使用する必要があります'
    );
  }
  return context;
}
