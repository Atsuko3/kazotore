// UI-006：運動メニュー表示画面
"use client";

import MenuList from "@/components/menu/MenuList";

// 型定義
export type ExerciseMenuItem = {
  id: number;
  name: string;
  description?: string | null;
};

export type ExerciseMenuByPoint = {
  point: number;
  menus: ExerciseMenuItem[];
};

// ダミーデータ
const dummyData: ExerciseMenuByPoint[] = [
  {
    point: 1,
    menus: [
      { id: 1, name: "腕立て伏せ(10分)", description: null },
      { id: 2, name: "階段昇降(10分)", description: null },
      { id: 3, name: "体操(10分)", description: "ラジオ体操・腹筋・背筋など" },
    ],
  },
  {
    point: 2,
    menus: [
      { id: 4, name: "ヨガ・ストレッチ(20分)", description: null },
      { id: 5, name: "クランチ(10分)", description: null },
      { id: 6, name: "スクワット(10分)", description: null },
    ],
  },
];

export default function ExerciseMenuPage() {
  return (
    <div style={{ padding: 16 }}>
      <h1>運動メニュー一覧</h1>

      <MenuList data={dummyData} />

      {/* 説明（仮） */}
      <div style={{ marginTop: 16 }}>
        <div style={{ border: "1px solid #ccc", padding: 8, marginBottom: 8 }}>
          <strong>ポイント計算ルール</strong>
          <div>
            ポイントは運動の強度や時間をもとに算出しています。
          </div>
        </div>

        <div style={{ border: "1px solid #ccc", padding: 8 }}>
          <strong>メッツ(METs)とは？</strong>
          <div>
            身体活動の強さを表す指標です。
          </div>
        </div>
      </div>
    </div>
  );
}
