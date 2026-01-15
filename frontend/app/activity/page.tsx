// UI-005：運動メニューの参考資料・運動記録
'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ActivityRecordForm from '@/components/activity/ActivityRecordForm';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import ActivityMenuText from '@/components/activity/ActivityMenuText';
import AppShell from '@/components/common/AppShell';
import type { User } from '@/types';

// ✅ 認証関連の便利な関数をインポート
import { getCurrentToken } from '@/lib/firebase/auth';
import AIMessageCard from '@/components/ai_message/AI_message';

// クエリパラメータを取得する内側のコンポーネント
function ActivityContent() {
  const searchParams = useSearchParams();
  // 1. 日付取得・変換ロジック　日本時間YYYY-MM-DD
  const todayJST = new Date().toLocaleDateString('sv-SE', {
    timeZone: 'Asia/Tokyo',
  });

  // URLに日付があればそれを使用、なければ今日の日付を使用（DB送信用）
  const selectedDate = searchParams.get('date') || todayJST;

  // 画面表示用にフォーマット（YYYY/MM/DD (曜)）
  const displayDate = new Date(selectedDate).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short', // 'short' で (月) のような形式
    timeZone: 'Asia/Tokyo',
  });

  // 2. ユーザー一覧を保持するState
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // 3. APIから家族データを取得する処理
  useEffect(() => {
    const fetchFamilyMembers = async () => {
      try {
        setLoading(true);

        // JWTトークンを取得
        const token = await getCurrentToken();

        if (!token) {
          console.warn(
            'ログインユーザーが見つからないため、取得をスキップしました'
          );
          return;
        }

        // バックエンドAPIを叩く
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/users/members`,
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        );

        if (res.ok) {
          const data = await res.json();
          console.log('取得した家族メンバー:', data);
          setUsers(data); // Stateにセット
        } else {
          console.error('家族メンバーの取得に失敗しました:', res.status);
        }
      } catch (error) {
        console.error('API通信エラー:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFamilyMembers();
  }, []); // 初回レンダリング時のみ実行

  return (
    <div className="mx-auto max-w-4xl p-4 space-y-6">
      {/* タイトル・説明 */}
      <div className="text-center pt-6">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          <span style={{ color: '#FA6A6A' }}>
            {selectedDate === todayJST
              ? '今日の運動ポイントを'
              : `${displayDate} の運動ポイントを`}
          </span>
          <br className="md:hidden" />
          <span className="inline-flex items-center ml-2 text-gray-700">
            記録しよう🏃
          </span>
        </h1>
        <p className="text-gray-500 mt-2 text-sm md:text-base font-medium">
          1日1回 運動メニューに応じたポイントを記録して ポイントを貯めましょう
        </p>
      </div>

      {/* メインカード（メニューとフォームをひとまとめに）*/}
      <div className="mx-auto w-full rounded-xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm space-y-8">
        <div>
          <AIMessageCard />
        </div>

        {/* 運動メニュー表示エリア */}
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="mb-2 text-base text-gray-500">運動メニューの確認</h2>
          <p className="mb-2 text-sm text-gray-400">
            ※ 複数の運動メニューに取り組んだときは 合計ポイントを記録しましょう
          </p>
          <div className="text-sm text-gray-600 leading-relaxed">
            <ActivityMenuText />
          </div>
        </section>

        {/* 記録フォームエリア */}
        <section className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">
          <h2 className="mb-2 text-base text-gray-500">メンバーごとの記録</h2>

          {loading ? (
            <div className="py-10 text-center text-sm text-gray-500 animate-pulse">
              メンバー情報を読み込み中...
            </div>
          ) : (
            <ActivityRecordForm users={users} date={selectedDate} />
          )}
        </section>
      </div>
    </div>
  );
}

export default function ActivityPage() {
  console.log('ActivityPage RENDERED');

  return (
    <ProtectedRoute>
      <div className="home-bg min-h-screen pb-20">
        <AppShell>
          {/* useSearchParamsを使うコンポーネントはSuspenseで囲むのがNext.jsの推奨ルール */}
          <Suspense fallback={<div className="p-4">読み込み中...</div>}>
            <ActivityContent />
          </Suspense>
        </AppShell>
      </div>
    </ProtectedRoute>
  );
}
