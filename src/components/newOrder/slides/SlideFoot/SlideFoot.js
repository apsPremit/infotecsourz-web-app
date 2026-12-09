'use client';
import React, { useContext } from 'react';
import config from '@/config';
import { StateContext } from '@/context/StateProvider';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import { useAuth } from '@/context/AuthProvider';
import { NEW_ORDER_STEPS, getStepHint } from '../../stepConfig';

const SlideFoot = ({ handlePrev, handleNext, currentSlide }) => {
  const state = useContext(StateContext);
  const { photoType, productTotalCost, modelTotalCost } = state;

  const router = useRouter();
  const { userData } = useAuth();
  const hint = getStepHint(currentSlide, state);
  const isPayAsGo = userData?.subscription?.plan_type === 'pay-as-go';

  const goToNextPage = () => {
    if (currentSlide === 7) {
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
          (currentSlide < 7
            ? `Next: ${NEW_ORDER_STEPS[currentSlide].short}`
            : 'Next: upload your photos')}
        {/* when the side summary is hidden, keep the per-photo price visible */}
        {!config.show_order_preview && isPayAsGo && currentSlide > 1 && (
          <span className='ml-3 font-bold text-black'>
            ${photoType === 'model' ? modelTotalCost : productTotalCost}
            <span className='text-sm font-normal'>/image</span>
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
          {currentSlide === 7 ? 'Continue to upload' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default SlideFoot;
