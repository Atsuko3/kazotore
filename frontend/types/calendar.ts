// 1日のカレンダーセルに表示する家族データ
export type CalendarDayUser = {
  userId: string; // users.id
  name: string; // ユーザー名
  color: string; // ユーザーの色
  point: number; // 当日のポイント
};
