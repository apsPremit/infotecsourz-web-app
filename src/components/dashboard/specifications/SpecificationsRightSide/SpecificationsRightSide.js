'use client';
import config from '@/config';
import {
  ifSameVisit,
  setInstructionSource,
} from '@/redux/features/uploadSlice';
import { useOrderPricing } from '@/components/newOrder/useOrderPricing';
import {
  setCurrentSlide,
  setProductDetailsDescription,
} from '@/redux/features/orderSlice';
import { selectOrder, selectUpload } from '@/redux/orderSelectors';
import axios from 'axios';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { BsUpload } from 'react-icons/bs';
import { ImSpinner2 } from 'react-icons/im';
import { useDispatch, useSelector } from 'react-redux';
import styles from '@/app/styles.module.css';

const SpecificationsRightSide = () => {
  const dispatch = useDispatch();
  const { productDetailsDescription, returnTime } = useSelector(selectOrder);
  const { orderId, instructionSource, visit } = useSelector(selectUpload);
  const [isUploading, setUploading] = useState(false);
  const [fileNames, setFileNames] = useState([]);
  const router = useRouter();
  const { needsPaidOption } = useOrderPricing();
  const session = useSession();
  const user = session?.data?.user;

  const handleProceed = () => {
    router.push('/dashboard/billing');
  };

  const handleAddService = () => {
    dispatch(setCurrentSlide(7));
    router.push('/dashboard/new_order');
  };

  const handleInstructionUpload = async (e) => {
    setUploading(true);
    const files = e.target.files;

    const selectedFileArray = Array.from(files);
    const formData = new FormData();
    selectedFileArray.forEach((file) => formData.append('instructions', file));

    try {
      const res = await axios.post(
        `${config.api_base_url}/instructions/upload?orderId=${orderId}&user=${user?.userId}`,
        formData,
        { headers: { Authorization: `Bearer ${user?.accessToken}` } }
      );
      const result = await res.data;

      setUploading(false);
      if (result.success) {
        dispatch(
          ifSameVisit(
            visit,
            setInstructionSource(result.data.instruction_source)
          )
        );
        setFileNames(selectedFileArray.map((file) => file.name));
      }
      toast.success('upload successful');
    } catch (error) {
      console.log(error);
      setUploading(false);
      toast.error('something wrong');
    }

    e.target.value = '';
  };

  return (
    <div>
      {/* text area  */}
      <div className='mt-6 w-full'>
        <label>
          <span className='mb-2 block text-sm font-semibold text-gray-700'>
            Detail instructions{' '}
            <span className='font-normal text-gray-500'>(optional)</span>
          </span>
          <textarea
            defaultValue={productDetailsDescription}
            onBlur={(e) =>
              dispatch(setProductDetailsDescription(e.target.value))
            }
            rows={4}
            placeholder='For example: keep the shadow soft, remove the background clutter, brighten the colors.'
            className='w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-black outline-0 focus:border-main focus:ring-2 focus:ring-[#f1edff]'
          ></textarea>
        </label>
      </div>

      <div className='mt-6'>
        <span className='mb-2 block text-sm font-semibold text-gray-700'>
          Reference files{' '}
          <span className='font-normal text-gray-500'>(optional)</span>
        </span>
        <label
          htmlFor='instructions'
          className='flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#b9a8f7] bg-[#f1edff] px-4 py-5 text-center text-sm'
        >
          <span className='mb-2 text-xl text-main'>
            {isUploading ? (
              <ImSpinner2 className='animate-spin' />
            ) : (
              <BsUpload />
            )}
          </span>
          <b>Click to add samples or instructions</b>
          <small className='mt-0.5 text-xs text-gray-500'>
            SVG, PNG, JPG, GIF or PDF
          </small>
          <input
            onChange={handleInstructionUpload}
            id='instructions'
            type='file'
            multiple
            name='instructions'
            className='hidden disabled:cursor-not-allowed'
          />
        </label>
        {instructionSource && (
          <div className='mt-2 flex flex-wrap gap-2'>
            {(fileNames.length ? fileNames : ['Files added']).map((name) => (
              <span
                key={name}
                className='rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600'
              >
                ✓ {name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* btn proceed  */}
      <div className='mt-6 flex flex-col gap-4 border-t border-shadow pt-4 sm:flex-row sm:items-center sm:justify-between'>
        <p className='text-sm text-gray-500'>
          {!returnTime && 'Choose a turn around time to continue'}
          {returnTime > 0 && needsPaidOption && (
            <>
              This order has nothing to pay for yet. Choose a faster turn around
              time or{' '}
              <button
                type='button'
                onClick={handleAddService}
                className='font-semibold text-main underline'
              >
                add a service
              </button>
              .
            </>
          )}
        </p>
        <div className='flex shrink-0 gap-3'>
          <button onClick={() => router.back()} className={styles.btn_shadow}>
            Back
          </button>
          <button
            disabled={!returnTime || needsPaidOption}
            onClick={handleProceed}
            className='flex rounded-lg bg-main px-5 py-2 font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-gray-300'
          >
            Continue to review
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpecificationsRightSide;
