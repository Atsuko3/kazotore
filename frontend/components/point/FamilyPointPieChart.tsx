// frontend/components/point/FamilyPointPieChart.tsx
'use client';

import { useEffect, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Label,
} from 'recharts';

// 🔽 Firebase の auth インスタンスを直接インポート
import { auth } from '@/lib/firebase/config';
import { getCurrentToken } from '@/lib/firebase/auth';
import type { ActivityPointSummary } from '@/types';
import PointDisplay from './PointDisplay';

// backend から返ってくるレスポンスの「そのままの形」
// snake_case → camelCase 変換専用で使用する
type RawActivitySummary = {
  personal: {
    user_id: string;
    point: number;
  };
  family: {
    family_total_point: number;
    goal: number;
    members: {
      user_id: string;
      name: string;
      color: string;
      point: number;
    }[];
  };
  just_achieved: boolean;
};

type Props = {
  onAuthError?: () => void;
  onAuthSuccess?: () => void; // 👈 追加
};

export default function FamilyPointPieChart({
  onAuthError,
  onAuthSuccess,
}: Props) {
  // frontend で使うのは camelCase に変換後の型のみ
  const [data, setData] = useState<ActivityPointSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchSummary = async (retried = false) => {
    try {
      setLoading(true);
      setError(null); // 再試行時にエラーをクリア

      // 🔽 修正：Firebase の初期化（Auth状態の確定）を待つプロミス
      const token = await new Promise<string | null>((resolve) => {
        // すでに準備ができていればすぐトークンを返す
        if (auth.currentUser) {
          auth.currentUser.getIdToken().then(resolve);
          return;
        }
        // まだ準備中なら、準備ができた瞬間にトークンを返す
        const unsubscribe = auth.onAuthStateChanged(async (user) => {
          unsubscribe(); // 1回受け取ったら監視をやめる
          if (user) {
            const t = await user.getIdToken();
            resolve(t);
          } else {
            resolve(null);
          }
        });
        // 3秒経っても反応がなければ諦める
        setTimeout(() => resolve(null), 3000);
      });

      if (!token) {
        onAuthError?.(); // トークンが取れなければエラー通知
        return;
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/activity-summary`,
        {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        }
      );

      // ステータスコードに応じたメッセージ分岐
      if (res.status === 401) {
        // まだリトライしていなければ、1回だけ再試行
        if (!retried) {
          await fetchSummary(true);
          return;
        }
        // 🔽 ここを変更
        onAuthError?.();
        return;
      }

      if (!res.ok) {
        if (res.status === 404)
          throw new Error('データが見つかりませんでした。');
        throw new Error(
          'データの取得に失敗しました。時間をおいて再度お試しください。'
        );
      }

      // backend レスポンスは RawActivitySummary 型として受け取る
      const json: RawActivitySummary = await res.json();

      // snake_case → camelCase に変換（境界はここだけ）
      const converted: ActivityPointSummary = {
        personal: {
          userId: json.personal.user_id,
          point: json.personal.point,
        },
        family: {
          familyTotalPoint: json.family.family_total_point,
          goal: json.family.goal,
          members: json.family.members.map((m) => ({
            userId: m.user_id,
            userName: m.name,
            color: m.color,
            point: m.point,
          })),
        },
        justAchieved: json.just_achieved,
      };

      // 変換後データを state に保存
      setData(converted);

      // ✅ 認証成功を通知
      onAuthSuccess?.();
    } catch (err) {
      console.error('Fetch error:', err);
      setError(
        err instanceof Error ? err.message : '予期せぬエラーが発生しました'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  // ローディング中
  if (loading)
    return (
      <div className="flex justify-center p-10">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 rounded-full border-t-transparent"></div>
      </div>
    );

  // ❌ ここでUIを出していたが、Dashboardに任せるように変更
  // if (error)
  //   return (
  //     <div className="rounded-xl bg-red-50 p-6 text-center border border-red-200">
  //       <p className="text-red-600 mb-4">{error}</p>
  //       <button
  //         onClick={() => fetchSummary()}
  //         className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
  //       >
  //         再試行する
  //       </button>
  //     </div>
  //   );

  if (!data) return null;

  const total = data.family.familyTotalPoint;
  const goal = data.family.goal;

  // 「残り」の値を計算（目標を超えている場合は0）
  const remainingPoint = Math.max(0, goal - total);

  // グラフ用データの作成
  // 既存のメンバーデータに、グレーの「残り」枠を追加して1つの配列にする
  const chartData = [
    ...data.family.members,
    {
      userId: 'remaining-part',
      userName: '目標まで残り',
      point: remainingPoint,
      color: '#f3f4f6', // gray-100（背景用のグレー）
    },
  ];

  return (
    <div className="space-y-6 p-4">
      {/* 家族ポイント円グラフ */}
      {/* flex-col で縦並び、md:flex-row でPC時に横並び */}
      <div className="rounded-xl bg-white p-6 md:p-8 border border-gray-200 shadow-sm flex flex-col md:flex-row gap-6">
        {/* 1つ目のブロック：スマホでは幅100%、PCでは50% */}
        <div className="w-full md:w-1/2">
          {/* 個人ポイント表示 */}
          <PointDisplay members={data.family.members} />
        </div>

        {/* 2つ目のブロック：スマホでは幅100%、PCでは50% */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <p className="mb-2 text-base text-gray-500">
            ポイント達成状況（{total}/{goal} pt）
          </p>

          {/* ResponsiveContainerを使う場合は、高さ(height)の指定が必須です */}
          <div className="w-full h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData} // 統合したデータを使用
                  dataKey="point"
                  nameKey="userName"
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  // 目標達成後（remainingPointが0）は隙間をなくすと綺麗
                  paddingAngle={remainingPoint > 0 ? 5 : 0}
                  startAngle={90}
                  endAngle={-270}
                  isAnimationActive={true} // アニメーションを活かす
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.userId} fill={entry.color} stroke="none" />
                  ))}

                  <Label
                    value={`${total}pt`}
                    position="center"
                    style={{
                      fontSize: '24px',
                      fontWeight: 'bold',
                      fill: '#1f2937',
                    }}
                  />
                </Pie>
                {/* ツールチップを表示しないように設定 */}
                <Tooltip content={() => null} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
