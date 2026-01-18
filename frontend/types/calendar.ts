// 1日のカレンダーセルに表示する家族データ
export type CalendarDayUser = {
  userId: string; // users.id
  name: string; // ユーザー名
  color: string; // ユーザーの色
  point: number; // 当日のポイント
};

// APIから返ってくる生のデータ構造
export type CalendarApiResponse = {
  date: string; // "2025-12-01"
  users: {
    user_id: string;
    name: string;
    color: string;
    point: number;
  }[];
}[];
