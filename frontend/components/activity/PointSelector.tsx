// 実施したポイントを選び、そのポイントをActivityRecordFormに伝える

"use client";

type PointSelectorProps = {
    value: number | undefined;          // 現在選択されているポイント
    onChange: (point: number) => void;  // ポイントが選ばれたときに呼ばれる関数
};

export default function PointSelector({
    value,
    onChange,
}: PointSelectorProps) {
    return (
    <select
        className="rounded border px-2 py-1 text-sm"
      value={value ?? ""}                                // valueがundefinedの時は""
      onChange={(e) => onChange(Number(e.target.value))} // selectのvalueは文字列なのでnumberに変換
    >
      {/* 未選択状態 */}
        <option value="">運動ポイントを選択</option>

      {/* 1〜10ポイントを自動生成して▼の下に表示 */}
        {[...Array(10)].map((_, i) => (
        <option key={i + 1} value={i + 1}>
            {i + 1}
        </option>
        ))}
    </select>
    );
}
