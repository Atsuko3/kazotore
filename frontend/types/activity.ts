// 1人が1日に行った運動記録（ポイントのみ保存）
export type Activity = {
  id?: number;
  user_id: string;
  date: string; // YYYY-MM-DD
  point: number; // 1〜10
};
