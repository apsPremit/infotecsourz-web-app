'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import OtpInput from 'react-otp-input';
import {
  useForgetPasswordMutation,
  useVerifyOtpMutation,
} from '@/redux/services/authApi';
import toast, { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'next/navigation';
import { setTime } from '@/redux/features/timeSlice';
import Spinner from '@/components/ui/Spinner';
import Timer from '../Timer/Timer';
import { buttonClass } from '../shared/styles';

const OtpVerifyForm = () => {
  const [otp, setOtp] = useState(null);
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const [forgetPassword, { isLoading: forgetLoading }] =
    useForgetPasswordMutation();
  const dispatch = useDispatch();
  const router = useRouter();
  const time = useSelector((state) => state.timer.time);
  const search = useSearchParams();
  const email = search.get('email');

  const handleOpt = async () => {
    const response = await verifyOtp({ otp });
    if (response.error) {
      toast.error(response?.error?.data?.message || 'something went wrong');
    }
    if (response.data) {
      const token = response?.data?.data?.token;
      router.push(`/new-password?t=${token}`);
    }
  };

  const handleResend = async (event) => {
    event.preventDefault();
    const response = await forgetPassword({ email });
    if (response?.error) {
      return toast.error(
        response?.error?.data?.message || 'something went wrong'
      );
    }
    if (response?.data) {
      dispatch(setTime(180));
      toast.success('otp resent');
    }
  };

  return (
    <div>
      <Link
        href='/forget-password'
        className='mb-5 inline-block text-[13.5px] text-[#6b6880] hover:text-main'
      >
        ← Back
      </Link>
      <h1 className='mb-1.5 text-[25px] font-semibold text-[#17142b]'>
        Check your email
      </h1>
      <p className='mb-3 text-sm text-[#6b6880]'>
        Enter the 6-digit code we sent to your email address.
      </p>
      {email && (
        <div className='mb-5 inline-flex items-center rounded-full bg-[#f1edff] px-3 py-1.5 text-[13px] font-medium text-[#32249b]'>
          {email}
        </div>
      )}

      <div className='mb-4 mt-1'>
        <OtpInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          containerStyle={{ justifyContent: 'space-between', gap: '8px' }}
          renderInput={(props) => (
            <input
              {...props}
              className='aspect-square w-full max-w-[52px] rounded-xl border border-shadow text-center text-[22px] font-semibold outline-0 focus:border-main focus:ring-4 focus:ring-[#e4dcff]'
              style={{ width: '100%' }}
            />
          )}
        />
      </div>

      <div className='mb-5 flex items-center justify-between text-[13.5px] text-[#6b6880]'>
        {time > 0 ? (
          <Timer />
        ) : forgetLoading ? (
          <Spinner />
        ) : (
          <span>
            No code?{' '}
            <button
              onClick={handleResend}
              className='font-medium text-main hover:underline'
            >
              Resend
            </button>
          </span>
        )}
      </div>

      <button
        onClick={handleOpt}
        className={buttonClass}
        type='submit'
        disabled={isLoading}
      >
        Verify and continue
        {isLoading && <Spinner />}
      </button>
      <Toaster />
    </div>
  );
};

export default OtpVerifyForm;
