'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Toaster } from 'react-hot-toast';
import { signIn } from 'next-auth/react';
import { useVerifyLoginMutation } from '@/redux/services/authApi';
import Spinner from '@/components/ui/Spinner';
import ReCAPTCHA from 'react-google-recaptcha';
import PasswordInput from '../shared/PasswordInput';
import {
  buttonClass,
  errorClass,
  inputClass,
  labelClass,
  linkClass,
} from '../shared/styles';

const LoginForm = () => {
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      full_name: '',
      email: '',
      password: '',
      confirm_password: '',
    },
  });
  const [verifyLogin, { isLoading }] = useVerifyLoginMutation();

  const onSubmit = async (data) => {
    const { email, password } = data || {};
    setError('');
    try {
      const response = await verifyLogin(data);
      if (response?.error) {
        setError(response?.error?.data?.message || 'something went wrong!');
      }
      if (response?.data) {
        reset();
        await signIn('credentials', {
          email,
          password,
          callbackUrl: '/dashboard',
          redirect: true,
        });
      }
    } catch (error) {
      setError(error?.error);
    }
  };

  const onChange = (value) => {
    setVerified(!!value);
  };

  return (
    <div>
      <h1 className='mb-1.5 text-[25px] font-semibold text-[#17142b]'>
        Welcome back
      </h1>
      <p className='mb-6 text-sm text-[#6b6880]'>
        Log in to manage your orders and credits.
      </p>

      {error && (
        <div
          role='alert'
          className='mb-4 rounded-[10px] border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-800'
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} action=''>
        <div className='mb-4'>
          <label className={labelClass} htmlFor='loginEmail'>
            Email<span className='text-red-500'> *</span>
          </label>
          <input
            type='email'
            id='loginEmail'
            placeholder='you@company.com'
            className={inputClass}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: 'Invalid email format',
              },
            })}
          />
          {errors.email && (
            <p className={errorClass} role='alert'>
              {errors.email?.message}
            </p>
          )}
        </div>

        <div className='mb-2'>
          <label className={labelClass} htmlFor='password'>
            Password<span className='text-red-500'> *</span>
          </label>
          <Controller
            name='password'
            control={control}
            rules={{
              required: 'password is required',
              pattern: {
                value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/,
                message:
                  'Password must be 8+ characters and include at least one uppercase letter, one number, and one special character',
              },
            }}
            render={({ field }) => <PasswordInput id='password' {...field} />}
          />
          {errors.password && (
            <p className={errorClass} role='alert'>
              {errors.password?.message}
            </p>
          )}
        </div>

        <div className='mb-4 flex justify-end'>
          <Link
            href='/forget-password'
            className={`text-[13.5px] ${linkClass}`}
          >
            Forgot password?
          </Link>
        </div>

        <div className='mb-4 flex items-center justify-center'>
          <ReCAPTCHA
            badge='inline'
            type='image'
            sitekey='6LfnnzQqAAAAAFFTCUdEI3WEtUTpmlUP5l6radc7'
            onChange={onChange}
          />
        </div>

        <button
          disabled={!verified || isLoading}
          className={buttonClass}
          type='submit'
        >
          Log in
          {isLoading && <Spinner />}
        </button>
      </form>

      <p className='mt-5 text-center text-sm text-[#6b6880]'>
        New to Infotecsourz?{' '}
        <Link href='/signup' className={linkClass}>
          Create an account
        </Link>
      </p>
      <Toaster />
    </div>
  );
};

export default LoginForm;
