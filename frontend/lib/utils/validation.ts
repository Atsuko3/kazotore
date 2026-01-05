/**
 * バリデーション結果の型定義
 *
 * エラーがない場合: null
 * エラーがある場合: エラーメッセージ
 */
export type ValidationResult = string | null;

export function ValidationEmail(email: string): ValidationResult {
  if (!email || email.trim() === '') {
    //空文字チェック
    return 'メールアドレスを入力してください';
  }

  const emalRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emalRegex.test(email)) {
    return 'メールアドレスの形式が正しくありません';
  }
  return null;
}

export function ValidationPassword(
  password: string,
  minLength: number = 8
): ValidationResult {
  if (!password || password.trim() === '') {
    return 'パスワードを入力してください';
  }
  if (password.length < minLength) {
    return `パスワードは${minLength}文字以上にしてください`;
  }
  return null;
}
