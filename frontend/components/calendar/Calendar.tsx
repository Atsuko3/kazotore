// components/calendar/Calendar.tsx
'use client';

import React, { useRef, useState, useEffect } from 'react';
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

  if (!dayUsersMap[activity.date]) dayUsersMap[activity.date] = [];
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

  // カレンダーの表示年月を state で管理
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1); // 1〜12

  // FullCalendar の現在表示月を state に同期
  const updateCurrentMonthYear = () => {
    const cal = calendarRef.current?.getApi();
    if (!cal) return;
    const date = cal.getDate();
    setCurrentYear(date.getFullYear());
    setCurrentMonth(date.getMonth() + 1);
  };

  // 日付クリック → activity ページ
  const handleDateClick = (arg: DateClickArg) => {
    router.push(`/activity?date=${arg.dateStr}`);
  };

  // 今日ボタン
  const handleToday = () => {
    calendarRef.current?.getApi().today();
    updateCurrentMonthYear();
  };

  // 月移動
  const handlePrev = () => {
    calendarRef.current?.getApi().prev();
    updateCurrentMonthYear();
  };
  const handleNext = () => {
    calendarRef.current?.getApi().next();
    updateCurrentMonthYear();
  };

  const formatLocalDate = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0'); // 月は0始まり
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  return (
    <div className="p-4">
      {/* 年月表示とボタン */}
      <MonthSelector
        year={currentYear}
        month={currentMonth}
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
        dayCellContent={(arg) => {
          const dateKey = formatLocalDate(arg.date); // ローカル日付で取得
          console.log(dateKey, dayUsersMap[dateKey]);
          return (
            <CalendarDay
              date={arg.dayNumberText}
              users={dayUsersMap[dateKey] ?? []}
            />
          );
        }}
      />
    </div>
  );
};

export default Calendar;
