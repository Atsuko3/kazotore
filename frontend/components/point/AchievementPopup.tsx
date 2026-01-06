'use client';

import { FaMedal } from 'react-icons/fa6';
import { Button } from '../common/Button';

interface AchievementPopupProps {
  isOpen: boolean;
  onClose: () => void;
  points: number;
}

export default function AchievementPopup({
  isOpen,
  onClose,
  points,
}: AchievementPopupProps) {
  // popupが閉じている場合は何も表示しない（以下のif文をコメントアウトするとポップアップが表示されます）
  // if (!isOpen) {
  //   return null;
  // }

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
        <div className="relative w-full max-w-sm px-6 pt-8 pb-6 overflow-hidden text-center bg-white rounded-2xl shadow-2xl animate-bounce-in">
          <div className="mb-6 flex justify-center">
            <div className="bg-yellow-100 rounded-full p-6">
              <FaMedal className="w-20 h-20 text-yellow-500" />
            </div>
          </div>
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              おめでとうございます！！
            </h3>
            <p className="text-base text-gray-600">
              100ポイントを達成しました！
            </p>
          </div>
          <div className="w-full">
            <Button onClick={onClose} color="yellow" size="md" fullWidth={true}>
              閉じる
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
