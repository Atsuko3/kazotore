import RegisterForm from '@/components/auth/RegisterForm';

const RegisterPage: React.FC = () => {
  return (
    <div className="register-bg">
      <div className="flex items-center justify-center dark:bg-gray-900 input-area">
        <div className="w-full max-w-sm overflow-hidden bg-white rounded-lg shadow-md dark:bg-gray-800 mt-4">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
