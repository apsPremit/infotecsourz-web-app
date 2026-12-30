'use client';
import { StateContext } from '../../../../context/StateProvider';
import React, { useContext, useState } from 'react';
import { IoMdCheckmark } from 'react-icons/io';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Swal from 'sweetalert2';
import PricingTable from '../../../shared/PricingTable/PricingTable';
import { useSession } from 'next-auth/react';
import { useAuth } from '@/context/AuthProvider';
import Link from 'next/link';

const SinglePackage = ({ plan }) => {
  const { setSelectedPackage, selectedPackage } = useContext(StateContext);
  const [isShowPricingModal, setShowPricingModal] = useState(false);
  const router = useRouter();
  const { userData } = useAuth();
  const params = useSearchParams();
  const callback = params.get('callback');
  const [showDetails, setShowDetails] = useState(false);
  const handleNavigation = (plan) => {
    if (plan?.type !== 'paid') {
      return router.push(`/dashboard/pricing/no-payment?plan=${plan?.id}`);
    }
    Swal.fire({
      title: 'Subscribe to this plan?',
      text: `Your current plan will be cancelled and replaced by this one.`,
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes',
    }).then((result) => {
      if (result.isConfirmed) {
        router.push(`/dashboard/pricing/billing?plan=${plan?.id}`);
      }
    });
  };

  const getPerCost = (price, photos) => {
    const perPhotCost = price / photos;
    return perPhotCost.toFixed(2);
  };

  const {
    id,
    plan_name,
    price,
    credit,
    spec,
    facilities,
    free_credit,
    type,
    validity,
    bill_type,
    turn_around_time,
    title,
  } = plan || {};

  const isCurrent = id === userData?.subscription?.plan_id;
  const trialUsed = type === 'free' && userData?.able_free_trial === false;
  const perPhoto = credit > 0 && price > 0 ? getPerCost(price, credit) : null;

  const features = [
    ...(spec || []),
    credit > 0 ? `${credit} credits` : null,
    credit > 0 ? `${credit} photos` : null,
    type === 'pay-as-go' ? 'Unlimited credits' : null,
    type === 'pay-as-go' ? 'Unlimited photos' : null,
    free_credit > 0 ? `${free_credit} credits` : null,
    free_credit > 0 ? `${free_credit} photos` : null,
    turn_around_time?.length > 0
      ? `${
          turn_around_time.length > 1
            ? `${turn_around_time[0]}-${turn_around_time[turn_around_time.length - 1]}`
            : turn_around_time[0]
        } hours turn around time`
      : null,
    type === 'pay-as-go' ? 'Pay only for the services you pick' : null,
    'All services included',
  ].filter(Boolean);

  return (
    <>
      <div
        className={`relative flex flex-col rounded-xl border bg-white p-6 ${
          isCurrent ? 'border-2 border-main' : 'border-shadow'
        }`}
      >
        {isCurrent && (
          <span className='absolute -top-3 left-5 rounded-full bg-main px-3 py-0.5 text-xs font-semibold text-white'>
            Your plan
          </span>
        )}
        <div className='min-h-[88px]'>
          <h1 className='text-xl font-bold capitalize'>{plan_name}</h1>
          {price > 0 && (
            <p className='mt-1 text-3xl font-bold'>
              ${price}
              {bill_type && (
                <span className='text-sm font-normal text-gray-500'>
                  {' '}
                  /{' '}
                  {bill_type === 'custom'
                    ? `${validity} days`
                    : bill_type?.split('ly')[0]}
                </span>
              )}
            </p>
          )}
          {free_credit > 0 && (
            <p className='mt-1 text-3xl font-bold'>
              {free_credit}
              <span className='text-sm font-normal text-gray-500'>
                {' '}
                credits / {validity} days
              </span>
            </p>
          )}
          {type === 'pay-as-go' && (
            <p className='mt-1 text-xl font-bold'>Starts from $0.39</p>
          )}
          {title && <p className='mt-1 text-sm text-gray-500'>{title}</p>}
        </div>

        {perPhoto && (
          <span className='mt-3 self-start rounded-lg bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-600'>
            ${perPhoto} per photo
          </span>
        )}

        <ul className='my-5 grid flex-1 content-start gap-2.5 text-sm'>
          {features.map((feature) => (
            <li key={feature} className='flex items-start gap-2'>
              <IoMdCheckmark className='mt-0.5 flex-none text-green-600' />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {facilities?.length > 0 && (
          <div className='mb-3'>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className='text-sm font-semibold text-main'
            >
              {showDetails ? 'Fewer features' : 'More features'}
            </button>
            <div className={showDetails ? 'mt-2' : 'hidden'}>
              {facilities.map((item, i) => (
                <p key={i} className='my-2 flex items-start gap-2 text-sm'>
                  <IoMdCheckmark className='mt-0.5 flex-none text-green-600' />
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </div>
        )}

        {type === 'pay-as-go' && (
          <button
            onClick={() => setShowPricingModal(true)}
            className='mb-3 self-start text-sm font-semibold text-main underline'
          >
            About pricing
          </button>
        )}

        {isCurrent ? (
          <div className='grid gap-2'>
            {type === 'paid' && (
              <Link
                href={`/dashboard/buy-credit?plan=${id}`}
                className='rounded-lg bg-green-500 px-3.5 py-2.5 text-center text-sm font-semibold text-white hover:bg-green-600'
              >
                Add credit
              </Link>
            )}
            <button
              disabled
              title='You already have this plan. Choose another plan.'
              className='w-full rounded-lg bg-gray-200 px-3.5 py-2.5 text-sm font-semibold text-gray-500'
            >
              Current plan
            </button>
          </div>
        ) : (
          <div className='group relative flex justify-center'>
            <button
              disabled={trialUsed}
              onClick={() => handleNavigation(plan)}
              className='w-full rounded-lg bg-main px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-gray-300'
            >
              {type === 'free' ? 'Start free trial' : 'Subscribe'}
            </button>
            {type === 'pay-as-go' && (
              <span className='absolute -top-10 scale-0 rounded bg-slate-500 p-2 text-xs text-white transition-all group-hover:scale-100'>
                Charge depends on your retouching needs.
              </span>
            )}
            {trialUsed && (
              <span className='absolute -top-10 scale-0 rounded bg-slate-800 p-2 text-xs text-white transition-all group-hover:scale-100'>
                You already used the free trial
              </span>
            )}
          </div>
        )}
      </div>
      <PricingTable
        isShowPricingModal={isShowPricingModal}
        setShowPricingModal={setShowPricingModal}
      />
    </>
  );
};

export default SinglePackage;
