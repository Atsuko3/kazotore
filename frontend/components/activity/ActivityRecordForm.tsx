// 運動記録画面（UI-005）の記録フォーム

'use client';

import { useState } from 'react';
import PointSelector from './PointSelector';
//import type { Member } from "@/types/family";

// frontend/types/family.tsへ移動予定
export type Member = {
  id: number;
  name: string;
  color: string;
};

// 各メンバーの 今日の記録状態
type RecordState = {
  point?: number; // 選択中のポイント
  recordId?: number; //FastAPI / DB が発行した activity.id
};

//props：家族メンバー一覧
type ActivityRecordFormProps = {
  members: Member[];
};

// UI-005：運動記録画面の記録フォーム
export default function ActivityRecordForm({
  members,
}: ActivityRecordFormProps) {
  const [records, setRecords] = useState<Record<number, RecordState>>({});

  // ポイントが選択されたとき
  const handlePointChange = (memberId: number, point: number) => {
    setRecords((prev) => ({
      ...prev,
      [memberId]: {
        ...prev[memberId],
        point,
      },
    }));
  };

  // 記録（POST /activity）
  const handleCreate = async (memberId: number) => {
    const point = records[memberId]?.point;
    if (!point) {
      alert('ポイントを選択してください');
      return;
    }

    const res = await fetch('http://localhost:8000/activity', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        member_id: memberId,
        point,
      }),
    });

    const data = await res.json();

    setRecords((prev) => ({
      ...prev,
      [memberId]: {
        point,
        recordId: data.id,
      },
    }));

    alert('運動を記録しました！');
  };

  // 更新（PUT /activity/{id}）
  const handleUpdate = async (memberId: number) => {
    const record = records[memberId];
    if (!record?.recordId || !record.point) {
      alert('更新できる記録がありません');
      return;
    }

    await fetch(`http://localhost:8000/activity/${record.recordId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        point: record.point,
      }),
    });

    alert('運動記録を更新しました！');
  };

  // 削除（DELETE /activity/{id}）
  const handleDelete = async (memberId: number) => {
    const recordId = records[memberId]?.recordId;
    if (!recordId) {
      alert('削除できる記録がありません');
      return;
    }

    await fetch(`http://localhost:8000/activity/${recordId}`, {
      method: 'DELETE',
    });

    setRecords((prev) => {
      const next = { ...prev };
      delete next[memberId];
      return next;
    });

    alert('運動記録を削除しました！');
  };

  return (
    <div className="space-y-4">
      {/* 家族メンバーごとに1行ずつ表示 */}
      {members.map((member) => {
        const record = records[member.id];

        return (
          <div
            key={member.id}
            className="flex items-center gap-3 rounded border p-3"
          >
            {/* 色付き丸アイコン */}
            <div
              className="h-8 w-8 rounded-full"
              style={{ backgroundColor: member.color }}
            />

            {/* ユーザー名 */}
            <div className="w-24 text-sm font-medium">{member.name}</div>

            {/* ポイント選択 */}
            <PointSelector
              value={record?.point}
              onChange={(point) => handlePointChange(member.id, point)}
            />

            {/* ボタン（左から：削除 → 更新 → 記録） */}
            <div className="flex gap-1">
              <button
                onClick={() => handleDelete(member.id)}
                className="rounded bg-gray-300 px-2 py-1 text-xs"
              >
                削除
              </button>

              <button
                onClick={() => handleUpdate(member.id)}
                className="rounded bg-green-300 px-2 py-1 text-xs text-white"
              >
                更新
              </button>

              <button
                onClick={() => handleCreate(member.id)}
                className="rounded bg-blue-500 px-2 py-1 text-xs text-white"
              >
                記録
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
