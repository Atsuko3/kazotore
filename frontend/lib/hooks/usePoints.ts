'use client';

import { useState, useCallback } from 'react';

interface UsePointsReturn {
  currentPoints: number;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function usePoints(): UsePointsReturn {
  const [currentPoints, setCurrentPoints] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  //ポイント取得関数
  const fetchActivitySummary = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('📊 ポイント取得API呼び出し...');

      const token = localStorage.getItem('idToken');
      if (!token) {
        throw new Error('ログインが必要です');
      }

      //fetch()でHTTPリクエストを送信　＊headersにJWTを含めて、誰がリクエストしたのかバックエンドで検証させる
      const response = await fetch(
        'http://localhost:8000/api/activity-summary',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`, //*
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'ポイント取得に失敗しました');
      }

      const data = await response.json();
      console.log('✅ ポイント取得成功:', data.total_points);

      setCurrentPoints(data.total_points);
    } catch (error) {
      console.error('❌ ポイント取得エラー:', error);

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('ポイントの取得に失敗しました');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    currentPoints,
    loading,
    error,
    refetch: fetchActivitySummary,
  };
}
