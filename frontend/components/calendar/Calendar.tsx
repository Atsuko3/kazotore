// components/calendar/Calendar.tsx
'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

// 🔽 Firebase の auth インスタンスを直接インポート
import { auth } from '@/lib/firebase/config';
import CalendarDay from '@/components/calendar/CalendarDay';
import MonthSelector from '@/components/calendar/MonthSelector';
import { getCurrentToken } from '@/lib/firebase/auth';
import type { CalendarDayUser, CalendarApiResponse } from '@/types';

// 🔽 追加
type Props = {
  onAuthError?: () => void;
  onAuthSuccess?: () => void; // 👈 追加
};

export default function Calendar({ onAuthError, onAuthSuccess }: Props) {
  const router = useRouter();
  const calendarRef = useRef<FullCalendar | null>(null);
  // 🔽 追加：最後に取得した年月を記憶
  const lastFetchedRef = useRef<string | null>(null);
  const isFetchingRef = useRef(false);

  // 初期値は現在の年月
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1);
  const [dayUsersMap, setDayUsersMap] = useState<
    Record<string, CalendarDayUser[]>
  >({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // 認証エラーかどうか（再取得ボタン表示用）
  // const [authError, setAuthError] = useState(false);

  // カレンダー表示用データをAPIから取得する
  // 🔽 retried 引数を追加
  const fetchCalendarData = useCallback(
    async (year: number, month: number, retried = false) => {
      const monthStr = `${year}-${String(month).padStart(2, '0')}`;

      if (lastFetchedRef.current === monthStr && !retried) return;
      if (isFetchingRef.current && !retried) return;

      lastFetchedRef.current = monthStr;
      isFetchingRef.current = true;

      setLoading(true);
      setError(null);
      // setAuthError(false); ← Dashboard管理にするので不要（コメントアウト）

      try {
        // 🔽 修正：Firebaseの準備が整うまで待つ「確実な」待機
        const token = await new Promise<string | null>((resolve) => {
          // すでに準備ができていれば即取得
          if (auth.currentUser) {
            auth.currentUser.getIdToken().then(resolve);
            return;
          }
          // まだ準備中（あるいは未ログイン）なら、一度だけ状態変化を監視
          const unsubscribe = auth.onAuthStateChanged(async (user) => {
            unsubscribe(); // 監視を解除
            if (user) {
              const t = await user.getIdToken();
              resolve(t);
            } else {
              resolve(null);
            }
          });
          // 5秒経っても反応がなければタイムアウト
          setTimeout(() => resolve(null), 5000);
        });

        if (!token) {
          onAuthError?.();
          return;
        }

        // APIリクエスト実行
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/calendar?month=${monthStr}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: 'no-store',
          }
        );

        // ステータスコードに応じたメッセージ分岐
        if (res.status === 401 || res.status === 403) {
          if (!retried) {
            // 🔽 少し待って token を取り直す
            await new Promise((r) => setTimeout(r, 300));
            await fetchCalendarData(year, month, true);
            return;
          }

          // 🔽 2回目もダメなら本物の認証エラー
          onAuthError?.();
          return;
        }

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
        // ✅ 認証成功を通知
        onAuthSuccess?.();
      } catch (e) {
        console.error('カレンダー取得失敗:', e);
        setError(
          e instanceof Error ? e.message : '予期せぬエラーが発生しました'
        );
      } finally {
        isFetchingRef.current = false;
        setLoading(false);
      }
    },
    [onAuthError, onAuthSuccess]
  );

  // 表示年月が変わったらデータを取得（300ms遅延）
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCalendarData(currentYear, currentMonth);
    }, 300); // 👈 200〜400ms がベスト

    return () => clearTimeout(timer);
  }, [currentYear, currentMonth, fetchCalendarData]);

  const formatLocalDate = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  // ❌ Dashboardに集約するので使用しない
  // if (authError) {
  //   return (
  //     <div className="flex flex-col items-center justify-center h-64 gap-4">
  //       <p className="text-sm text-gray-600">
  //         認証に失敗しました。再ログインしてください。
  //       </p>
  //       <button
  //         onClick={() => fetchCalendarData(currentYear, currentMonth)}
  //         className="rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary/90"
  //       >
  //         再取得
  //       </button>
  //     </div>
  //   );
  // }

  // 通常エラー表示（認証以外）
  if (error) {
    return <div className="p-10 text-red-500 text-center">エラー: {error}</div>;
  }

  return (
    <div className="pt-2 pl-4 pr-4 pb-4">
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
