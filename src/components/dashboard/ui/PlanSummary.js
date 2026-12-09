'use client';
import React from 'react';
import Link from 'next/link';

// Shared card for the two plan checkout pages: rows, total, button, terms.
const PlanSummary = ({
  rows,
  totalLabel,
  buttonLabel,
  disabled,
  onConfirm,
  agreed,
  onAgreeChange,
}) => (
  <div className='mx-auto max-w-lg'>
    <Link
      href='/dashboard/pricing'
      className='text-sm font-semibold text-main hover:underline'
    >
      ← Back to plans
    </Link>
    <div className='mt-3 rounded-xl bg-white p-6 md:p-8'>
      <p className='text-xs font-semibold uppercase tracking-wider text-main'>
        Checkout
      </p>
      <h1 className='mb-4 mt-1 text-2xl font-bold'>Your plan</h1>

      <dl>
        {rows.map((row) => (
          <div
            key={row.title}
            className='flex justify-between border-b border-gray-100 py-2.5 text-sm last:border-0'
          >
            <dt className='text-gray-500'>{row.title}</dt>
            <dd className='font-semibold capitalize'>{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className='my-5 flex items-center justify-between rounded-lg bg-[#f1edff] px-4 py-3'>
        <span className='text-sm font-semibold'>Total today</span>
        <span className='text-xl font-bold text-main'>{totalLabel}</span>
      </div>

      <button
        disabled={disabled}
        onClick={onConfirm}
        className='w-full rounded-lg bg-main py-3 text-base font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-gray-300'
      >
        {buttonLabel}
      </button>
      <label
        htmlFor='agree_terms'
        className='mt-3 flex cursor-pointer items-start gap-x-3'
      >
        <input
          onChange={onAgreeChange}
          checked={agreed}
          id='agree_terms'
          type='checkbox'
          className='mt-1 h-4 w-4 accent-main'
        />
        <p className='text-sm'>
          I accept{' '}
          <Link
            target='_blank'
            href='https://www.infotecsourz.com/terms-and-conditions/'
            className='text-main hover:underline'
          >
            Terms
          </Link>
          <span className='px-2'>&</span>
          <Link
            target='_blank'
            href='https://www.infotecsourz.com/privacy-policy/'
            className='text-main hover:underline'
          >
            Privacy policy
          </Link>
        </p>
      </label>
    </div>
  </div>
);

export default PlanSummary;
