'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import toast, { Toaster } from 'react-hot-toast';
import { useForgetPasswordMutation } from '@/redux/services/authApi';
import { useDispatch } from 'react-redux';
import { setTime } from '@/redux/features/timeSlice';
import { useRouter } from 'next/navigation';
import Spinner from '@/components/ui/Spinner';
import {
  buttonClass,
  errorClass,
  inputClass,
  labelClass,
  linkClass,
} from '../shared/styles';

const ResetForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [forgetPassword, { isLoading }] = useForgetPasswordMutation();
  const dispatch = useDispatch();
  const router = useRouter();

  const onSubmit = async ({ email }) => {
    const response = await forgetPassword({ email });
    if (response?.error) {
      return toast.error(
        response?.error?.data?.message || 'something went wrong'
      );
    }
    if (response?.data) {
      dispatch(setTime(180));
      toast.success('please check your email');
      router.push(`verify-otp?email=${email}`);
    }
  };

  return (
    <div>
      <Link
        href='/login'
        className='mb-5 inline-block text-[13.5px] text-[#6b6880] hover:text-main'
      >
        ← Back to login
      </Link>
      <h1 className='mb-1.5 text-[25px] font-semibold text-[#17142b]'>
        Forgot your password?
      </h1>
      <p className='mb-6 text-sm leading-relaxed text-[#6b6880]'>
        Enter the email you signed up with. We will send you a code to reset it.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} action=''>
        <div className='mb-4'>
          <label className={labelClass} htmlFor='otp_email'>
            Email<span className='text-red-500'> *</span>
          </label>
          <input
            type='email'
            id='otp_email'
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

        <button disabled={isLoading} className={buttonClass} type='submit'>
          Send reset code
          {isLoading && <Spinner />}
        </button>
      </form>

      <p className='mt-5 text-center text-sm text-[#6b6880]'>
        Remembered it?{' '}
        <Link className={linkClass} href='/login'>
          Log in
        </Link>
      </p>
      <Toaster />
    </div>
  );
};

export default ResetForm;
