//表（ポイント/メニュー名/説明）
"use client";

import type { ExerciseMenuByPoint } from "@/app/menu/page";

export default function MenuList({ data }: { data: ExerciseMenuByPoint[] }) {
  // point → menus の対応表（辞書）を作る
  const menuMap = new Map<number, ExerciseMenuByPoint["menus"]>(
    data.map((item) => [item.point, item.menus])
  );

  // 1〜10を固定で表示
  const points = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <table border={1} cellPadding={8} style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>ポイント</th>
          <th>メニュー1</th>
          <th>メニュー2</th>
          <th>メニュー3</th>
        </tr>
      </thead>

      <tbody>
        {points.map((point) => {
          const menus = menuMap.get(point) ?? [];

          return (
            <tr key={point}>
              <td>{point}</td>
              <td>{menus[0]?.name ?? ""}</td>
              <td>{menus[1]?.name ?? ""}</td>
              <td>{menus[2]?.name ?? ""}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
