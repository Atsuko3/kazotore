//表（ポイント/メニュー名/説明）
import type { ActivityMenuByPoint } from "@/types";

type Props = {
  data: ActivityMenuByPoint[];
  columns?: number; // 3列想定
};

export default function MenuList({ data, columns = 3 }: Props) {
  const byPoint = new Map<number, ActivityMenuByPoint["menus"]>();
  data.forEach((g) => byPoint.set(g.point, g.menus));

  const points = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-blue-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-sm">
        {/* ヘッダー行 */}
        <thead>
          <tr className="bg-gray-50 text-gray-700">
            <th className="w-20 whitespace-nowrap border-r border-blue-100 px-4 py-3 text-center font-semibold">
              ポイント
            </th>
            {Array.from({ length: columns }).map((_, idx) => (
              <th
                key={idx}
                className={[
                  "px-4 py-3 font-normal",
                  idx < columns - 1 ? "border-r border-blue-100" : "",
                ].join(" ")}
              />
            ))}
          </tr>
        </thead>

        {/* 表本体 */}
        <tbody>
          {points.map((point) => {
            const menus = byPoint.get(point) ?? [];
            const cells = Array.from({ length: columns }, (_, i) => menus[i]);

            return (
              <tr key={point} className="border-t border-blue-100">
                {/* 左のポイント列 */}
                <td className="w-16 border-r border-blue-100 px-4 py-3 text-center align-middle text-gray-600">
                  {point}
                </td>

                {/* メニュー列 */}
                {cells.map((m, idx) => (
                  <td
                    key={idx}
                    className={[
                      "px-4 py-3 align-top",
                      idx < columns - 1 ? "border-r border-blue-100" : "",
                    ].join(" ")}
                  >
                    {m ? (
                      <div className="space-y-1">
                        <div className="text-base font-medium text-gray-900">
                          {m.name}
                        </div>

                        <div className="min-h-[1.25rem] text-xs leading-relaxed text-gray-500">
                          {m.description && m.description.trim() !== ""
                            ? m.description
                            : "\u00A0"}
                        </div>
                      </div>
                    ) : (
                      <div className="h-5" />
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}




