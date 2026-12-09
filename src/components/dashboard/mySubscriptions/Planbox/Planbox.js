'use client';

import React from 'react';
import moment from 'moment';
import Link from 'next/link';
import { canRenew, renewHref } from '@/components/dashboard/ui/PlanAlert';

const PlanBox = ({ subscription }) => {
  const {
    plan_name,
    total_credit,
    transaction,
    validity,
    createdAt,
    status,
    free_credit,
    plan_type,
    expiration,
  } = subscription || {};
  const payAsGo = plan_type === 'pay-as-go';

  return (
    <div className='overflow-hidden rounded-xl bg-gradient-to-r from-[#3a14c9] to-[#7551ff] p-6 text-white md:p-8'>
      <div className='flex flex-wrap items-start justify-between gap-5'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-wider text-white/70'>
            Your plan
          </p>
          <h3 className='mt-1 flex items-center gap-3 text-2xl font-bold capitalize'>
            {plan_name}
            {status && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  status !== 'active' ? 'bg-red-500' : 'bg-white/20'
                }`}
              >
                {status}
              </span>
            )}
          </h3>
          {!payAsGo && expiration && (
            <p className='mt-2 text-sm text-white/80'>
              Renews or expires on {moment(expiration).format('MMM D, YYYY')}
            </p>
          )}
          <div className='mt-5 flex flex-wrap gap-2'>
            <Link
              href='/dashboard/pricing'
              className='inline-block rounded-lg bg-white px-4 py-2 text-sm font-semibold text-main hover:bg-gray-100'
            >
              Upgrade plan
            </Link>
            {canRenew(subscription) && (
              <Link
                href={renewHref(subscription)}
                className='inline-block rounded-lg border border-white/60 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10'
              >
                Renew now
              </Link>
            )}
          </div>
        </div>
        <dl className='grid grid-cols-2 gap-x-8 gap-y-3 text-sm'>
          <div>
            <dt className='text-white/70'>Credits</dt>
            <dd className='text-lg font-bold'>
              {total_credit || free_credit || 'Unlimited'}
            </dd>
          </div>
          {!payAsGo && (
            <div>
              <dt className='text-white/70'>Paid</dt>
              <dd className='text-lg font-bold'>
                ${transaction?.total_amount || '0'}
              </dd>
            </div>
          )}
          <div>
            <dt className='text-white/70'>Validity</dt>
            <dd className='font-semibold'>
              {payAsGo ? 'No expiry' : `${validity} days`}
            </dd>
          </div>
          <div>
            <dt className='text-white/70'>Started</dt>
            <dd className='font-semibold'>
              {moment(createdAt).format('MMM D, YYYY')}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default PlanBox;
