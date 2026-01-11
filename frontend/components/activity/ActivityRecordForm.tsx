// 運動記録画面（UI-005）の記録フォーム

'use client';
console.log('ActivityRecordForm RENDERED');

import { useState, useEffect } from 'react';
import PointSelector from './PointSelector';
import { Button } from '@/components/common/Button';
import type { User, Activity } from '@/types';
import { getCurrentToken } from '@/lib/firebase/auth';

// 各メンバーの 今日の記録状態
type RecordState = {
  point?: number; // 選択中のポイント
  activityId?: number; // DBのactivity.id
};

// props：家族メンバー一覧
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

// コンポーネント読み込み時（または日付変更時）に既存の記録を取得する
  useEffect(() => {
    const fetchExistingRecords = async () => {
      try {
        const token = await getCurrentToken();
        // 指定した日付の全記録を取得するAPIを叩く
        // users/membersのレスポンスに運動記録が含まれていない場合、ここで日付指定で取得します
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activity?date=${date}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data: Activity[] = await res.json();
          console.log("DBから取得したデータ:", data);
          // 取得したデータをrecordsステートにマッピング
          const initialRecords: Record<string, RecordState> = {};
          data.forEach((act) => {
            if (act.user_id) {
              initialRecords[act.user_id] = {
                point: act.point,
                activityId: act.id, // ここでactivityIdがセットされるので削除が可能になる
              };
            }
          });
          setRecords(initialRecords);
        }
      } catch (error) {
        console.error("既存記録の取得失敗:", error);
      }
    };

    if (users.length > 0) {
      fetchExistingRecords();
    }
  }, [date, users]); // 日付やユーザー一覧が変わったら再取得

  if (!users || users.length === 0) {
    return <div className="p-4 text-center text-gray-500">表示できるメンバーがいません</div>;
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
  
    try {
      const token = await getCurrentToken(); // トークン取得
      const activity: Activity = {
        user_id: userId,
        point,
        date: date,
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activity`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(activity),
      });

      if (!res.ok) throw new Error('保存に失敗しました');

      const data = await res.json();
      setRecords((prev) => ({
        ...prev,
        [userId]: { point, activityId: data.id },
      }));

      alert('運動記録を保存しました！');
    } catch (error) {
      console.error(error);
      alert('エラーが発生しました');
    }
  };

  // 削除（DELETE /api/activity/{id}）
  const handleDelete = async (userId: string) => {
    const activityId = records[userId]?.activityId;
    if (!activityId) {
      alert('削除できる記録がありません');
      return;
    }
  if (!confirm('この記録を削除してもよろしいですか？')) return;

    try {
      const token = await getCurrentToken();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/activity/${activityId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error('削除に失敗しました');

      // ステートを更新して画面から選択状態を消す
      setRecords((prev) => {
        const next = { ...prev };
        delete next[userId];
        return next;
      });

      alert('運動記録を削除しました！');
    } catch (error) {
      console.error(error);
      alert('削除に失敗しました');
    }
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
            className="flex items-center gap-4 rounded-md border border-gray-200 bg-white p-3"
          >
            {/* 色付き丸アイコン */}
            <div
              className="h-8 w-8 shrink-0 rounded-full border border-gray-200"
              style={{ backgroundColor: user.color }}
            />

            {/* ユーザー名 */}
            <div className="w-24 text-sm font-semibold text-gray-800">{user.name}</div>

            {/* ポイント選択 */}
            <PointSelector
              value={record?.point}
              onChange={(point) => handlePointChange(user.id, point)}
            />

            {/* ボタン */}
            <div className="ml-auto flex gap-2">
              <Button
                size="sm"
                color="gray"
                onClick={() => handleDelete(user.id)}
              >
                削除
              </Button>

              <Button
                size="sm"
                onClick={() => handleSave(user.id)}
              >
                記録・更新
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
