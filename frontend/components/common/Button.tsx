// components/common/Button.tsx
'use client';

import React, { ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  color?: 'blue' | 'dark' | 'gray' | 'yellow'; // 背景色（デフォblue）<Button color="dark">
  textColor?: string; // 文字色（デフォ白）<Button textColor="text-black">
  size?: 'sm' | 'md'; // サイズ（デフォmd）<Button size="sm">
  type?: 'button' | 'submit' | 'reset'; // ボタンの type 属性（デフォ button）<Button type="submit">
  fullWidth?: boolean; //幅を追加しました
};

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  color = 'blue',
  textColor = 'text-white',
  size = 'md',
  type = 'button',
  fullWidth = false,
}) => {
  // 背景色とホバー色を Tailwind クラスで指定
  let bgClass = 'bg-[#2FA4B9] hover:bg-[#238799]'; // デフォルト blue
  if (color === 'dark') bgClass = 'bg-[#3A4A66] hover:bg-[#1F2937]';
  if (color === 'gray') bgClass = 'bg-[#767676] hover:bg-[#5E5E5E]';
  if (color === 'yellow') bgClass = 'bg-yellow-500 hover:bg-yellow-600';

  // サイズ
  let sizeClass = 'px-3 py-1.5 text-base'; // md デフォルト
  if (size === 'sm') sizeClass = 'px-2 py-1 text-sm';

  //幅　→追加しました
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${sizeClass} ${bgClass} ${textColor} ${widthClass} rounded transition-colors duration-150 active:scale-95`}
    >
      {children}
    </button>
  );
};
