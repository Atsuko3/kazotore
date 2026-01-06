'use client';

import { FaMedal } from 'react-icons/fa6';
import { Button } from '../common/Button';
import { useEffect } from 'react';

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
  return (
    <div className="flex items-end justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
      <div className="relative inline-block px-4 pt-5 pb-4 overflow-hidden text-left align-bottom transition-all transform bg-white rounded-lg shadow-xl rtl:text-right dark:bg-gray-900 sm:my-8 sm:align-middle sm:max-w-sm sm:w-full sm:p-6">
        <div>
          <div className="flex items-center justify-center">
            <div className="mb-6 flex justify-center">
              <div className="bg-yellow-100 rounded-full p-6">
                <FaMedal className="w-20 h-20 text-yellow-500" />
              </div>
            </div>
          </div>
          <div className="mt-2 text-center">
            <h3
              className="text-lg font-medium leading-6 text-gray-800 capitalize dark:text-white"
              id="modal-title"
            >
              おめでとうございます！！
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              100ポイントを達成しました！
            </p>
          </div>
        </div>
        <div className="w-full">
          <div className="flex items-center justify-center">
            <Button onClick={onClose} color="yellow" size="sm">
              閉じる
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
