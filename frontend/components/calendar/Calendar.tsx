// components/calendar/Calendar.tsx
'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

import CalendarDay from '@/components/calendar/CalendarDay';
import MonthSelector from '@/components/calendar/MonthSelector';
import type { CalendarDayUser, CalendarApiResponse } from '@/types';

export default function Calendar() {
  const router = useRouter();
  const calendarRef = useRef<FullCalendar | null>(null);

  // 初期値は現在の年月
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1);
  const [dayUsersMap, setDayUsersMap] = useState<
    Record<string, CalendarDayUser[]>
  >({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // データ取得関数を定義
  const fetchCalendarData = useCallback(async (year: number, month: number) => {
    const monthStr = `${year}-${String(month).padStart(2, '0')}`;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `http://localhost:8000/api/calendar?month=${monthStr}`,
        {
          cache: 'no-store',
        }
      );
      if (!res.ok) throw new Error(`サーバーエラー: ${res.status}`);

      const data: CalendarApiResponse = await res.json();
      const map: Record<string, CalendarDayUser[]> = {};
      data.forEach((item) => {
        map[item.date] = item.users.map((u) => ({
          userId: u.user_id,
          name: u.name,
          color: u.color,
          point: u.point,
        }));
      });
      setDayUsersMap(map);
    } catch (e) {
      console.error('カレンダー取得失敗:', e);
      setError(e instanceof Error ? e.message : '予期せぬエラーが発生しました');
    } finally {
      setLoading(false);
    }
  }, []);

  // 1. useEffect は「年月」が変わったときだけ動く
  useEffect(() => {
    fetchCalendarData(currentYear, currentMonth);
  }, [currentYear, currentMonth, fetchCalendarData]);

  const formatLocalDate = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  if (error)
    return <div className="p-10 text-red-500 text-center">エラー: {error}</div>;

  return (
    <div className="p-4">
      <MonthSelector
        year={currentYear}
        month={currentMonth}
        onPrev={() => calendarRef.current?.getApi().prev()}
        onNext={() => calendarRef.current?.getApi().next()}
        onToday={() => calendarRef.current?.getApi().today()}
      />

      <div className={loading ? 'opacity-50 pointer-events-none' : ''}>
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={false}
          // 表示範囲が変わった時だけ発火させる
          datesSet={(arg) => {
            const targetDate = arg.view.calendar.getDate();
            const newYear = targetDate.getFullYear();
            const newMonth = targetDate.getMonth() + 1;

            // 重要: 値が本当に変わった時だけStateを更新する（無限ループ防止）
            if (newYear !== currentYear || newMonth !== currentMonth) {
              setCurrentYear(newYear);
              setCurrentMonth(newMonth);
            }
          }}
          dateClick={(arg) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (arg.date > today) return;
            router.push(`/activity?date=${arg.dateStr}`);
          }}
          dayCellClassNames={(arg) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return arg.date > today ? 'opacity-50 pointer-events-none' : '';
          }}
          dayCellContent={(arg) => {
            const dateKey = formatLocalDate(arg.date);
            return (
              <CalendarDay
                date={arg.dayNumberText}
                users={dayUsersMap[dateKey] ?? []}
              />
            );
          }}
        />
      </div>
    </div>
  );
}
