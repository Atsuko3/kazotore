// components/calendar/Calendar.tsx
'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

import CalendarDay from '@/components/calendar/CalendarDay';
import MonthSelector from '@/components/calendar/MonthSelector';
import { getCurrentToken } from '@/lib/firebase/auth';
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
  // 認証エラーかどうか（再取得ボタン表示用）
  const [authError, setAuthError] = useState(false);

  // カレンダー表示用データをAPIから取得する
  const fetchCalendarData = useCallback(async (year: number, month: number) => {
    const monthStr = `${year}-${String(month).padStart(2, '0')}`;

    setLoading(true);
    setError(null);
    setAuthError(false);

    try {
      // FirebaseのIDトークンを取得（他APIと共通処理）
      const token = await getCurrentToken();
      if (!token) {
        setAuthError(true);
        throw new Error('ログインセッションが切れました');
      }

      // カレンダーAPIを呼び出し
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/calendar?month=${monthStr}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: 'no-store',
        }
      );

      // 認証エラーは専用ハンドリング（再取得ボタン表示）
      if (res.status === 401 || res.status === 403) {
        setAuthError(true);
        throw new Error('認証に失敗しました');
      }

      if (!res.ok) {
        throw new Error(`サーバーエラー: ${res.status}`);
      }

      // レスポンスを日付ごとのMapに変換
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

  // 認証エラー時は再取得ボタンを表示（FamilyPointPieChartとUI統一）
  if (authError) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-sm text-gray-600">
          認証に失敗しました。再ログインしてください。
        </p>
        <button
          onClick={() => fetchCalendarData(currentYear, currentMonth)}
          className="rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary/90"
        >
          再取得
        </button>
      </div>
    );
  }

  // 通常エラー表示（認証以外）
  if (error) {
    return <div className="p-10 text-red-500 text-center">エラー: {error}</div>;
  }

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
