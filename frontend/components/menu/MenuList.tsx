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
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-amber-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-sm">
        {/* ヘッダー */}
        <thead>
          <tr className="bg-amber-50/20 text-slate-700">
            <th className="w-20 whitespace-nowrap border-r border-amber-200 px-4 py-3 text-center font-semibold">
              ポイント
            </th>
            {Array.from({ length: columns }).map((_, idx) => (
              <th
                key={idx}
                className={[
                  "px-4 py-3 font-normal",
                  idx < columns - 1 ? "border-r border-amber-200" : "",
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

            // ★ イエロー1色・最薄グラデーション
            const rowBg =
              point <= 4
                ? "bg-amber-50/20"
                : point <= 7
                ? "bg-amber-100/20"
                : "bg-amber-200/20";

            // ★ 枠線は消さず、視認性をキープ
            const borderColor =
              point <= 7 ? "border-amber-200" : "border-amber-300";

            return (
              <tr key={point} className="border-t border-amber-200">
                {/* ポイント列 */}
                <td
                  className={[
                    "w-20 px-4 py-3 text-center align-middle font-medium text-slate-700 border-r",
                    rowBg,
                    borderColor,
                  ].join(" ")}
                >
                  {point}
                </td>

                {/* メニュー列 */}
                {cells.map((m, idx) => (
                  <td
                    key={idx}
                    className={[
                      "px-4 py-3 align-top",
                      rowBg,
                      idx < columns - 1 ? "border-r border-amber-200" : "",
                    ].join(" ")}
                  >
                    {m ? (
                      <div className="space-y-1">
                        {/* メニュー名 */}
                        <div className="text-base font-medium text-slate-900">
                          {m.name}
                        </div>

                        {/* 説明文：可読性を保つため濃さは維持 */}
                        <div className="min-h-[1.25rem] text-xs leading-relaxed text-slate-600">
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

















