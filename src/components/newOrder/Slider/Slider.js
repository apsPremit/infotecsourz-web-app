'use client';
import React from 'react';
import config from '@/config';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentSlide } from '@/redux/features/orderSlice';
import { selectOrder } from '@/redux/orderSelectors';
import FinalSlide from '@/components/newOrder/slides/FinalSlide/FinalSlide';
import AlignSlide from '@/components/newOrder/slides/AlignSlide/AlignSlide';
import BackgroundSlide from '@/components/newOrder/slides/BackgroundSlide/BackgroundSlide';
import FormatSlide from '@/components/newOrder/slides/FormatSlide/FormatSlide';
import OrderName from '../slides/OrderName/OrderName';
import SlideFoot from '../slides/SlideFoot/SlideFoot';
import TypeSlide from '../slides/TypeSlide/TypeSlide';
import PlatformSlide from '../slides/PlatformSlide/PlatformSlide';
import OrderSummary from '../OrderSummary/OrderSummary';
import { getOrderSteps } from '../stepConfig';

const Slider = () => {
  const dispatch = useDispatch();
  const { currentSlide, photoType } = useSelector(selectOrder);
  // Live order summary on the side. On by default; turn off with
  // NEXT_PUBLIC_SHOW_ORDER_PREVIEW=false (see src/config/index.js).
  const showPreview = config.show_order_preview;
  const steps = getOrderSteps(photoType);
  const stepIndex = steps.findIndex(({ id }) => id === currentSlide);
  const step = steps[stepIndex];

  // prev button handler
  const handlePrev = () => {
    if (stepIndex > 0) {
      dispatch(setCurrentSlide(steps[stepIndex - 1].id));
    }
  };

  // next button handler
  const handleNext = () => {
    if (stepIndex < steps.length - 1) {
      dispatch(setCurrentSlide(steps[stepIndex + 1].id));
    }
  };

  return (
    <div
      className={`mt-6 grid gap-5 ${
        showPreview ? 'lg:grid-cols-[minmax(0,1fr)_300px]' : ''
      }`}
    >
      <div className='w-full rounded-xl border-2 border-shadow p-5'>
        <p className='text-xs font-semibold uppercase tracking-wider text-main'>
          Step {stepIndex + 1} of {steps.length}
        </p>
        <h1 className='mt-1 text-xl font-bold'>{step.title}</h1>
        <p className='mt-1 max-w-2xl text-sm leading-6 text-gray-500'>
          {step.why}
        </p>

        <div className='mt-6'>
          {currentSlide === 1 && <TypeSlide />}
          {currentSlide === 2 && <OrderName />}
          {currentSlide === 3 && <FormatSlide />}
          {currentSlide === 4 && <BackgroundSlide />}
          {currentSlide === 5 && <PlatformSlide />}
          {currentSlide === 6 && <AlignSlide />}
          {currentSlide === 7 && <FinalSlide />}
        </div>

        <SlideFoot
          handlePrev={handlePrev}
          handleNext={handleNext}
          currentSlide={currentSlide}
        />
      </div>
      {showPreview && <OrderSummary />}
    </div>
  );
};

export default Slider;
