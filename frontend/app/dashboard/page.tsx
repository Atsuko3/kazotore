// app/dashboard/page.tsx
// UI-004：記録集計画面
'use client';

import React from 'react';
import Calendar from '@/components/calendar/Calendar';
import AppShell from '@/components/common/AppShell';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import AchievementPopup from '@/components/point/AchievementPopup';
import FamilyPointPieChart from '@/components/point/FamilyPointPieChart';

const DashboardPage: React.FC = () => {
  return (
    <ProtectedRoute>
      <div className="home-bg">
        <AppShell>
          <div className="p-4 max-w-4xl mx-auto space-y-6">
            {/* メッセージエリア */}
            <div className="text-center pt-6">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                <span style={{ color: '#FA6A6A' }}>
                  家族みんなで 100 ポイントを
                </span>
                <br className="md:hidden" /> {/* スマホでは改行 */}
                <span className="inline-flex items-center ml-2 text-gray-700">
                  達成しよう！ ✨
                </span>
              </h1>
              <p className="text-gray-500 mt-2 text-sm md:text-base font-medium">
                日々の運動の積み重ねが、家族の健康と未来の笑顔に繋がります。
              </p>
            </div>
            <FamilyPointPieChart />
            <Calendar />
            <AchievementPopup />
          </div>
        </AppShell>
      </div>
    </ProtectedRoute>
  );
};

export default DashboardPage;
