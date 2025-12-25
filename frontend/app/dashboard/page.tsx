//UI-004：記録集計画面

// app/dashboard/page.tsx
import React from 'react';
import Calendar from '@/components/calendar/Calendar';
import AppShell from '@/components/common/AppShell';

const DashboardPage: React.FC = () => {
  return (
    <AppShell>
      <div className="p-4">
        <Calendar />
      </div>
    </AppShell>
  );
};

export default DashboardPage;
