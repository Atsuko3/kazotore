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
    <div className="text-xs">
      {/* 日付 */}
      <div className="font-bold">{date}</div>

      {/* 家族の丸 */}
      <div className="flex flex-wrap gap-1 mt-1">
        {users.map((user) => (
          <div
            key={user.userId}
            className="flex items-center gap-1 px-1 rounded text-white"
            style={{ backgroundColor: user.color }}
          >
            <span className="text-[10px]">{user.name}</span>
            <span className="text-[10px]">{user.point}pt</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarDay;
