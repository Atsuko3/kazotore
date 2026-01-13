// 運動記録画面（UI-005）の記録フォーム

'use client';
console.log('ActivityRecordForm RENDERED');

import { useState, useEffect } from 'react';
import PointSelector from './PointSelector';
import { Button } from '@/components/common/Button';
import SuccessAlert from '@/components/common/SuccessAlert';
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

  // 通知管理用のStateを追加
  const [alert, setAlert] = useState<{
    show: boolean;
    message: string;
    color: 'blue' | 'green' | 'red';
  }>({
    show: false,
    message: '',
    color: 'green',
  });

  // コンポーネント読み込み時（または日付変更時）に既存の記録を取得する
  useEffect(() => {
    const fetchExistingRecords = async () => {
      try {
        const token = await getCurrentToken();
        // 指定した日付の全記録を取得するAPIを叩く
        // users/membersのレスポンスに運動記録が含まれていない場合、ここで日付指定で取得する
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/activity?date=${date}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.ok) {
          const data: Activity[] = await res.json();
          console.log('DBから取得したデータ:', data);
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
        console.error('既存記録の取得失敗:', error);
      }
    };

    if (users.length > 0) {
      fetchExistingRecords();
    }
  }, [date, users]); // 日付やユーザー一覧が変わったら再取得

  if (!users || users.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        表示できるメンバーがいません
      </div>
    );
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
      setAlert({
        show: true,
        message: 'ポイントを選択してください',
        color: 'red',
      });
      return;
    }

    try {
      const token = await getCurrentToken();
      const activity: Activity = {
        user_id: userId,
        point,
        date: date,
      };

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/activity`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(activity),
        }
      );

      if (!res.ok) throw new Error('保存に失敗しました');

      const data = await res.json();
      setRecords((prev) => ({
        ...prev,
        [userId]: { point, activityId: data.id },
      }));

      // 通知を表示
      setAlert({ show: true, message: '記録を 保存しました！', color: 'blue' });
    } catch (error) {
      console.error(error);
      setAlert({ show: true, message: '保存に 失敗しました', color: 'red' });
    }
  };

  // 削除（DELETE /api/activity/{id}）
  const handleDelete = async (userId: string) => {
    const activityId = records[userId]?.activityId;
    if (!activityId) {
      setAlert({
        show: true,
        message: '削除できる記録がありません',
        color: 'red',
      });
      return;
    }

    try {
      const token = await getCurrentToken();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/activity/${activityId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error('削除に失敗しました');

      // ステートを更新して画面から選択状態を消す
      setRecords((prev) => {
        const next = { ...prev };
        delete next[userId];
        return next;
      });

      setAlert({ show: true, message: '記録を 削除しました', color: 'green' });
    } catch (error) {
      console.error(error);
      setAlert({ show: true, message: '削除に 失敗しました', color: 'red' });
    }
  };

  // UI
  return (
    <>
      {/* トースト通知の配置 */}
      {alert.show && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4">
          <SuccessAlert
            message={alert.message}
            color={alert.color}
            icon={alert.color === 'green' ? 'check' : 'error'}
            onClose={() => setAlert({ ...alert, show: false })}
          />
        </div>
      )}

      <div className="space-y-4">
        {/* 家族メンバーごとに1行ずつ表示 */}
        {users.map((user) => {
          const record = records[user.id];

          return (
            <div
              key={user.id}
              className="flex items-center gap-6 md:gap-6 rounded-md border border-gray-200 bg-white p-3"
            >
              {/* 色付き丸アイコン */}
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div
                  className="h-8 w-8 shrink-0 rounded-full border border-gray-200"
                  style={{ backgroundColor: user.color }}
                />

                {/* ユーザー名 */}
                <span className="text-sm font-bold text-gray-800 truncate">
                  {user.name}
                </span>
              </div>

              {/* ポイント選択 */}
              <div className="shrink-0 w-28 md:w-48">
                <PointSelector
                  value={record?.point}
                  onChange={(point) => handlePointChange(user.id, point)}
                />
              </div>

              {/* ボタン */}
              <div className="ml-auto flex gap-2">
                <Button
                  size="sm"
                  color="gray"
                  onClick={() => handleDelete(user.id)}
                >
                  削除
                </Button>

                <Button size="sm" onClick={() => handleSave(user.id)}>
                  記録・更新
                </Button>
              </div>
            </div>
          );
        })}
        {/* ボタンに関する補足説明 */}
        <div className="mt-8 border-t border-gray-100 pt-6">
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <span className="inline-block shrink-0 w-20 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500 text-center">
                記録・更新
              </span>
              <p className="text-xs leading-relaxed text-gray-500">
                選択したポイントでその日の運動を記録します
                <br />
                既に記録がある場合は新しい内容で上書きされます
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="inline-block shrink-0 w-20 rounded bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-500 text-center">
                削除
              </span>
              <p className="text-xs leading-relaxed text-gray-500">
                保存されているその日の運動記録を取り消します
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
