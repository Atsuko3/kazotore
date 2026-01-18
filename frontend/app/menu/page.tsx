// UI-006：運動メニュー表示画面
'use client';

import { useEffect, useState } from 'react';
import AppShell from '@/components/common/AppShell';
import MenuList from '@/components/menu/MenuList';
import type { ActivityMenuByPoint } from '@/types';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

export default function ActivityMenuPage() {
  const [data, setData] = useState<ActivityMenuByPoint[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        setError(null);

        const apiBase = process.env.NEXT_PUBLIC_API_URL;
        if (!apiBase) throw new Error('NEXT_PUBLIC_API_URL が未設定です');

        const res = await fetch(`${apiBase}/api/activity-menus`);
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

  return (
    <ProtectedRoute>
      <div className="home-bg">
        <AppShell>
          <div className="p-4 pb-10 max-w-5xl mx-auto space-y-2">
            <div className="text-center pt-6">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-700">
                今日の運動を選ぼう🧘‍♀️
              </h1>
              <p className="text-gray-500 mt-2 text-sm md:text-base font-medium">
                負荷の大きい運動ほど 高いポイントがゲットできます（詳しくはページ下部に記載）
              </p>
            </div>

            <div className="mt-6 space-y-6">
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  エラー: {error}
                </div>
              )}

              {!error && data === null && (
                <div className="rounded-lg border bg-white/60 p-3 text-sm text-gray-600">
                  読み込み中...
                </div>
              )}

              {data && <MenuList data={data} />}

              {/* 説明（縦並び） */}
              <div className="flex flex-col gap-4">
                {/* ポイント計算ルール */}
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-6 w-6 rounded-full bg-blue-100 text-center text-sm leading-6 text-blue-700">
                      i
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-gray-600">
                        ポイント計算ルール
                      </p>
                      <div className="space-y-1 text-sm leading-relaxed text-gray-600">
                        <p>
                          ポイントは「メッツ（METs）×運動時間」を基準に算出しています。
                        </p>
                        <p>
                          家族で続けやすいように、負担が大きくなりすぎない形に調整しています。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* メッツとは */}
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-6 w-6 rounded-full bg-orange-100 text-center text-sm leading-6 text-orange-700">
                      i
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-gray-600">
                        メッツ（METs）とは？
                      </p>
                      <div className="space-y-1 text-sm leading-relaxed text-gray-600">
                        <p>身体活動の強さを表す指標です。</p>
                        <p>
                          座って安静にしている状態を「1メッツ」とし、活動が強いほど数値が大きくなります。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 厚労省リンク */}
              <div className="text-left text-sm text-gray-600">
                <p className="mb-1">※ メッツをもっと詳しく知りたい方はこちら</p>
                <p>
                  参考資料：
                  <a
                    href="https://kennet.mhlw.go.jp/information/information/dictionary/exercise/ys-004.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 text-blue-600 underline hover:text-blue-800"
                  >
                    厚生労働省 e-ヘルスネット｜メッツ（METs）とは
                  </a>
                </p>

                <p className="mt-1">
                  メッツ表：
                  <a
                    href="https://kennet.mhlw.go.jp/tools/wp/wp-content/themes/targis_mhlw/pdf/mets.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 text-blue-600 underline hover:text-blue-800"
                  >
                    メッツ表（PDF）
                  </a>
                </p>
              </div>
            </div>
          </div>
        </AppShell>
      </div>
    </ProtectedRoute>
  );
}
