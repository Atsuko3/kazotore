// 家族（family）単位の情報と、100ポイント達成の基準日時を表す型
export type Family = {
  id: string;
  name: string | null;
  last_reset_at: string; // ISO文字列（例: 2025-12-01T00:00:00）
};
