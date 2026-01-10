'use client';

import { useEffect, useState, useRef } from 'react';
import { AIMessage } from '@/types/ai_message';

export default function AIMessageCard() {
  const [data, setData] = useState<AIMessage | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const hasFetched = useRef(false); // 追加: フェッチ済みかどうかを追跡するフラグ

  const fetchMessage = async () => {
    const url = 'http://localhost:8000/api/ai-message';

    console.log('API URL:', url);
    setLoading(true);
    setError('');

    try {
      console.log('AIメッセージ取得中...');

      const token = localStorage.getItem('idToken');

      if (!token) {
        setError('ログインが必要です');
        return;
      }

      //APIを叩く
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (hasFetched.current) {
        console.log('メッセージは既に取得されています。再取得を防止します。');
        return;
      }

      if (response.ok) {
        const data: AIMessage = await response.json();
        console.log('✅ メッセージ取得成功:', data.message);
        setData(data);
        hasFetched.current = true; // フェッチ済みに設定
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'メッセージの取得に失敗しました');
      }
    } catch (error) {
      console.error('❌ エラー:', error);
      setError('メッセージの取得に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  // 初回メッセージ取得
  useEffect(() => {
    fetchMessage();
  }, []);

  return (
    <div className="bg-linear-to-b from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex items-start gap-4">
        <div className="shrink-0">
          <div className="w-20 h-20 bg-linear-to-b from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-4xl shadow-lg">
            🤖
          </div>
        </div>

        <div className="flex-1">
          <div className="bg-white rounded-lg shadow-md p-4 relative">
            <div className="absolute -left-2 top-4 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-white border-b-8 border-b-transparent"></div>

            {loading && (
              <div className="flex items-center gap-2 text-gray-500">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
                <span className="text-sm">メッセージを生成中...</span>
              </div>
            )}

            {error && <p className="text-red-600 text-sm">{error}</p>}

            {!loading && !error && data && (
              <>
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                  {data.message}
                </p>

                <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                  <span>🎯</span>
                  <span>現在のポイント: {data.family_total}ポイント</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
