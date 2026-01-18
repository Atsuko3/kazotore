//表（ポイント/メニュー名/説明）
import type { ActivityMenuByPoint } from '@/types';

type Props = {
  data: ActivityMenuByPoint[];
  columns?: number; // 3列想定
};

export default function MenuList({ data, columns = 3 }: Props) {
  const byPoint = new Map<number, ActivityMenuByPoint['menus']>();
  data.forEach((g) => byPoint.set(g.point, g.menus));

  const points = Array.from({ length: 10 }, (_, i) => i + 1);

  // 罫線は「縦」と「横」を分けて、縦を薄くする
  const borderY = 'border-amber-200'; // 横線（行区切り）
  const borderX = 'border-amber-100'; // 縦線（列区切り）

  return (
    // 変更: overflow-hidden → overflow-x-auto（タブレット等で横が足りない時に横スクロールできる）
    <div className="mx-auto w-full max-w-5xl overflow-x-auto rounded-xl border border-amber-200/70 bg-white shadow-sm">
      {/* 変更: min-w-[720px] を追加（表が潰れすぎない最低幅を確保） */}
      <table className="min-w-[720px] w-full border-collapse text-sm leading-relaxed">
        {/* ヘッダー */}
        <thead>
          <tr className="bg-amber-50/10 text-slate-600">
            <th
              className={`w-20 whitespace-nowrap border-r ${borderX} px-4 py-3 text-center text-xs font-semibold`}
            >
              ポイント
            </th>
            {Array.from({ length: columns }).map((_, idx) => (
              <th
                key={idx}
                className={[
                  'px-4 py-3 text-xs font-normal',
                  idx < columns - 1 ? `border-r ${borderX}` : '',
                ].join(' ')}
              />
            ))}
          </tr>
        </thead>

        {/* 表本体 */}
        <tbody>
          {points.map((point) => {
            const menus = byPoint.get(point) ?? [];
            const cells = Array.from({ length: columns }, (_, i) => menus[i]);

            // 行の背景色（段階グラデーション）
            const rowBg =
              point <= 4
                ? 'bg-amber-50/30'
                : point <= 7
                  ? 'bg-amber-100/30'
                  : 'bg-amber-200/30';

            return (
              <tr
                key={point}
                className={[
                  // ヘッダー直下だけ少し太くして段落を作る
                  point === 1 ? 'border-t-2' : 'border-t',
                  borderY,
                ].join(' ')}
              >
                {/* ポイント列 */}
                <td
                  className={[
                    `w-20 border-r ${borderX}`,
                    rowBg,
                    'px-4 py-3.5 text-center align-middle font-medium text-slate-700',
                  ].join(' ')}
                >
                  {point}
                </td>

                {/* メニュー列 */}
                {cells.map((m, idx) => (
                  <td
                    key={idx}
                    className={[
                      rowBg,
                      'px-4 py-3.5 align-top',
                      idx < columns - 1 ? `border-r ${borderX}` : '',
                    ].join(' ')}
                  >
                    {m ? (
                      <div className="space-y-1">
                        {/* メニュー名 */}
                        <div className="text-[15px] font-medium tracking-tight text-slate-900">
                          {m.name}
                        </div>

                        {/* 説明文 */}
                        <div className="min-h-[1.25rem] text-xs leading-relaxed text-slate-600">
                          {m.description && m.description.trim() !== ''
                            ? m.description
                            : '\u00A0'}
                        </div>
                      </div>
                    ) : (
                      // 空欄も高さを確保して行の見え方を揃える
                      <div className="min-h-[2.25rem]" />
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
