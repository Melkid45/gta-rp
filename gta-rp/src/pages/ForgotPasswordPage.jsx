import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Key, CheckCircle } from 'lucide-react';
import { useAuthForm } from '../hooks/useAuthForm';
import { forgotPasswordSchema } from '../utils/validation';
import AuthLayout from '../layout/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';

const ForgotPasswordPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    serverError,
    onSubmit,
  } = useAuthForm(forgotPasswordSchema);

  const handleForgotPassword = async (data) => {
    console.log('Forgot password request:', data);
    // Здесь будет реальный запрос на восстановление
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <AuthLayout
        title="Письмо отправлено!"
        subtitle="Проверьте вашу почту для восстановления пароля"
      >
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Восстановление доступа"
      subtitle="Пожалуйста, введите Ваши данные, чтобы в дальнейшем использовать их для авторизации на нашем проекте"
    >
      <form onSubmit={handleSubmit((data) => onSubmit(data, handleForgotPassword))} className="space-y-6">
        {serverError && (
          <div className="bg-gta-red/20 border border-gta-red text-white p-3 rounded-lg">
            {serverError}
          </div>
        )}

        <Input
          label="Email"
          type="email"
          icon="mail"
          placeholder="Введите ваш email"
          error={errors.email?.message}
          {...register('email')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={isLoading}
        >
          <span>Отправить инструкции</span>
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;