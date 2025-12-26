'use client';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();

  return (
    <div className="w-full max-w-sm mx-auto overflow-hidden bg-white rounded-lg shadow-md dark:bg-gray-800">
      <div className="px-6 py-4">
        <div className="flex justify-center mx-auto"></div>

        <h3 className="mt-3 text-xl font-medium text-center text-gray-600 dark:text-gray-200">
          ログイン
        </h3>

        <p className="mt-1 text-center text-gray-500 dark:text-gray-400 font-bold">
          おかえりなさい！
        </p>

        <form>
          <div className="mt-7"></div>
          <div className="w-full mt-4">
            <h3 className="text-gray-700">お名前</h3>
            <input
              className="block w-full px-4 py-2 mt-2 text-gray-400 placeholder-gray-300 bg-white border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
              type="name"
              placeholder="ニックネーム"
              aria-label="name"
            />
          </div>
          <div className="w-full mt-4">
            <h3 className="text-gray-700">メールアドレス</h3>
            <input
              className="block w-full px-4 py-2 mt-2 text-gray-400 placeholder-gray-300 bg-white border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
              type="email"
              placeholder="kazotore@example.com"
              aria-label="Email Address"
            />
          </div>

          <div className="w-full mt-4">
            <h3 className="text-gray-700">パスワード</h3>
            <input
              className="block w-full px-4 py-2 mt-2 text-gray-400 placeholder-gray-300 bg-white border rounded-lg dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300"
              type="password"
              placeholder="password1234"
              aria-label="Password"
            />
          </div>
          <div className="mt-12"></div>

          <div className="flex items-center justify-between mt-4">
            <button
              className="w-full px-6 py-2 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
              onClick={() => router.push('/family')}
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
  );
}
