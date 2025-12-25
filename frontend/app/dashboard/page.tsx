//UI-004：記録集計画面

// app/dashboard/page.tsx
import React from 'react';
import Calendar from '@/components/calendar/Calendar';

const DashboardPage: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">カレンダー</h1>
      <Calendar />
    </div>
  );
};

export default DashboardPage;
