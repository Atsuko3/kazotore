'use client';
import { registerWithEmail } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { ValidationEmail, ValidationPassword } from '@/lib/utils/validation';
import SuccessAlert from '../common/SuccessAlert';
import Image from 'next/image';

export default function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const router = useRouter();

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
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
      console.log('新規登録開始...');

      //FirebaseでユーザーとJWTを作成
      const { user, token } = await registerWithEmail({
        email,
        password,
      });
      console.log('✅ ユーザー作成成功！');

      //JWTをローカルストレージに保存
      localStorage.setItem('idToken', token);
      console.log('✅ JWT保存成功');

      setShowSuccess(true);

      // console.log('ログイン画面にリダイレクト');
      // router.push('/');
    } catch (error) {
      console.error('❌ 新規登録エラー', error);

      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('登録に失敗しました');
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
            message="新規登録に成功しました！"
            color="green"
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
            新規登録
          </h3>
          {error && (
            <div className="mt-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleRegister} noValidate>
            <div className="mt-4">
              <label
                htmlFor="email"
                className="block font-medium text-gray-700 dark:text-gray-300"
              >
                メールアドレス
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-4 py-2 mt-2 text-gray-400 placeholder-gray-300 bg-white border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="kazotore@example.com"
                required
                disabled={loading}
              />
            </div>

            <div className="w-full mt-4">
              <label
                htmlFor="password"
                className="block font-medium text-gray-700 dark:text-gray-300"
              >
                パスワード
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full px-4 py-2 mt-2 text-gray-400 placeholder-gray-300 bg-white border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
                placeholder="password1234"
                required
                disabled={loading}
              />
            </div>

            <div className="flex items-center justify-between mt-8">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-2 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
              >
                アカウントを作成
              </button>
            </div>
          </form>
        </div>

        <div className="flex items-center justify-center py-4 text-center bg-gray-50 dark:bg-gray-700">
          <span className="text-sm text-gray-600 dark:text-gray-200">
            すでにアカウントをお持ちですか？{' '}
          </span>
          <a
            href="#"
            className="mx-2 text-sm font-bold text-blue-500 dark:text-blue-400 hover:underline"
            onClick={() => router.push('/')}
          >
            ログイン
          </a>
        </div>
      </div>
    </div>
  );
}
