// components/calendar/MonthSelector.tsx
'use client';

type Props = {
  year: number;
  month: number; // 1〜12
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
};

const MonthSelector = ({ year, month, onPrev, onNext, onToday }: Props) => {
  // 月番号 → 日本語表記
  const monthName = `${month}月`;

  return (
    <div className="flex flex-col items-center mb-2">
      {/* 年月表示 */}
      <div className="text-lg font-bold mb-1">
        {year}年 {monthName}
      </div>

      {/* ボタン */}
      <div className="flex justify-between w-full max-w-xs">
        <button
          onClick={onPrev}
          className="px-2 py-1 border rounded hover:bg-[#FEEDAA] transition"
        >
          ← 前の月
        </button>

        <button
          onClick={onToday}
          className="px-2 py-1 border rounded hover:bg-[#FEEDAA] transition"
        >
          今日
        </button>

        <button
          onClick={onNext}
          className="px-2 py-1 border rounded hover:bg-[#FEEDAA] transition"
        >
          次の月 →
        </button>
      </div>
    </div>
  );
};

export default MonthSelector;
