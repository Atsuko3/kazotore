// components/calendar/Calendar.tsx
'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction';

import CalendarDay from '@/components/calendar/CalendarDay';
import MonthSelector from '@/components/calendar/MonthSelector';
import type { CalendarDayUser, CalendarApiResponse } from '@/types';

export default function Calendar() {
  const router = useRouter();
  const calendarRef = useRef<FullCalendar | null>(null);

  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1);
  const [dayUsersMap, setDayUsersMap] = useState<
    Record<string, CalendarDayUser[]>
  >({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // カレンダーの表示月が切り替わった時に状態を同期する
  const updateCurrentMonthYear = () => {
    const cal = calendarRef.current?.getApi();
    if (!cal) return;
    const date = cal.getDate();
    setCurrentYear(date.getFullYear());
    setCurrentMonth(date.getMonth() + 1);
  };

  useEffect(() => {
    const monthStr = `${currentYear}-${String(currentMonth).padStart(2, '0')}`;

    const fetchCalendar = async () => {
      setLoading(true);
      setError(null);
      try {
        // family_id を含めず、month のみでリクエスト
        const res = await fetch(
          `http://localhost:8000/api/calendar?month=${monthStr}`,
          {
            cache: 'no-store',
          }
        );

        if (!res.ok) throw new Error(`サーバーエラー: ${res.status}`);

        const data: CalendarApiResponse = await res.json();

        // 日付をキーにした Map に変換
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
        setError(
          e instanceof Error ? e.message : '予期せぬエラーが発生しました'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCalendar();
  }, [currentYear, currentMonth]);

  // ヘルパー: Dateオブジェクトを "YYYY-MM-DD" 形式の文字列にする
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
        onPrev={() => calendarRef.current?.getApi().prev()} // 命令だけ出す
        onNext={() => calendarRef.current?.getApi().next()} // 命令だけ出す
        onToday={() => calendarRef.current?.getApi().today()} // 命令だけ出す
      />

      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={false}
        // 表示月が切り替わった時に発火し、Stateを更新する
        datesSet={(arg) => {
          const targetDate = arg.view.calendar.getDate();
          setCurrentYear(targetDate.getFullYear());
          setCurrentMonth(targetDate.getMonth() + 1);
        }}
        // 未来日のクリック制限
        dateClick={(arg) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (arg.date > today) return;
          router.push(`/activity?date=${arg.dateStr}`);
        }}
        // セルのスタイル制御
        dayCellClassNames={(arg) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return arg.date > today ? 'opacity-50 pointer-events-none' : '';
        }}
        // カスタムセルのレンダリング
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
  );
}
