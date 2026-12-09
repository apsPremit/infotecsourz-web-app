'use client';
import React from 'react';
import { useAuth } from '@/context/AuthProvider';
import { BsImageAlt } from 'react-icons/bs';
import Link from 'next/link';

const FreeTrialBox = () => {
  const { userData } = useAuth();
  if (userData?.able_free_trial !== true) return null;

  return (
    <Link
      href='/dashboard/plans'
      className='flex items-center gap-4 rounded-xl border border-shadow bg-white p-5 transition hover:border-[#b9a8f7]'
    >
      <span className='flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-green-50 text-xl text-green-600'>
        <BsImageAlt />
      </span>
      <span>
        <span className='block font-semibold'>3 free credits</span>
        <span className='block text-sm text-gray-500'>
          Start your free trial
        </span>
      </span>
    </Link>
  );
};

export default FreeTrialBox;
