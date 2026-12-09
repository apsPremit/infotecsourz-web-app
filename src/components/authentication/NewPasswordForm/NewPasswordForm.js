'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import Spinner from '@/components/ui/Spinner';
import { useResetPasswordMutation } from '@/redux/services/authApi';
import PasswordInput from '../shared/PasswordInput';
import PasswordRules from '../shared/PasswordRules';
import { buttonClass, errorClass, labelClass } from '../shared/styles';

const NewPasswordForm = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('t');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!token) {
      router.replace('/forget-password');
    }
  }, []);

  const {
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm();

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const password = watch('new_password', '');
  const onSubmit = async (data) => {
    const response = await resetPassword({
      token,
      password: data.confirm_new_password,
    });
    if (response.error) {
      toast.error(response?.error?.data?.message || 'something went wrong');
    }
    if (response.data) {
      toast.success('password reset successfully');
      setDone(true);
    }
  };

  if (done) {
    return (
      <div className='text-center'>
        <div className='mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-green-600 text-3xl text-white'>
          ✓
        </div>
        <h1 className='mb-1.5 text-[25px] font-semibold text-[#17142b]'>
          Password updated
        </h1>
        <p className='mb-6 text-sm text-[#6b6880]'>
          You can now log in with your new password.
        </p>
        <Link href='/login' className={buttonClass}>
          Go to login
        </Link>
        <Toaster />
      </div>
    );
  }

  return (
    <div>
      <h1 className='mb-1.5 text-[25px] font-semibold text-[#17142b]'>
        Create a new password
      </h1>
      <p className='mb-6 text-sm text-[#6b6880]'>
        Choose a strong password you have not used before.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} action=''>
        <div className='mb-4'>
          <label className={labelClass} htmlFor='new_password'>
            New password<span className='text-red-500'> *</span>
          </label>
          <Controller
            name='new_password'
            control={control}
            defaultValue=''
            rules={{
              required: 'New password is required',
              pattern: {
                value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/,
                message:
                  'Password must be 8+ characters and include at least one uppercase letter, one number, and one special character',
              },
            }}
            render={({ field }) => (
              <PasswordInput
                id='new_password'
                placeholder='New password'
                {...field}
              />
            )}
          />
          <PasswordRules value={password} />
          {errors.new_password && (
            <p className={errorClass} role='alert'>
              {errors.new_password?.message}
            </p>
          )}
        </div>

        <div className='mb-5'>
          <label className={labelClass} htmlFor='confirm_new_password'>
            Confirm new password<span className='text-red-500'> *</span>
          </label>
          <Controller
            name='confirm_new_password'
            control={control}
            defaultValue=''
            rules={{
              required: 'Confirm new password is required',
              validate: (value) =>
                value === password || 'Confirm password must be matched',
            }}
            render={({ field }) => (
              <PasswordInput
                id='confirm_new_password'
                placeholder='Repeat the password'
                {...field}
              />
            )}
          />
          {errors.confirm_new_password && (
            <p className={errorClass} role='alert'>
              {errors.confirm_new_password?.message}
            </p>
          )}
        </div>

        <button disabled={isLoading} className={buttonClass} type='submit'>
          Update password
          {isLoading && <Spinner />}
        </button>
      </form>
      <Toaster />
    </div>
  );
};

export default NewPasswordForm;
