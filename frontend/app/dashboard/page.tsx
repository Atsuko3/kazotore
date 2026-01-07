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
          <div className="p-4">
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
