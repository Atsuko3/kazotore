//Firebase Authentication 関連の認証関数用ファイル
//役割：
//- ログイン、新規登録、ログアウトなどの認証処理

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { auth } from './config';
import {
  LoginCredentials,
  RegistrationCredentials,
  AuthResult,
} from '@/types/auth';

//ログイン関数
export async function loginWithEmail(
  credentials: LoginCredentials
): Promise<AuthResult> {
  try {
    console.log('🔐 ログイン処理開始...');

    const userCredential = await signInWithEmailAndPassword(
      auth,
      credentials.email,
      credentials.password
    );
    console.log('✅ ログイン成功');

    const token = await userCredential.user.getIdToken();
    console.log('✨JWTの取得成功');

    return {
      user: userCredential.user,
      token: token,
    };
  } catch (error: unknown) {
    console.error('❌ ログインエラー,error');

    throw error;
  }
}

//新規登録関数
export async function registerWithEmail(
  credentials: RegistrationCredentials
): Promise<AuthResult> {
  try {
    console.log('📝 新規登録処理開始');

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      credentials.email,
      credentials.password
    );
    console.log('✅ Firebaseユーザー作成成功');

    const token = await userCredential.user.getIdToken();
    console.log('✨JWTの取得成功');

    return {
      user: userCredential.user,
      token: token,
    };
  } catch (error: unknown) {
    console.error('❌ 新規登録エラー', error);
    throw error;
  }
}

//ログアウト関数
export async function logout(): Promise<void> {
  try {
    console.log('👋 ログアウト処理開始...');

    // signOut() を呼ぶと：
    // 1. Firebase のセッションを削除
    // 2. ローカルストレージのトークンも削除される

    await signOut(auth);

    console.log('✅ ログアウト成功');
  } catch (error: unknown) {
    console.error('❌ ログアウトエラー:', error);
    throw error;
  }
}

//認証状態の変化を監視
export function onAuthStateChange(
  callback: (user: User | null) => void
): () => void {
  // onAuthStateChanged() を呼ぶと：
  // 1. 認証状態が変化するたびに callback が呼ばれる
  // 2. ログイン → callback(user)
  // 3. ログアウト → callback(null)
  // 4. ページ読み込み時 → callback(user または null)
  return onAuthStateChanged(auth, callback);
}

//現在ログイン中のユーザーを取得
export function getCurrentUser(): User | null {
  return auth.currentUser;
}

//ユーザーの作成されたJWTを取得
export async function getCurrentToken(): Promise<string | null> {
  const user = getCurrentUser();
  if (!user) {
    return null;
  }
  try {
    const token = await user.getIdToken(true);
    return token;
  } catch (error) {
    console.error('❌JWT取得エラー', error);
    return null;
  }
}
