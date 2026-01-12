'use client';

import { FaMedal } from 'react-icons/fa6';
import { Button } from '../common/Button';

interface AchievementPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AchievementPopup({
  isOpen,
  onClose,
}: AchievementPopupProps) {
  const handleClose = () => {
    console.log('ポップアップを閉じます...');
    onClose();
  };

  if (!isOpen) {
    return null; // ポップアップが開いていない場合は何も表示しない
  }

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
        <div className="relative w-full max-w-sm px-6 pt-8 pb-6 overflow-hidden text-center bg-white rounded-2xl shadow-2xl">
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
            <Button
              onClick={handleClose}
              color="yellow"
              size="md"
              fullWidth={true}
            >
              閉じる
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
