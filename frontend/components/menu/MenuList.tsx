//表（ポイント/メニュー名/説明）
"use client";

type ExerciseMenuItem = {
  id: number;
  name: string;
  description?: string;
};

type ExerciseMenuByPoint = {
  point: number;
  menus: ExerciseMenuItem[];
};

type Props = {
  data: ExerciseMenuByPoint[];
};

export default function MenuList({ data }: Props) {
  const allPoints = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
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
          const group = data.find((g) => g.point === point);

          if (group && group.menus.length > 0) {
            return group.menus.map((menu) => (
              <tr key={menu.id}>
                <td>{point}</td>
                <td>{menu.name}</td>
                <td>{menu.description || ""}</td>
              </tr>
            ));
          }

          return (
            <tr key={point}>
              <td>{point}</td>
              <td></td>
              <td></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
