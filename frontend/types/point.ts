// カレンダーやグラフ表示用に、ユーザー情報を結合したポイント表現
export type DailyUserPoint = {
  userId: string;
  userName: string;
  color: string;
  point: number;
};
