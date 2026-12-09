'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthProvider';

const CreditBuyForm = ({ plan }) => {
  const [credit, setCredit] = useState(0);
  const { userData } = useAuth();
  const router = useRouter();
  const perCreditCost = plan.price / plan.credit;

  const perPrice = perCreditCost;
  // PayPal accepts at most 2 decimals, so round the total to cents.
  const total = Math.round(credit * perPrice * 100) / 100;
  const orderDetails = { credit, price: total };

  return (
    <div className='mx-auto max-w-lg'>
      <Link
        href='/dashboard'
        className='text-sm font-semibold text-main hover:underline'
      >
        ← Back to dashboard
      </Link>
      <div className='mt-3 rounded-xl bg-white p-6 md:p-8'>
        <p className='text-xs font-semibold uppercase tracking-wider text-main'>
          Top up
        </p>
        <h1 className='mb-4 mt-1 text-2xl font-bold'>Buy credit</h1>

        <dl>
          <div className='flex justify-between border-b border-gray-100 py-2.5 text-sm'>
            <dt className='text-gray-500'>Plan</dt>
            <dd className='font-semibold capitalize'>
              {userData?.subscription?.plan_name}
            </dd>
          </div>
          <div className='flex items-center justify-between border-b border-gray-100 py-2.5 text-sm'>
            <dt className='text-gray-500'>
              <label htmlFor='credit_amount'>Credits to buy</label>
            </dt>
            <dd>
              <input
                id='credit_amount'
                onChange={(e) => setCredit(e.target.value)}
                type='number'
                min='0'
                className='w-28 rounded-[10px] border border-shadow px-3 py-2 text-right font-semibold outline-0 focus:border-main focus:ring-4 focus:ring-[#e4dcff]'
                defaultValue={credit}
              />
            </dd>
          </div>
          <div className='flex justify-between py-2.5 text-sm'>
            <dt className='text-gray-500'>Price per credit</dt>
            <dd className='font-semibold'>
              ${parseFloat(perPrice).toFixed(2)}
            </dd>
          </div>
        </dl>

        <div className='my-5 flex items-center justify-between rounded-lg bg-[#f1edff] px-4 py-3'>
          <span className='text-sm font-semibold'>Total</span>
          <span className='text-xl font-bold text-main'>
            ${total.toFixed(2)}
          </span>
        </div>

        <button
          disabled={credit < 1}
          onClick={() =>
            router.push(
              `/dashboard/credit-checkout?price=${encodeURIComponent(
                orderDetails.price
              )}&credit=${encodeURIComponent(
                orderDetails.credit
              )}&sub=${encodeURIComponent(userData?.subscription?.id)}`
            )
          }
          className='w-full rounded-lg bg-main py-3 text-base font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-gray-300'
        >
          Continue to checkout
        </button>
      </div>
    </div>
  );
};

export default CreditBuyForm;
