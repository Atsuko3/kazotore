// mocks/calendarData.ts
import type { Family, User, Activity } from '@/types';

/**
 * 家族マスタ（1ファミリー想定）
 */
export const families: Family[] = [
  {
    id: 'uuid-xxx',
    name: 'マイファミリー',
    last_reset_at: '2025-12-01T00:00:00',
  },
];

/**
 * ファミリーに所属するユーザー一覧
 */
export const users: User[] = [
  {
    id: 'user-1',
    family_id: 'uuid-xxx',
    name: 'お母さん',
    color: '#F031FE',
    birthday: '1990-01-01',
  },
  {
    id: 'user-2',
    family_id: 'uuid-xxx',
    name: 'お父さん',
    color: '#31A5FE',
    birthday: '1989-08-01',
  },
  {
    id: 'user-3',
    family_id: 'uuid-xxx',
    name: '子供',
    color: '#FE9D00',
    birthday: '2016-07-15',
  },
];

/**
 * 日付ごとの運動ポイント記録
 */
export const activities: Activity[] = [
  { user_id: 'user-1', date: '2025-12-23', point: 10 },
  { user_id: 'user-2', date: '2025-12-23', point: 5 },
  { user_id: 'user-1', date: '2025-12-24', point: 8 },
  { user_id: 'user-2', date: '2025-12-24', point: 2 },
  { user_id: 'user-3', date: '2025-12-24', point: 3 },
];
