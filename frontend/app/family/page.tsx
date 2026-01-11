// UI-003：家族登録画面
'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuth } from 'firebase/auth'; // ID Token取得に必要
import type { User } from '@/types/user';
import AppShell from '@/components/common/AppShell';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import SuccessAlert from '@/components/common/SuccessAlert';

type MemberForm = Omit<User, 'id' | 'family_id'>;

const FIXED_COLORS = ['#FA6A6A', '#69D95F', '#F2D97E'] as const;

const initialMembers: MemberForm[] = [
  { name: '', birthday: '', color: FIXED_COLORS[0] }, // メンバー1
  { name: '', birthday: '', color: FIXED_COLORS[1] }, // メンバー2
  { name: '', birthday: '', color: FIXED_COLORS[2] }, // メンバー3
];

export default function FamilyRegisterPage() {
  const router = useRouter();

  const [groupName, setGroupName] = useState('');
  // 初期値もコピーして入れる（安全）
  const [members, setMembers] = useState<MemberForm[]>(
    initialMembers.map((m) => ({ ...m }))
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const updateMember = (idx: number, patch: Partial<MemberForm>) => {
    setMembers((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, ...patch } : m))
    );
  };

  // 色は固定で必ず入るので、必須チェックは name と birthday だけでOK
  const isValid = useMemo(() => {
    return members.every((m) => m.name.trim() && m.birthday.trim());
  }, [members]);

  const onSubmit = async () => {
    setError(null);

    if (!isValid) {
      setError('未入力の項目があります（ニックネーム／誕生日は必須）');
      return;
    }

    setSubmitting(true);
    try {
      // ★追加：Firebase ID Token を取得
      const auth = getAuth();
      const fbUser = auth.currentUser;
      if (!fbUser) {
        throw new Error('ログイン情報が取得できません（Firebase user が null）');
      }
      const token = await fbUser.getIdToken(false);

      const apiBase = process.env.NEXT_PUBLIC_API_URL;
      if (!apiBase) throw new Error('NEXT_PUBLIC_API_URL is not set');
        

      // 共通ヘッダー（★Authorization追加）
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      };

      // 1) family作成（グループ名）
      const familyRes = await fetch(`${apiBase}/api/families`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ name: groupName.trim() || null }),
      });

      if (!familyRes.ok) {
        const text = await familyRes.text();
        throw new Error(`families作成に失敗: HTTP ${familyRes.status} ${text}`);
      }

      const family = await familyRes.json();
      const familyId: string = family.id;

      // 2) users作成（3人分）
      for (const m of members) {
        const userRes = await fetch(`${apiBase}/api/users`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            family_id: familyId,
            ...m, // name, birthday, color
          }),
        });

        if (!userRes.ok) {
          const text = await userRes.text();
          throw new Error(`users作成に失敗: HTTP ${userRes.status} ${text}`);
        }
      }
      console.log('✅ 家族登録が成功しました');

      // 家族登録済みか確認するために追加
      localStorage.setItem('familyRegistered', 'true');
      console.log('✅ 家族登録完了フラグ保存');

      setShowSuccess(true);

      // 成功アラートを一瞬表示してから遷移（1秒後）
      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);

      setGroupName('');
      // リセットはコピーして戻す（参照使い回し回避）
      setMembers(initialMembers.map((m) => ({ ...m })));
    } catch (e) {
      setError(e instanceof Error ? e.message : '登録に失敗しました');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="home-bg">
        <AppShell>
          {/* CHANGED: Dashboardと同じ「コンテナ」にして、タイトルの高さ（pt-6の基準）を揃える */}
          {/* 変更前: className="flex min-h-[calc(100vh-80px)] flex-col items-center p-4" */}
          <div className="p-4 max-w-4xl mx-auto space-y-2">
            {showSuccess && (
              <div className="fixed top-4 left-1/2 z-50 w-full max-w-md -translate-x-1/2 transform px-4">
                <SuccessAlert
                  message="家族登録に成功しました！"
                  onClose={() => setShowSuccess(false)}
                />
              </div>
            )}

            {/* タイトル（白枠の外 / dashboardの「達成しよう！」と同じサイズ&色） */}
            {/* NOTE: この「text-center pt-6」ブロックはDashboardと同じなので位置が一致する */}
            <div className="text-center pt-6">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-700">
                家族を登録しよう！
              </h1>
            </div>

            {/* PC/タブレットでも読みやすい幅に（max-w-3xl→コンテナ側max-w-4xlに合わせる）
               ※見た目はほぼ維持しつつ、横に広がり過ぎないようにmx-autoとmax-w-3xlを外す */}
            {/* 変更前: className="mt-10 mx-auto w-full max-w-3xl ... p-8" */}
            <div className="mt-10 w-full rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
              {/* グループ名 */}
              <div className="mt-2 flex items-center gap-4">
                <label className="w-24 shrink-0 text-sm font-medium text-gray-700">
                  グループ名
                </label>
                <input
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="かぞトレファミリー"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* メンバー（固定3つ） */}
              <div className="mt-6 space-y-4">
                {members.map((m, idx) => (
                  <section
                    key={idx}
                    className={`rounded-lg border bg-white p-4 ${
                      idx === 0
                        ? 'border-blue-500 ring-2 ring-blue-100'
                        : 'border-gray-200'
                    }`}
                  >
                    <h2 className="text-sm font-semibold text-gray-800">
                      {idx === 0
                        ? 'メンバー1（ログインユーザー）'
                        : `メンバー${idx + 1}`}
                    </h2>

                    {/* タブレット/PCで崩れにくく（3列固定→段階的に変化）
                       ※見た目は「PCでは3列」のまま、狭い幅だけ安全にする */}
                    {/* 変更前: className="mt-3 grid grid-cols-3 gap-4" */}
                    <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600">
                          ニックネーム<span className="text-red-500">*</span>
                        </label>
                        <input
                          value={m.name}
                          onChange={(e) =>
                            updateMember(idx, { name: e.target.value })
                          }
                          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-600">
                          誕生日<span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          value={m.birthday}
                          onChange={(e) =>
                            updateMember(idx, { birthday: e.target.value })
                          }
                          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      {/* 色は固定（表示のみ・編集不可） */}
                      <div>
                        <label className="block text-xs font-medium text-gray-600">
                          あなたのカラー
                        </label>

                        <div className="mt-1 flex items-center gap-3 rounded-md border border-gray-300 px-3 py-2">
                          <span
                            className="h-5 w-5 rounded-full border border-gray-200"
                            style={{ backgroundColor: m.color }}
                            aria-label={`color ${m.color}`}
                          />
                        </div>
                      </div>
                    </div>
                  </section>
                ))}
              </div>

              {/* エラー */}
              {error && (
                <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              {/* 登録 */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onSubmit}
                  disabled={submitting}
                  className="w-full rounded-md bg-[#2FA4B9] px-4 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? '登録中...' : '登録する'}
                </button>
              </div>
            </div>
          </div>
        </AppShell>
      </div>
    </ProtectedRoute>
  );
}