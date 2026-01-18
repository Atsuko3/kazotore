// components/calendar/MonthSelector.tsx
'use client';

import { Button } from '@/components/common/Button';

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
        <Button onClick={onPrev} color="gray" size="sm">
          ← 前の月
        </Button>

        <Button onClick={onToday} color="dark" size="sm">
          今日
        </Button>

        <Button onClick={onNext} color="gray" size="sm">
          次の月 →
        </Button>
      </div>
    </div>
  );
};

export default MonthSelector;
