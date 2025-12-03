import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';
import { useAuthForm } from '../hooks/useAuthForm';
import { loginSchema } from '../utils/validation';
import AuthLayout from '../layout/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
const LoginPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    serverError,
    onSubmit,
  } = useAuthForm(loginSchema);

  const handleLogin = async (data) => {
    console.log('Login attempt:', data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.setItem('auth_token', 'fake_token');
    navigate('/dashboard');
  };
  const [isChecked, setIsChecked] = useState(false);
  return (
    <AuthLayout
      title="Авторизация Вашего аккаунта"
      subtitle="Пожалуйста, введите Ваши данные, чтобы в дальнейшем использовать их для авторизации на нашем проекте"
    >
      <form onSubmit={handleSubmit((data) => onSubmit(data, handleLogin))} className="space-y-6">
        {serverError && (
          <div className="bg-gta-red/20 border border-gta-red text-white p-3 rounded-lg">
            {serverError}
          </div>
        )}

        <Input
          label="Логин"
          icon="login"
          placeholder="Введите ваш логин"
          error={errors.username?.message}
          {...register('username')}
        />
        <Input
          label="Pavel_Develuxe@clashroyal.ee"
          type="email"
          icon="mail"
          placeholder="Pavel_Develuxe@clashroyal.ee"
          error={errors.email?.message}
          {...register('email')}
        />

        <div className={`checkbox-wrap ${isChecked ? 'checked' : ''}`}>
          <input checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)} type="checkbox" className="rounded bg-gta-light border-gta-gray" />
          <span className='active-span'>
            <div className="active-elenment"></div>
          </span>
          <p className="">Запомнить меня и входить автоматически</p>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isLoading}
        >
          <div className="ellipse"></div>
          <span>Авторизоваться</span>
        </Button>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;