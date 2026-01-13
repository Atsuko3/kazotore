// app/dashboard/page.tsx
// UI-004：記録集計画面
'use client';

import React from 'react';
import Calendar from '@/components/calendar/Calendar';
import AppShell from '@/components/common/AppShell';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import AchievementPopup from '@/components/point/AchievementPopup';
import FamilyPointPieChart from '@/components/point/FamilyPointPieChart';
import { Button } from '@/components/common/Button';

const DashboardPage: React.FC = () => {
  const [authError, setAuthError] = React.useState(false);
  const authErrorTimerRef = React.useRef<NodeJS.Timeout | null>(null);
  const handleAuthError = () => {
    // すでに表示 or タイマー中なら何もしない

    if (authError || authErrorTimerRef.current) return;

    authErrorTimerRef.current = setTimeout(() => {
      setAuthError(true);
      // 500ms 後に認証エラー表示
      authErrorTimerRef.current = null; // ← 実行後は必ず null に
    }, 500);
  };

  // 認証エラー解除用関数
  const clearAuthErrorTimer = () => {
    if (authErrorTimerRef.current) {
      clearTimeout(authErrorTimerRef.current);
      // タイマーがセットされていればクリア
      authErrorTimerRef.current = null;
    }

    // 🔽 ここが超重要
    setAuthError(false);
  };

  return (
    <ProtectedRoute>
      <div className="home-bg">
        <AppShell>
          <div className="p-4 max-w-4xl mx-auto space-y-2">
            {/* メッセージエリア */}
            <div className="text-center pt-6">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                <span style={{ color: '#FA6A6A' }}>
                  家族みんなで 100 ポイントを
                </span>
                <br className="md:hidden" /> {/* スマホでは改行 */}
                <span className="inline-flex items-center ml-2 text-gray-700">
                  達成しよう✨
                </span>
              </h1>
              <p className="text-gray-500 mt-2 text-sm md:text-base font-medium">
                日々の運動の積み重ねが 家族の健康と未来の笑顔に繋がります
              </p>
            </div>

            {/* 🔽 認証エラー表示（Dashboardで1つに集約） */}

            {authError ? (
              <div className="space-y-6 p-4">
                {/* 👆 FamilyPointPieChart と同じ外側ラッパー */}

                <div className="rounded-xl bg-yellow-50 border border-yellow-200 p-6 md:p-8 text-center">
                  <p className="text-sm text-gray-500 mb-4">
                    セッションの有効期限が切れました。ページを更新してください。
                  </p>

                  <div className="flex justify-center">
                    <Button onClick={() => window.location.reload()}>
                      更新する
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <FamilyPointPieChart
                  onAuthError={handleAuthError}
                  onAuthSuccess={clearAuthErrorTimer}
                />
                <Calendar
                  onAuthError={handleAuthError}
                  onAuthSuccess={clearAuthErrorTimer}
                />
                <AchievementPopup />
              </>
            )}
          </div>
        </AppShell>
      </div>
    </ProtectedRoute>
  );
};

export default DashboardPage;
