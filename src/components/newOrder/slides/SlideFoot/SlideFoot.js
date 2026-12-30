'use client';
import React, { useContext } from 'react';
import config from '@/config';
import { StateContext } from '@/context/StateProvider';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import { useAuth } from '@/context/AuthProvider';
import { getOrderSteps, getStepHint } from '../../stepConfig';

const SlideFoot = ({ handlePrev, handleNext, currentSlide }) => {
  const state = useContext(StateContext);
  const { photoType, photoTotalCost, roomService, stagingCost } = state;
  const steps = getOrderSteps(photoType);
  const nextStep = steps[steps.findIndex(({ id }) => id === currentSlide) + 1];

  const router = useRouter();
  const { userData } = useAuth();
  const hint = getStepHint(currentSlide, state);
  const isPayAsGo = userData?.subscription?.plan_type === 'pay-as-go';

  const goToNextPage = () => {
    if (!nextStep) {
      return router.push('/dashboard/upload');
    }
    if (
      !userData?.subscription ||
      (userData?.subscription?.plan_type !== 'pay-as-go' &&
        userData?.subscription?.remaining_credit < 1)
    ) {
      return Swal.fire({
        title: 'You have no subscription, Please subscription to any plan',
        icon: 'warning',
        confirmButtonText: 'Upgrade',
      }).then((result) => {
        if (result.isConfirmed) {
          router.push('/dashboard/pricing');
        }
      });
    } else if (userData?.subscription?.status !== 'active') {
      return Swal.fire({
        title: 'Your subscription is expired please renew or upgrade you plan',
        icon: 'warning',
        confirmButtonText: 'Upgrade',
      }).then((result) => {
        if (result.isConfirmed) {
          router.push('/dashboard/pricing');
        }
      });
    } else {
      handleNext();
    }
  };

  return (
    <div className='mt-6 flex items-center justify-between gap-4 border-t border-shadow pt-4'>
      <div className='text-sm text-gray-500'>
        {hint ||
          (nextStep ? `Next: ${nextStep.short}` : 'Next: upload your photos')}
        {/* when the side summary is hidden, keep the per-photo price visible */}
        {!config.show_order_preview && isPayAsGo && currentSlide > 1 && (
          <span className='ml-3 font-bold text-black'>
            ${photoTotalCost}
            <span className='text-sm font-normal'>/image</span>
            {roomService && ` + $${stagingCost.toFixed(2)} staging`}
          </span>
        )}
      </div>
      <div className='flex shrink-0 gap-3'>
        <button
          type='button'
          disabled={currentSlide === 1}
          onClick={handlePrev}
          className='rounded-lg border-2 border-shadow px-5 py-2 text-sm font-semibold hover:bg-dashboard_background disabled:cursor-not-allowed disabled:opacity-40'
        >
          Back
        </button>
        <button
          type='button'
          onClick={goToNextPage}
          disabled={Boolean(hint)}
          className='rounded-lg bg-main px-5 py-2 text-sm font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-shadow disabled:text-black'
        >
          {nextStep ? 'Next' : 'Continue to upload'}
        </button>
      </div>
    </div>
  );
};

export default SlideFoot;
