import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

export const useAuthForm = (schema, defaultValues = {}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const onSubmit = async (data, callback) => {
    setIsLoading(true);
    setServerError('');

    try {
      // Имитация запроса к серверу
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (callback) {
        await callback(data);
      }
      
      console.log('Form submitted:', data);
      return { success: true, data };
    } catch (error) {
      setServerError(error.message || 'Произошла ошибка');
      return { success: false, error };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    isLoading,
    serverError,
    setServerError,
    onSubmit,
    reset,
  };
};