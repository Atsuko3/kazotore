'use client';

import { useEffect } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { MdError } from 'react-icons/md';

type SuccessAlertProps = {
  message: string;
  color?: 'green' | 'red' | 'yellow' | 'blue';
  textColor?: 'text-white';
  onClose?: () => void;
  autoClose?: boolean; //自動で閉じるか（デフォ:true）
  autoCloseDuration?: number; //自動で閉じるまでの時間(デフォ:3000/ミリ秒)
  icon?: 'check' | 'error';
};

export default function SuccessAlert({
  message = '新規登録が成功しました！',
  color = 'blue',
  textColor = 'text-white',
  onClose,
  autoClose = true,
  autoCloseDuration = 3000,
  icon = 'check',
}: SuccessAlertProps) {
  //autoCloseとautoCloseDurationの実行
  useEffect(() => {
    //自動で閉じない設定の場合は何もしない
    if (!autoClose || !onClose) {
      return;
    }
    //指定時間後にonClose
    const timer = setTimeout(() => {
      onClose();
    }, autoCloseDuration);

    return () => {
      clearTimeout(timer);
    };
  }, [autoClose, autoCloseDuration, onClose]);

  let bgClass = 'bg-blue-500';
  if (color === 'red') bgClass = 'bg-[#FA6A6A]';
  if (color === 'yellow') bgClass = 'bg-[#F2D97E]';
  if (color === 'green') bgClass = 'bg-[#69D95F]';
  if (color === 'blue') bgClass = 'bg-blue-500';

  const renderIcon = () => {
    if (icon === 'check') {
      return <FaCheckCircle className="w-6 h-6" />;
    }
    if (icon === 'error') {
      return <MdError className="w-6 h-6" />;
    }
  };
  return (
    <div
      className={`w-full ${textColor} ${bgClass} rounded-lg shadow-lg animate-slide-in`}
    >
      <div className="container flex items-center justify-between px-6 py-4 mx-auto">
        <div className="flex items-center">
          {renderIcon()}
          <p className="font-medium ml-5">{message}</p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="p-1 transition-colors duration-300 transform rounded-md hover:bg-opacity-25 hover:bg-gray-600 focus:outline-none"
            aria-label="閉じる"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 18L18 6M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
