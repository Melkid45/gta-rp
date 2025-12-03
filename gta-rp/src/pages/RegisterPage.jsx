import React, {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User } from 'lucide-react';
import { useAuthForm } from '../hooks/useAuthForm';
import { registerSchema } from '../utils/validation';
import AuthLayout from '../layout/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';

const RegisterPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    serverError,
    onSubmit,
  } = useAuthForm(registerSchema);

  const handleRegister = async (data) => {
    console.log('Register attempt:', data);
    await new Promise(resolve => setTimeout(resolve, 1500));

    localStorage.setItem('auth_token', 'fake_token');
    alert('Регистрация успешна! Теперь вы можете войти.');
    navigate('/login');
  };
  const [isChecked, setIsChecked] = useState(false);

  return (
    <AuthLayout
      title="Регистрация нового аккаунта"
      subtitle="Пожалуйста, введите Ваши данные, чтобы в дальнейшем использовать их для авторизации на нашем проекте"
    >
      <form onSubmit={handleSubmit((data) => onSubmit(data, handleRegister))} className="space-y-4">
        {serverError && (
          <div className="bg-gta-red/20 border border-gta-red text-white p-3 rounded-lg">
            {serverError}
          </div>
        )}

        <Input
          label="Логин"
          icon="login"
          placeholder="Придумайте логин"
          error={errors.username?.message}
          {...register('username')}
        />

        <Input
          label="Email"
          type="email"
          icon="mail"
          placeholder="Введите ваш email"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Пароль"
          type="password"
          icon="password"
          placeholder="Придумайте пароль"
          error={errors.password?.message}
          {...register('password')}
        />

        <Input
          label="Подтвердите пароль"
          type="password"
          icon="password"
          placeholder="Повторите пароль"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <div className={`checkbox-wrap ${isChecked ? 'checked' : ''}`}>
          <input checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)}
            type="checkbox"
            className="mt-1 rounded bg-gta-light border-gta-gray"
            required
          />
          <span className="active-span">
            <div className="active-elenment"></div>
          </span>
          <p className="text-gray-300 text-sm">
            При регистрации я соглашаюсь с{' '}
            <Link to="/rules" className="auth-link">
              правилами сервера
            </Link>
            {' '}и{' '}
            <Link to="/privacy" className="auth-link">
              общей политикой проекта
            </Link>
          </p>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isLoading}
        >
          <span>Создать аккаунт</span>
        </Button>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;