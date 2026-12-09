'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

const SuccessButton = () => {
  const router = useRouter();
  const handleGoToDashboard = () => {
    router.refresh();
    router.replace('/dashboard');
  };
  return (
    <button
      onClick={handleGoToDashboard}
      className='rounded-lg border border-shadow px-4 py-2.5 text-sm font-semibold hover:bg-gray-50'
    >
      Go to dashboard
    </button>
  );
};

export default SuccessButton;
