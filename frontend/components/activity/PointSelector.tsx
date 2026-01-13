// 実施したポイントを選び、そのポイントをActivityRecordFormに伝える

'use client';

type PointSelectorProps = {
  value: number | undefined; // 現在選択されているポイント
  onChange: (point: number) => void; // ポイントが選ばれたときに呼ばれる関数
};

export default function PointSelector({ value, onChange }: PointSelectorProps) {
  return (
    <select
      className="w-full max-w-[200px] rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-700 transition-all"
      value={value ?? ''} // valueがundefinedの時は""
      onChange={(e) => onChange(Number(e.target.value))} // selectのvalueは文字列なのでnumberに変換
    >
      {/* 未選択状態 */}
      <option value="" disabled>
        運動ポイントを選択
      </option>

      {/* 1〜10ポイントを自動生成して▼の下に表示 */}
      {[...Array(10)].map((_, i) => (
        <option key={i + 1} value={i + 1}>
          {i + 1}
        </option>
      ))}
    </select>
  );
}
