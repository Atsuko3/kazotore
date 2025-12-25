// 家族に属する個人（色・名前・誕生日を持つ）
export type User = {
  id: string;
  family_id: string;
  name: string;
  color: string; // カレンダー表示用（#RRGGBB）
  birthday: string; // YYYY-MM-DD
};
