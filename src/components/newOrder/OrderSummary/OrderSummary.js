'use client';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentSlide } from '@/redux/features/orderSlice';
import {
  selectCostLines,
  selectOrder,
  selectPhotoRequirements,
  selectPhotoTotalCost,
  selectRoomService,
  selectSelectedServices,
  selectStagingCost,
} from '@/redux/orderSelectors';
import { useAuth } from '@/context/AuthProvider';

import {
  BACKGROUND_LABELS,
  PLATFORM_LABELS,
} from '@/utils/functions/orderLabels';
import { photoTypeLabel } from '@/utils/functions/photoTypeLabel';
import { getOrderSteps } from '../stepConfig';

const trueKeys = (obj) => Object.keys(obj).filter((key) => obj[key]);

// Live "Your order" panel: fills in as the customer chooses.
// Shown only when NEXT_PUBLIC_SHOW_ORDER_PREVIEW is not "false".
const OrderSummary = () => {
  const dispatch = useDispatch();
  const {
    currentSlide,
    photoType,
    orderName,
    backgroundColor,
    customBackground,
    alignments,
    openOptions,
    stagingRooms,
  } = useSelector(selectOrder);
  const photoRequirements = useSelector(selectPhotoRequirements);
  const selectedServices = useSelector(selectSelectedServices);
  const costLines = useSelector(selectCostLines);
  const photoTotalCost = useSelector(selectPhotoTotalCost);
  const roomService = useSelector(selectRoomService);
  const stagingCost = useSelector(selectStagingCost);
  const { userData } = useAuth();
  const subscription = userData?.subscription;
  const isPayAsGo = subscription?.plan_type === 'pay-as-go';

  const finalCount = trueKeys(selectedServices).length;
  const margin = openOptions.isOpenCustomMargin
    ? 'custom margins'
    : alignments.marginOverall
      ? `${alignments.marginOverall}% margin`
      : '';
  const crop = openOptions.isOriginalAspect
    ? 'Original'
    : [alignments.ratio && alignments.ratio.replace('/', ':'), margin]
        .filter(Boolean)
        .join(' · ');

  const visibleSteps = getOrderSteps(photoType).map(({ id }) => id);
  const rows = [
    {
      step: 1,
      label: 'Photo type',
      value: photoTypeLabel(photoType),
    },
    { step: 2, label: 'Name', value: orderName?.trim() || '' },
    {
      step: 3,
      label: 'Format',
      value: photoRequirements.formats
        .map((key) => key.toUpperCase())
        .join(', '),
    },
    {
      step: 4,
      label: 'Background',
      value: backgroundColor
        ? backgroundColor === 'custom' && customBackground
          ? `Custom ${customBackground}`
          : BACKGROUND_LABELS[backgroundColor]
        : '',
    },
    {
      step: 5,
      label: 'Sells on',
      value: photoRequirements.platforms
        .map((key) => PLATFORM_LABELS[key] || key)
        .join(', '),
    },
    { step: 6, label: 'Crop', value: crop },
    {
      step: 7,
      label: 'Final touch',
      value: finalCount
        ? `${finalCount} service${finalCount > 1 ? 's' : ''}`
        : '',
    },
  ].filter((row) => visibleSteps.includes(row.step));

  return (
    <aside className='h-fit rounded-xl border-2 border-shadow p-5 lg:sticky lg:top-4'>
      <h2 className='text-base font-bold'>Your order</h2>
      <p className='mb-3 text-xs text-gray-500'>Updates as you choose.</p>

      <ul>
        {rows.map((row) => (
          <li
            key={row.step}
            className={`flex items-start justify-between gap-3 border-b border-dashed border-shadow py-2 text-sm ${
              row.step === currentSlide ? 'font-semibold' : ''
            }`}
          >
            <span className='shrink-0 text-gray-500'>{row.label}</span>
            <span className='text-right'>
              {row.value ? (
                <>
                  <span className='font-semibold'>{row.value}</span>
                  {row.step < currentSlide && (
                    <button
                      type='button'
                      onClick={() => dispatch(setCurrentSlide(row.step))}
                      className='ml-2 text-xs font-semibold text-main hover:underline'
                    >
                      Edit
                    </button>
                  )}
                </>
              ) : (
                <span className='font-normal text-gray-400'>
                  {row.step === currentSlide ? 'Choosing…' : '—'}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>

      {isPayAsGo && photoType && costLines.length > 0 && (
        <ul className='mt-3 text-xs'>
          {costLines.map((line) => (
            <li key={line.key} className='flex justify-between py-0.5'>
              <span>{line.label}</span>
              <span>+${line.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}

      {isPayAsGo && photoType && (
        <div className='mt-3 rounded-xl bg-main/10 p-3.5'>
          <p className='text-xs text-gray-500'>Estimated price per photo</p>
          <p className='text-2xl font-bold text-main'>
            ${photoTotalCost}
            <span className='ml-1 text-xs font-normal text-gray-500'>
              / photo
            </span>
          </p>
          {roomService && (
            <p className='mt-1 text-sm font-semibold text-main'>
              + ${stagingCost.toFixed(2)} {roomService.title.toLowerCase()}
              <span className='ml-1 text-xs font-normal text-gray-500'>
                / {Number(stagingRooms)}{' '}
                {Number(stagingRooms) === 1 ? 'room' : 'rooms'}
              </span>
            </p>
          )}
          <p className='mt-1 text-[11px] leading-4 text-gray-500'>
            You&apos;ll review the final total after uploading your photos.
          </p>
        </div>
      )}

      {subscription && !isPayAsGo && (
        <div className='mt-3 rounded-xl bg-main/10 p-3.5'>
          <p className='text-xs text-gray-500'>
            Your {subscription.plan_name} plan
          </p>
          <p className='text-sm font-semibold'>Each photo uses 1 credit</p>
          <p className='mt-1 text-xs text-gray-500'>
            {subscription.remaining_credit} credits left
          </p>
        </div>
      )}
    </aside>
  );
};

export default OrderSummary;
