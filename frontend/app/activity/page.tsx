// UI-005：運動メニューの参考資料・運動記録
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation'; 
import ActivityRecordForm from '@/components/activity/ActivityRecordForm';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import ActivityMenuText from '@/components/activity/ActivityMenuText';
import AppShell from '@/components/common/AppShell';
import type { User } from "@/types";

// 仮データ（DB / API が来たら差し替え）
const users: User[] = [
  {
    id: '682e27e1-1cb2-4685-9c2b-98e8c08e1ae5',
    family_id: 'b6f62fbb-3aed-4459-93d3-5ecacaedc795',
    name: '田中一郎',
    color: '#69D95F',
    birthday: '1987-08-23',
  },
    {
    id: '8350fc56-c436-47e3-b764-f5c47b924e51',
    family_id: 'b6f62fbb-3aed-4459-93d3-5ecacaedc795',
    name: '田中花子',
    color: '#FA6A6A',
    birthday: '1987-04-15',
  },
  {
    id: 'b2920ce9-fb34-454f-b616-1827e55df575',
    family_id: 'b6f62fbb-3aed-4459-93d3-5ecacaedc795',
    name: '田中太郎',
    color: '#F2D97E',
    birthday: '2018-03-10',
  },
];

// クエリパラメータを取得する内側のコンポーネント
function ActivityContent() {
  const searchParams = useSearchParams();
  
  // URLの ?date=YYYY-MM-DD を取得。なければ今日の YYYY-MM-DD
  const selectedDate = searchParams.get('date') || new Date().toISOString().slice(0, 10);
  console.log("URLから取得した日付:", selectedDate);
  
  return (
    <div className="space-y-6 p-4">
      {/*タイトル・説明*/}
      <div>
        <h1 className="text-lg font-bold">
          {selectedDate === new Date().toISOString().slice(0, 10) 
            ? "運動のポイントを記録しよう！" 
            : `${selectedDate} の運動を記録中`}
        </h1>
      </div>

      {/*運動メニュー表示エリア*/}
      <div className="rounded border p-3 text-sm text-gray-500">
        <ActivityMenuText />
      </div>

      {/*運動記録フォーム：dateプロパティを追加*/}
      <ActivityRecordForm users={users} date={selectedDate} />
    </div>
  );
}

export default function ActivityPage() {
  console.log('ActivityPage RENDERED');

    return (
    <ProtectedRoute>
      <div className="home-bg">
        <AppShell>
          {/*useSearchParamsを使うコンポーネントはSuspenseで囲むのがNext.jsの推奨ルール*/}
          <Suspense fallback={<div className="p-4">読み込み中...</div>}>
            <ActivityContent />
          </Suspense>
        </AppShell>
      </div>
    </ProtectedRoute>
  );
}
