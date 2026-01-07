// カレンダーやグラフ表示用に、ユーザー情報を結合したポイント表現
export type DailyUserPoint = {
  userId: string;
  userName: string;
  color: string;
  point: number;
};

// 個人ポイント・家族ポイント・達成状態をまとめたポイントサマリー
// 個人ポイント
export type PersonalPointSummary = {
  userId: string;
  point: number;
};

// 家族ポイント
export type FamilyPointSummary = {
  familyTotalPoint: number;
  goal: number;
  members: DailyUserPoint[];
};

// 家族集計 API 全体
export type ActivityPointSummary = {
  personal: PersonalPointSummary;
  family: FamilyPointSummary;
  justAchieved: boolean;
};
