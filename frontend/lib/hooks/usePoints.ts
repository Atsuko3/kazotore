'use client';

import { useState, useCallback } from 'react';

interface UsePointsReturn {
  currentPoints: number;
  loading: boolean;
  error: string | null;
  justAchieved: boolean;
  refetch: () => Promise<void>;
}

export function usePoints(): UsePointsReturn {
  const [currentPoints, setCurrentPoints] = useState(0); // ← 初期値は0
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justAchieved, setJustAchieved] = useState(false);

  const fetchActivitySummary = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('📊 ポイント取得API呼び出し...');

      const token = localStorage.getItem('idToken');
      if (!token) {
        throw new Error('ログインが必要です');
      }

      const response = await fetch(
        'http://localhost:8000/api/activity-summary',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'ポイント取得に失敗しました');
      }

      const data = await response.json();

      console.log('✅ API レスポンス:', data);
      console.log('  - data.family:', data.family);
      console.log(
        '  - data.family.family_total_point:',
        data.family?.family_total_point
      );

      if (data.family && typeof data.family.family_total_point === 'number') {
        const points = data.family.family_total_point;
        console.log(`✅ ポイント取得成功: ${points}`);
        setCurrentPoints(points);
        setJustAchieved(data.just_achieved || false);
      } else {
        console.error('❌ family_total_point が見つかりません');
        console.error('   データ構造:', JSON.stringify(data, null, 2));
        throw new Error('ポイントデータの取得に失敗しました');
      }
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
    justAchieved,
    refetch: fetchActivitySummary,
  };
}
