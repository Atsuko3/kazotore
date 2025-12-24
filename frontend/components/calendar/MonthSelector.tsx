// components/calendar/MonthSelector.tsx
'use client';

type Props = {
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void; // 今日ボタン
};

const MonthSelector = ({ onPrev, onNext, onToday }: Props) => {
  return (
    <div className="flex justify-between items-center mb-2">
      <button onClick={onPrev} className="px-2 py-1 border rounded">
        ← 前の月
      </button>

      <button onClick={onToday} className="px-2 py-1 border rounded">
        今日
      </button>

      <button onClick={onNext} className="px-2 py-1 border rounded">
        次の月 →
      </button>
    </div>
  );
};

export default MonthSelector;
