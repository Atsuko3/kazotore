'use client';

import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction';

import CalendarDay from '@/components/calendar/CalendarDay';
import MonthSelector from '@/components/calendar/MonthSelector';
import { activities, users } from '@/mocks/calendarData';
import { CalendarDayUser } from '@/types';

// userId → user 情報の辞書
const userMap = Object.fromEntries(users.map((u) => [u.id, u]));

// 日付ごとに users 配列をまとめる
const dayUsersMap: Record<string, CalendarDayUser[]> = {};

activities.forEach((activity) => {
  const user = userMap[activity.user_id];
  if (!user) return;

  if (!dayUsersMap[activity.date]) {
    dayUsersMap[activity.date] = [];
  }

  dayUsersMap[activity.date].push({
    userId: user.id,
    name: user.name,
    color: user.color,
    point: activity.point,
  });
});

const Calendar = () => {
  const router = useRouter();
  const calendarRef = useRef<FullCalendar | null>(null);

  // 日付クリック → activity ページ
  const handleDateClick = (arg: DateClickArg) => {
    router.push(`/activity?date=${arg.dateStr}`);
  };

  // 今日ボタン
  const handleToday = () => {
    calendarRef.current?.getApi().today();
  };

  // 月移動
  const handlePrev = () => calendarRef.current?.getApi().prev();
  const handleNext = () => calendarRef.current?.getApi().next();

  return (
    <div className="p-4">
      {/* MonthSelector にボタンを渡す */}
      <MonthSelector
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
      />

      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        dateClick={(arg) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (arg.date > today) return; // 未来日はクリック無効
          handleDateClick(arg);
        }}
        headerToolbar={false}
        dayCellClassNames={(arg) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const cellDate = arg.date;
          let classNames = '';

          // 今日
          if (cellDate.getTime() === today.getTime()) {
            classNames += 'bg-yellow-200 ';
          }

          // 未来日
          if (cellDate > today) {
            classNames += 'opacity-50 pointer-events-none ';
          }

          return classNames;
        }}
        dayCellContent={(arg) => (
          <CalendarDay
            date={arg.dayNumberText}
            users={dayUsersMap[arg.dateStr] ?? []}
          />
        )}
      />
    </div>
  );
};

export default Calendar;
