//UI-004：記録集計画面
'use client';

// app/dashboard/page.tsx
import React from 'react';
import Calendar from '@/components/calendar/Calendar';
import AppShell from '@/components/common/AppShell';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const DashboardPage: React.FC = () => {
  return (
    <ProtectedRoute>
      <div className="home-bg">
        <AppShell>
          <div className="p-4">
            <Calendar />
          </div>
        </AppShell>
      </div>
    </ProtectedRoute>
  );
};

export default DashboardPage;
