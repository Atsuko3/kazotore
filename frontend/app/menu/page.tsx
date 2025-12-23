// UI-006：運動メニュー表示画面
"use client";
import { useState } from "react";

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
  // 1〜10までのポイント行を作る
  const allPoints = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div>
      <h1>運動メニュー一覧</h1>

      <table border={1} cellPadding={5} cellSpacing={0}>
        <thead>
          <tr>
            <th>ポイント</th>
            <th>メニュー名</th>
            <th>説明</th>
          </tr>
        </thead>
        <tbody>
          {allPoints.map((point) => {
            const group = dummyData.find((g) => g.point === point);
            if (group && group.menus.length > 0) {
              return group.menus.map((menu) => (
                <tr key={menu.id}>
                  <td>{point}</td>
                  <td>{menu.name}</td>
                  <td>{menu.description || ""}</td>
                </tr>
              ));
            } else {
              // データがないポイントは空行
              return (
                <tr key={point}>
                  <td>{point}</td>
                  <td></td>
                  <td></td>
                </tr>
              );
            }
          })}
        </tbody>
      </table>
    </div>
  );
}
