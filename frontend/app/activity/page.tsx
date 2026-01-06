// UI-005：運動メニューの参考資料・運動記録
'use client';

import ActivityRecordForm from '@/components/activity/ActivityRecordForm';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import ActivityMenuText from '@/components/activity/ActivityMenuText';
import AppShell from '@/components/common/AppShell';
//import type { Member } from "@/types/family";

// frontend/types/family.tsへ移動予定
export type Member = {
  id: number;
  name: string;
  color: string;
};

// 仮データ（DB / API が来たら差し替え）
const members: Member[] = [
  { id: 1, name: '父', color: '#69D95f' },
  { id: 2, name: '母', color: '#FA6A6A' },
  { id: 3, name: '子', color: '#F2D97E' },
];

export default function ActivityPage() {
  return (
    <ProtectedRoute>
      <div className="home-bg">
        <AppShell>
          <div className="space-y-6 p-4">
            {/*タイトル・説明*/}
            <div>
              <h1 className="text-lg font-bold">
                今日の運動のポイントを記録しよう！
              </h1>
            </div>

            {/*運動メニュー表示エリア*/}
            <div className="rounded border p-3 text-sm text-gray-500">
              <ActivityMenuText />
            </div>

            {/*運動記録フォーム*/}
            <ActivityRecordForm members={members} />
          </div>
        </AppShell>
      </div>
    </ProtectedRoute>
  );
}