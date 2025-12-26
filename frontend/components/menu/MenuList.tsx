//表（ポイント/メニュー名/説明）
import type { ActivityMenuByPoint } from "@/app/menu/page";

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
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        overflow: "hidden",
        width: "100%",
        maxWidth: 820,
        margin: "0 auto",
        background: "#fff",
      }}
    >
      {/* ヘッダー */}
      <div
        style={{
          padding: "10px 14px",
          fontSize: 12,
          borderBottom: "1px solid #ccc",
        }}
      >
        ポイント
      </div>

      {/* 表本体 */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>
          {points.map((point) => {
            const menus = byPoint.get(point) ?? [];
            const cells = Array.from({ length: columns }, (_, i) => menus[i]);

            return (
              <tr key={point} style={{ borderTop: "1px solid #eee" }}>
                {/* 左のポイント列 */}
                <td
                  style={{
                    width: 70,
                    padding: "10px 14px",
                    fontSize: 12,
                    verticalAlign: "top",
                    whiteSpace: "nowrap",
                    borderRight: "1px solid #eee",
                  }}
                >
                  {point}
                </td>

                {/* メニュー列（最大3つ） */}
                {cells.map((m, idx) => (
                  <td
                    key={idx}
                    style={{
                      padding: "10px 14px",
                      fontSize: 12,
                      verticalAlign: "top",
                      borderRight:
                        idx < columns - 1 ? "1px solid #eee" : "none",
                    }}
                  >
                    {m && (
                      <div>
                        <div>{m.name}</div>

                        {m.description &&
                          m.description.trim() !== "" && (
                            <div
                              style={{
                                fontSize: 11,
                                marginTop: 4,
                                color: "#666",
                              }}
                            >
                              {m.description}
                            </div>
                          )}
                      </div>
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


