//運動メニューの型定義
export type ActivityMenuItem = {
  id: number;
  name: string;
  description: string | null;
};

export type ActivityMenuByPoint = {
  point: number;
  menus: ActivityMenuItem[];
};
