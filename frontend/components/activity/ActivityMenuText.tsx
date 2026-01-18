//運動メニューの参考資料
'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ActivityMenuByPoint } from '@/types';

export default function ActivityMenuText() {
  const [data, setData] = useState<ActivityMenuByPoint[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        setError(null);
        const baseUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!baseUrl) throw new Error('NEXT_PUBLIC_API_URL が未設定です');

        const res = await fetch(`${baseUrl}/api/activity-menus`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json: ActivityMenuByPoint[] = await res.json();
        setData(json);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'unknown error');
        setData(null);
      }
    };
    fetchMenus();
  }, []);

  // 1〜10を必ず並べる（データが欠けても10行出す）
  const lines = useMemo(() => {
    const byPoint = new Map<number, string[]>();
    (data ?? []).forEach((g) => {
      byPoint.set(
        g.point,
        g.menus.map((m) => m.name)
      );
    });

    return Array.from({ length: 10 }, (_, i) => i + 1).map((point) => {
      const names = byPoint.get(point) ?? [];
      return { point, text: names.join('、') };
    });
  }, [data]);

  if (error) return <p className="text-sm text-red-600">エラー: {error}</p>;
  if (data === null)
    return <p className="text-sm text-gray-500">読み込み中...</p>;

  return (
    //開閉できる折りたたみUI
    <details
      className="mx-auto w-full max-w-3xl text-sm rounded-xl border border-amber-200/70 bg-amber-50/30 shadow-sm"
      // 変更：運動メニュー表と同じ「黄色カード＋角丸＋枠」に
    >
      <summary className="cursor-pointer select-none text-base font-semibold text-slate-800 px-4 py-3 bg-amber-50/10 hover:bg-amber-100/20">
        ポイント別の運動メニューを表示
      </summary>

      <div className="mt-2 space-y-1 px-4 md:px-8 text-base text-slate-900">
        {lines.map((l) => (
          <div key={l.point}>
            <span className="mr-1 w-6 text-center font-medium text-slate-900 inline-block">
              {l.point}
            </span>
            {l.text ? <span>: {l.text}</span> : <span>: </span>}
          </div>
        ))}
      </div>
    </details>
  );
}
