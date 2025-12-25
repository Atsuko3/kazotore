// components/calendar/CalendarDay.tsx
'use client';

type CalendarDayUser = {
  userId: string;
  name: string;
  color: string;
  point: number;
};

type Props = {
  date: string;
  users: CalendarDayUser[];
};

const CalendarDay = ({ date, users }: Props) => {
  return (
    <div className="w-full text-xs p-1">
      <div className="font-bold text-right">{date}</div>

      <div className="flex flex-wrap gap-1 mt-1">
        {users.map((user) => (
          <div key={user.userId} className="flex items-center gap-1">
            {/* 色付き丸 */}
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: user.color }}
            />
            {/* ポイント */}
            <span className="text-[12px] mr-1">{user.point}pt</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarDay;
