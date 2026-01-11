'use client';
import { loginWithEmail } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { ValidationEmail, ValidationPassword } from '@/lib/utils/validation';
import SuccessAlert from '../common/SuccessAlert';
import Image from 'next/image';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const emailError = ValidationEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }

    const passwordError = ValidationPassword(password, 8);
    if (passwordError) {
      setError(passwordError);
      return;
    }
    setLoading(true);

    try {
      console.log('🔐 ログイン開始...');

      const { user, token } = await loginWithEmail({
        email,
        password,
      });
      console.log('✅ ログイン成功', user, user.uid);

      //JWTをローカルストレージに保存
      localStorage.setItem('idToken', token);
      console.log('✅ JWT保存成功');

      const familyRegistered = localStorage.getItem('familyRegistered');
      console.log('家族登録状況:', familyRegistered);

      if (familyRegistered === 'true') {
        console.log('家族登録済み → ダッシュボードにリダイレクト');

        setTimeout(() => {
          router.push('/dashboard');
        }, 1000);
      } else {
        console.log('家族未登録 → 家族登録画面へリダイレクト');

        setTimeout(() => {
          router.push('/family');
        }, 1000);
      }

      setShowSuccess(true);
    } catch (error) {
      console.error('❌ ログインエラー', error);

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('ログインに失敗しました');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center">
      {showSuccess && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4">
          <SuccessAlert
            message="ログインに成功しました！"
            onClose={() => setShowSuccess(false)}
          />
        </div>
      )}
      <div className="w-full max-w-sm mx-auto overflow-hidden bg-white rounded-lg shadow-md dark:bg-gray-800">
        <div className="px-6 py-4">
          <figure className="flex justify-center mb-1">
            <Image
              src="/images/logo-top.png"
              alt="かぞトレ"
              width={180}
              height={158}
              priority
            />
          </figure>
          <p className="text-center text-[#2FA4B9] text-sm font-medium mb-4">
            家族のための運動習慣アプリ
          </p>

          <h3 className="mt-3 text-xl font-medium text-center text-gray-600 dark:text-gray-200">
            ログイン
          </h3>

          <p className="mt-1 text-center text-gray-500 dark:text-gray-400 font-bold">
            おかえりなさい！
          </p>

          {error && (
            <div className="mt-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="w-full mt-5">
              <h3 className="text-gray-700">メールアドレス</h3>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-4 py-2 mt-2 text-gray-600 placeholder-gray-300 bg-white border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="kazotore@example.com"
                required //フォーム送信時に入力が必須
                disabled={loading} // loading変数がtrue（ローディング中）のとき、ボタンやフォーム要素を無効（クリックできない状態）にする
              />
            </div>

            <div className="w-full mt-4">
              <h3 className="text-gray-700">パスワード</h3>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full px-4 py-2 mt-2 text-gray-600 placeholder-gray-300 bg-white border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="password1234"
                required
                disabled={loading}
                aria-label="Password"
              />
            </div>

            <div className="flex items-center justify-between mt-8">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-2 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
              >
                ログイン
              </button>
            </div>
          </form>
        </div>

        <div className="flex items-center justify-center py-4 text-center bg-gray-50 dark:bg-gray-700">
          <span className="text-sm text-gray-600 dark:text-gray-200">
            アカウントをお持ちではありませんか？{' '}
          </span>
          <a
            href="#"
            className="mx-2 text-sm font-bold text-blue-500 dark:text-blue-400 hover:underline"
            onClick={() => router.push('/register')}
          >
            新規登録
          </a>
        </div>
      </div>
    </div>
  );
}
