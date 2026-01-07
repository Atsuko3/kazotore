// 運動記録画面（UI-005）の記録フォーム

'use client';
console.log('ActivityRecordForm RENDERED');

import { useState } from 'react';
import PointSelector from './PointSelector';
import { Button } from '@/components/common/Button';
import type { User, Activity } from '@/types';

// 各メンバーの 今日の記録状態
type RecordState = {
  point?: number; // 選択中のポイント
  activityId?: number; // DBのactivity.id
};

//props：家族メンバー一覧
type ActivityRecordFormProps = {
  users: User[];
  date: string;
};

// UI-005：運動記録画面の記録フォーム
export default function ActivityRecordForm({
  users = [],
  date,
}: ActivityRecordFormProps) {
  const [records, setRecords] = useState<Record<string, RecordState>>({});

  if (!users || users.length === 0) {
    return <div>ユーザーを読み込み中...</div>;
  }
  
  // ポイントが選択されたとき
  const handlePointChange = (userId: string, point: number) => {
    setRecords((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        point,
      },
    }));
  };

  // 記録・更新（POST /api/activity）
  const handleSave = async (userId: string) => {
    const point = records[userId]?.point;
    if (!point) {
      alert('ポイントを選択してください');
      return;
    }
  
    const activity: Activity = {
      user_id: userId,
      point,
      date: date,
    };
    console.log(activity)
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/activity`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(activity),
      }
    );

    if (!res.ok) {
      alert('記録に失敗しました');
      return;
    }

    const data = await res.json();
    // POST成功後DBのactivity.idを保存
    setRecords((prev) => ({
      ...prev,
      [userId]: {
        point,
        activityId: data.id,
      },
    }));

    alert('運動記録を保存しました！');
  };

  // 更新（PUT /api/activity/{id}）
  // const handleUpdate = async (userId: string) => {
  //   const record = records[userId];
  //   if (!record?.activityId || !record.point) {
  //     alert('更新できる記録がありません');
  //     return;
  //   }

  //   const res = await fetch( `${process.env.NEXT_PUBLIC_API_URL}/api/activity/${record.activityId}`, {
  //     method: 'PUT',
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({
  //       point: record.point,
  //     }),
  //   });

  //   if (!res.ok) {
  //     alert('更新に失敗しました');
  //     return;
  //   }

  //   alert('運動記録を更新しました！');
  // };


  // 削除（DELETE /api/activity/{id}）
  const handleDelete = async (userId: string) => {
    const activityId = records[userId]?.activityId;
    if (!activityId) {
      alert('削除できる記録がありません');
      return;
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/activity/${activityId}`,
      {
        method: 'DELETE',
      }
    );

    if (!res.ok) {
      alert('削除に失敗しました');
      return;
    }

    // フロントの状態も削除
    setRecords((prev) => {
      const next = { ...prev };
      delete next[userId];
      return next;
    });

    alert('運動記録を削除しました！');
  };


// UI
  return (
    <div className="space-y-4">
      {/* 家族メンバーごとに1行ずつ表示 */}
      {users.map((user) => {
        const record = records[user.id];

        return (
          <div
            key={user.id}
            className="flex items-center gap-3 rounded border p-3"
          >
            {/* 色付き丸アイコン */}
            <div
              className="h-8 w-8 rounded-full"
              style={{ backgroundColor: user.color }}
            />

            {/* ユーザー名 */}
            <div className="w-24 text-sm font-medium">{user.name}</div>

            {/* ポイント選択 */}
            <PointSelector
              value={record?.point}
              onChange={(point) => handlePointChange(user.id, point)}
            />

            {/* ボタン（左から：削除 → 更新 → 記録） */}
            <div className="flex gap-2">
              <Button
                size="sm"
                color="gray"
                onClick={() => handleDelete(user.id)}
              >
                削除
              </Button>

              <Button
                size="sm"
                color="dark"
                onClick={() => handleSave(user.id)}
              >
                更新
              </Button>

              <Button
                size="sm"
                onClick={() => handleSave(user.id)}
              >
                記録
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
