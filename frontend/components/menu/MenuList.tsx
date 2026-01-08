//表（ポイント/メニュー名/説明）
import type { ActivityMenuByPoint } from "@/types";

type Props = {
  data: ActivityMenuByPoint[];
  columns?: number; // 3列想定
};

export default function MenuList({ data, columns = 3 }: Props) {
  // point -> menus[] にして取り出しやすくする
  const byPoint = new Map<number, ActivityMenuByPoint["menus"]>();
  data.forEach((g) => byPoint.set(g.point, g.menus));

  // 1〜10を必ず表示（データが無いpointも空欄で出す）
  const points = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-xl border border-blue-200 bg-white shadow-sm">
      {/* ヘッダー（カードの見出し） */}
      <div className="border-b border-blue-100 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700">
        ポイント
      </div>

      {/* 表本体 */}
      <table className="w-full border-collapse text-sm">
        <tbody>
          {points.map((point) => {
            const menus = byPoint.get(point) ?? [];
            const cells = Array.from({ length: columns }, (_, i) => menus[i]);

            return (
              <tr key={point} className="border-t border-blue-100">
                {/* 左のポイント列 */}
                <td className="w-16 whitespace-nowrap border-r border-blue-100 px-4 py-3 align-middle text-center text-gray-600">
                  {point}
                </td>

                {/* メニュー列（最大3つ） */}
                {cells.map((m, idx) => (
                  <td
                    key={idx}
                    className={[
                      "px-4 py-3 align-top border-blue-100",
                      idx < columns - 1 ? "border-r" : "",
                    ].join(" ")}
                  >
                    {m ? (
                      <div className="space-y-1">
                        <div className="text-base font-medium text-gray-900">{m.name}</div>

                        {m.description && m.description.trim() !== "" && (
                          <div className="text-xs leading-relaxed text-gray-500">
                            {m.description}
                          </div>
                        )}
                      </div>
                    ) : (
                      // 空欄も「何もない」と分かるように高さだけ確保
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



