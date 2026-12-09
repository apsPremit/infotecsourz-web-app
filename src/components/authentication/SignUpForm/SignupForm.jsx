'use client';
import Link from 'next/link';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import 'react-phone-input-2/lib/style.css';
import './SignupForm.css';
import { signIn } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';
import {
  useGetCountriesQuery,
  useRegisterMutation,
} from '@/redux/services/authApi';
import ReCAPTCHA from 'react-google-recaptcha';
import Spinner from '@/components/ui/Spinner';
import PasswordInput from '../shared/PasswordInput';
import PasswordRules from '../shared/PasswordRules';
import {
  buttonClass,
  errorClass,
  inputClass,
  labelClass,
  linkClass,
} from '../shared/styles';

const SignUpForm = () => {
  const [isAgree, setAgree] = useState(false);
  const [isVerified, setVerified] = useState(false);
  const [error, setError] = useState('');
  const { data: countries } = useGetCountriesQuery();
  const [registerUser, { isLoading }] = useRegisterMutation();
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirm_password: '',
    },
  });
  const password = watch('password', '');

  const onSubmit = async ({
    email,
    password,
    confirm_password,
    name,
    country,
    company,
  }) => {
    setError('');
    try {
      const payload = {
        name,
        email,
        password: confirm_password,
        country,
        company,
      };
      const response = await registerUser(payload);
      if (response?.error) {
        setError(response?.error?.data?.message || 'something went wrong!');
      }
      await signIn('credentials', {
        email,
        password,
        callbackUrl: `/dashboard/plans`,
        redirect: true,
      });
    } catch (error) {
      setError(error?.message);
    }
  };

  const onChange = (value) => {
    setVerified(!!value);
  };

  return (
    <div>
      <h1 className='mb-1.5 text-[25px] font-semibold text-[#17142b]'>
        Create your account
      </h1>
      <p className='mb-6 text-sm text-[#6b6880]'>
        It takes a minute. No card needed to start.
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
          <label className={labelClass} htmlFor='emailField'>
            Full name<span className='text-red-500'> *</span>
          </label>
          <input
            type='text'
            id='emailField'
            placeholder='Alex Morgan'
            className={inputClass}
            {...register('name', { required: 'Full Name is required' })}
          />
          {errors.name && (
            <p className={errorClass} role='alert'>
              {errors.name?.message}
            </p>
          )}
        </div>

        <div className='mb-4'>
          <label className={labelClass} htmlFor='signupEmail'>
            Email<span className='text-red-500'> *</span>
          </label>
          <input
            type='email'
            id='signupEmail'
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

        <div className='mb-4'>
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
            render={({ field }) => (
              <PasswordInput
                id='password'
                placeholder='Create a password'
                {...field}
              />
            )}
          />
          <PasswordRules value={password} />
          {errors.password && (
            <p className={errorClass} role='alert'>
              {errors.password?.message}
            </p>
          )}
        </div>

        <div className='mb-4'>
          <label className={labelClass} htmlFor='confirm_password'>
            Confirm password<span className='text-red-500'> *</span>
          </label>
          <Controller
            name='confirm_password'
            control={control}
            rules={{
              required: 'confirm password is required',
              validate: (value) => value === password || 'Passwords must match',
            }}
            render={({ field }) => (
              <PasswordInput
                id='confirm_password'
                placeholder='Repeat the password'
                {...field}
              />
            )}
          />
          {errors.confirm_password && (
            <p className={errorClass} role='alert'>
              {errors.confirm_password?.message}
            </p>
          )}
        </div>

        <div className='grid gap-x-3 sm:grid-cols-2'>
          <div className='mb-4'>
            <label className={labelClass} htmlFor='country'>
              Country<span className='text-red-500'> *</span>
            </label>
            <select
              {...register('country', { required: 'Country is required' })}
              defaultValue=''
              name='country'
              id='country'
              className={inputClass}
            >
              <option value=''>Select country</option>
              {countries?.length > 0 &&
                countries[0]?.map((country) => (
                  <option key={country?.code} value={country?.name}>
                    {country?.name}
                  </option>
                ))}
            </select>
            {errors.country && (
              <p className={errorClass} role='alert'>
                {errors.country?.message}
              </p>
            )}
          </div>
          <div className='mb-4'>
            <label className={labelClass} htmlFor='company'>
              Company{' '}
              <span className='font-normal text-[#6b6880]'>(optional)</span>
            </label>
            <input
              type='text'
              id='company'
              placeholder='Studio name'
              className={inputClass}
              {...register('company')}
            />
          </div>
        </div>

        <label
          htmlFor='agree_terms'
          className='mb-4 flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-[#6b6880]'
        >
          <input
            onChange={() => setAgree(!isAgree)}
            id='agree_terms'
            checked={isAgree}
            type='checkbox'
            className='mt-1 h-4 w-4 accent-main'
          />
          <span>
            I accept the{' '}
            <Link
              target='_blank'
              href='https://www.infotecsourz.com/terms-and-conditions/'
              className={linkClass}
            >
              Terms
            </Link>{' '}
            and{' '}
            <Link
              target='_blank'
              href='https://www.infotecsourz.com/privacy-policy/'
              className={linkClass}
            >
              Privacy policy
            </Link>
            .
          </span>
        </label>

        {isAgree && (
          <div className='mb-4 flex items-center justify-center'>
            <ReCAPTCHA
              badge='inline'
              type='image'
              sitekey='6LfnnzQqAAAAAFFTCUdEI3WEtUTpmlUP5l6radc7'
              onChange={onChange}
            />
          </div>
        )}

        <button
          disabled={!isAgree || !isVerified || isLoading}
          className={buttonClass}
          type='submit'
        >
          Create account
          {isLoading && <Spinner />}
        </button>
      </form>

      <p className='mt-5 text-center text-sm text-[#6b6880]'>
        Already have an account?{' '}
        <Link href='/login' className={linkClass}>
          Log in
        </Link>
      </p>
      <Toaster />
    </div>
  );
};

export default SignUpForm;
