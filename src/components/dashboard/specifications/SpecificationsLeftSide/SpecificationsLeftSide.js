'use client';
import config from '@/config';
import { useAuth } from '@/context/AuthProvider';
import { setReturnTime } from '@/redux/features/orderSlice';
import { selectOrder, selectUpload } from '@/redux/orderSelectors';
import axios from 'axios';
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

// Turn around options come from the customer's plan.
const SpecificationsLeftSide = () => {
  const dispatch = useDispatch();
  const { orderName, returnTime } = useSelector(selectOrder);
  const { imageQuantityFromUrl, images } = useSelector(selectUpload);
  const { userData } = useAuth();
  const session = useSession();
  const accessToken = session?.data?.user?.accessToken;
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const fetchPlan = async () => {
      const planId = userData?.subscription?.plan_id;
      if (planId) {
        try {
          const response = await axios.get(
            `${config.api_base_url}/plans/${planId}`,
            { headers: { Authorization: `Bearer ${accessToken}` } }
          );
          const result = await response.data;

          setPlan(result.data);
        } catch (error) {
          console.log('error', error);
        }
      }
    };
    fetchPlan();
  }, [userData, accessToken]);

  const photos =
    imageQuantityFromUrl > 0 ? imageQuantityFromUrl : images?.length;
  const options = plan?.turn_around_time || [];

  return (
    <div>
      <p className='text-xs font-semibold uppercase tracking-wider text-main'>
        Almost done
      </p>
      <h3 className='mb-1 mt-1 text-2xl font-bold'>Instructions & delivery</h3>
      <p className='text-sm text-gray-500'>
        Tell our editors what you want and choose how fast you need it.
      </p>

      <div className='mt-4 rounded-lg bg-[#f1edff] px-4 py-3 text-sm text-gray-600'>
        <b className='text-black'>{orderName}</b>
        {photos ? ` · ${photos} ${photos === 1 ? 'photo' : 'photos'}` : ''}
      </div>

      <div className='mt-6'>
        <span className='mb-2 block text-sm font-semibold text-gray-700'>
          How fast do you need it? <span className='text-red-500'>*</span>
        </span>
        {options.length > 0 ? (
          <div className='grid grid-cols-2 gap-3 sm:grid-cols-3'>
            {options.map((item) => {
              const selected = Number(returnTime) === Number(item);
              return (
                <button
                  key={item}
                  type='button'
                  onClick={() => dispatch(setReturnTime(parseInt(item)))}
                  className={`rounded-xl border-2 p-3 text-left transition ${
                    selected
                      ? 'border-main bg-[#f1edff]'
                      : 'border-shadow bg-white hover:border-[#b9a8f7]'
                  }`}
                >
                  <b className='block text-base'>{item} hours</b>
                  <small className='text-xs text-gray-500'>
                    {selected ? 'Selected' : 'Choose'}
                  </small>
                </button>
              );
            })}
          </div>
        ) : (
          <p className='text-sm text-gray-500'>Loading your options...</p>
        )}
        <p className='mt-2 text-xs text-gray-500'>
          Options come from your plan.
        </p>
      </div>
    </div>
  );
};

export default SpecificationsLeftSide;
