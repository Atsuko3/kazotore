//ログイン、新規登録、認証結果の型定義
import { User } from 'firebase/auth';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegistrationCredentials {
  email: string;
  password: string;
  name: string; //Firebaseには保存されない
}

export interface AuthResult {
  user: User; // Firebase のユーザー情報
  token: string; // JWT（ID Token）
}
