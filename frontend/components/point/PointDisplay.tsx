// frontend/components/point/PointDisplay.tsx
'use client';

import type { DailyUserPoint } from '@/types';

type PointDisplayProps = {
  // 家族メンバーそれぞれの累計ポイント一覧
  members: DailyUserPoint[];
};

export default function PointDisplay({ members }: PointDisplayProps) {
  return (
    <>
      <p className="mb-3 text-base text-gray-500">家族それぞれのポイント</p>

      <ul className="space-y-2">
        {members.map((member) => (
          <li
            key={member.userId}
            className="flex items-center justify-between text-sm border border-gray-200 p-4 rounded-lg"
          >
            {/* 色付き● + 名前 */}
            <div className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: member.color }}
              />
              <span className="font-medium">{member.userName}</span>
            </div>

            {/* 個人の累計ポイント */}
            <span className="font-semibold">{member.point} pt</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-gray-400">
        ※ 100ポイント達成後、超えた分は次に持ち越されます
      </p>
    </>
  );
}
