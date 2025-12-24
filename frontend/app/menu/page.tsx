// UI-006：運動メニュー表示画面
"use client";

import MenuList from "@/components/menu/MenuList";

// 型定義
type ExerciseMenuItem = {
  id: number;
  name: string;
  description?: string;
};

type ExerciseMenuByPoint = {
  point: number;
  menus: ExerciseMenuItem[];
};

// ダミーデータ
const dummyData: ExerciseMenuByPoint[] = [
  {
    point: 1,
    menus: [
      { id: 1, name: "軽いストレッチ", description: "5分程度" },
      { id: 2, name: "深呼吸", description: "姿勢を意識" },
    ],
  },
  {
    point: 2,
    menus: [
      { id: 3, name: "ラジオ体操", description: "全身運動" },
    ],
  },
];

export default function ExerciseMenuPage() {
  return (
    <div>
      <h1>運動メニュー一覧</h1>
      <MenuList data={dummyData} />
    </div>
  );
}