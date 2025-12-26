// UI-006：運動メニュー表示画面
"use client";

import { useEffect, useState } from "react";
import MenuList from "@/components/menu/MenuList";

// 型定義→frontend/types/activity_menu.tsへ移動予定
export type ActivityMenuItem = {
  id: number;
  name: string;
  description?: string | null;
};

export type ActivityMenuByPoint = {
  point: number;
  menus: ActivityMenuItem[];
};

export default function ActivityMenuPage() {
  const [data, setData] = useState<ActivityMenuByPoint[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        setError(null);

        const res = await fetch("/api/activity-menus");//http://localhost:8000/api/activity-menusから変更済
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json: ActivityMenuByPoint[] = await res.json();
        setData(json);
      } catch (e) {
        setError(e instanceof Error ? e.message : "unknown error");
        setData(null);
      }
    };

    fetchMenus();
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h1>運動メニュー一覧</h1>

      {error && <p style={{ color: "red" }}>エラー: {error}</p>}
      {!error && data === null && <p>読み込み中...</p>}

      {data && <MenuList data={data} />}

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
