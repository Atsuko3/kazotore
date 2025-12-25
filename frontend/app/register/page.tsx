import RegisterForm from '@/components/auth/RegisterForm';

const RegisterPage: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#2FA4B9] dark:bg-gray-900 p-4">
      <div className="w-full max-w-sm overflow-hidden bg-white rounded-lg shadow-md dark:bg-gray-800">
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;
