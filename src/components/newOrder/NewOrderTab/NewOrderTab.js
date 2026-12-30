'use client';
import React, { useContext } from 'react';
import { BsCheckLg } from 'react-icons/bs';
import { StateContext } from '@/context/StateProvider';
import { getOrderSteps } from '../stepConfig';

// Progress bar: finished steps get a check mark and can be clicked to go back.
const NewOrderTab = () => {
  const { currentSlide, setCurrentSlide, photoType } = useContext(StateContext);

  return (
    <nav aria-label='Order steps'>
      <ol className='flex gap-1.5 overflow-x-auto pb-1'>
        {getOrderSteps(photoType).map((step, index) => {
          const done = step.id < currentSlide;
          const current = step.id === currentSlide;
          return (
            <li key={step.id} className='min-w-[96px] flex-1'>
              <button
                type='button'
                disabled={!done}
                onClick={() => setCurrentSlide(step.id)}
                aria-current={current ? 'step' : undefined}
                className='flex w-full flex-col gap-2 text-left disabled:cursor-default'
              >
                <span
                  className={`h-1.5 rounded-full ${
                    done || current ? 'bg-main' : 'bg-shadow'
                  }`}
                />
                <span
                  className={`flex items-center gap-1.5 whitespace-nowrap text-xs ${
                    current ? 'font-semibold text-black' : 'text-gray-500'
                  }`}
                >
                  <span
                    className={`flex h-[18px] w-[18px] items-center justify-center rounded-full text-[10px] font-bold ${
                      done
                        ? 'bg-emerald-600 text-white'
                        : current
                          ? 'bg-main text-white'
                          : 'bg-shadow text-gray-700'
                    }`}
                  >
                    {done ? <BsCheckLg size={9} /> : index + 1}
                  </span>
                  {step.short}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default NewOrderTab;
