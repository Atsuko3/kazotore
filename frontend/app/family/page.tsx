// UI-003：家族登録画面
'use client';

export default function FamilyRegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-3xl">
        {/* タイトル */}
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">
          家族を登録しよう！
        </h1>

        {/* グループ名 */}
        <div className="mb-6">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            グループ名
          </label>
          <input
            type="text"
            placeholder=""
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          />
        </div>

        {/* メンバー1 */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h2 className="mb-4 text-sm font-semibold text-gray-800">
            メンバー1
          </h2>

          {/* ニックネーム */}
          <div className="mb-4">
            <label className="mb-1 block text-xs font-medium text-gray-600">
              ニックネーム
            </label>
            <input
              type="text"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          {/* 誕生日 */}
          <div className="mb-4">
            <label className="mb-1 block text-xs font-medium text-gray-600">
              誕生日
            </label>
            <input
              type="date"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          {/* カラー */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              カラー
            </label>
            <input
              type="text"
              placeholder="例: blue"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

