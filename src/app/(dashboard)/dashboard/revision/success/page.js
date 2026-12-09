import SuccessButton from '@/components/dashboard/revision/RevisionSubmitForm/SuccessButton/SuccessButton';
import Link from 'next/link';
import React from 'react';
import { IoCheckmark } from 'react-icons/io5';

const RevisionSuccess = ({ searchParams }) => {
  const { orderId } = searchParams;

  return (
    <div className='flex min-h-[calc(100vh-100px)] items-center justify-center px-4'>
      <div className='w-full max-w-md rounded-2xl border border-shadow bg-white p-8 text-center shadow-lg'>
        <span className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-3xl text-white'>
          <IoCheckmark />
        </span>
        <h1 className='mt-4 text-2xl font-bold'>Revision request sent</h1>
        {orderId && (
          <p className='mt-1 text-sm text-gray-500'>Order #{orderId}</p>
        )}
        <p className='mt-4 text-sm text-gray-600'>
          Our editors will make the changes. We&apos;ll email you when it is
          done and update the order status on your dashboard.
        </p>
        <div className='mt-6 grid gap-2'>
          {orderId && (
            <Link
              href={`/dashboard/order/${orderId}`}
              className='rounded-lg bg-main px-4 py-2.5 text-sm font-semibold text-white hover:bg-mainHover'
            >
              View this order
            </Link>
          )}
          <SuccessButton />
        </div>
      </div>
    </div>
  );
};

export default RevisionSuccess;
