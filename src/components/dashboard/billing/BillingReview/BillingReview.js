'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentSlide } from '@/redux/features/orderSlice';
import {
  selectOrder,
  selectPhotoRequirements,
  selectUpload,
} from '@/redux/orderSelectors';
import {
  BACKGROUND_LABELS,
  PLATFORM_LABELS,
} from '@/utils/functions/orderLabels';
import { photoTypeLabel } from '@/utils/functions/photoTypeLabel';
import {
  BACKGROUND_STEP,
  CROP_STEP,
  PLATFORM_STEP,
  isStepHidden,
} from '@/components/newOrder/stepConfig';
import { serviceLabel } from '@/utils/functions/serviceLabels';

const asList = (value) =>
  Array.isArray(value)
    ? value
    : Object.keys(value || {}).filter((key) => value[key]);

const Row = ({ label, value }) => (
  <div className='flex items-start justify-between gap-4 border-t border-gray-100 px-4 py-2.5 text-sm first:border-0'>
    <dt className='shrink-0 text-gray-500'>{label}</dt>
    <dd className='text-right font-semibold'>{value || '-'}</dd>
  </div>
);

// Everything the customer chose, grouped. Edit takes them back to that step.
const BillingReview = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const {
    photoType,
    orderName,
    openOptions,
    returnTime,
    productDetailsDescription,
  } = useSelector(selectOrder);
  const photoRequirements = useSelector(selectPhotoRequirements);
  const {
    uploadedImageCount,
    imageQuantityFromUrl,
    images,
    instructionSource,
  } = useSelector(selectUpload);

  const {
    formats,
    platforms,
    background_color,
    alignments,
    additional,
    staging_rooms,
  } = photoRequirements || {};
  const totalPhotos =
    uploadedImageCount < 1 ? imageQuantityFromUrl : images?.length;

  const margin = openOptions?.isOpenCustomMargin
    ? 'custom margins'
    : alignments?.marginOverall
      ? `${alignments.marginOverall}% margin`
      : '';
  const crop = openOptions?.isOriginalAspect
    ? 'Original'
    : [alignments?.ratio && alignments.ratio.replace('/', ':'), margin]
        .filter(Boolean)
        .join(' · ');

  const goToStep = (step) => {
    dispatch(setCurrentSlide(step));
    router.push('/dashboard/new_order');
  };

  const groups = [
    {
      title: 'Order',
      step: 1,
      rows: [
        ['Name', orderName],
        ['Photo type', photoTypeLabel(photoType)],
        ['Photos', totalPhotos],
      ],
    },
    {
      title: 'Output',
      step: 3,
      rows: [
        [
          'Format',
          asList(formats)
            .map((key) => key.toUpperCase())
            .join(', '),
        ],
        !isStepHidden(photoType, BACKGROUND_STEP) && [
          'Background',
          BACKGROUND_LABELS[background_color] || background_color,
        ],
        !isStepHidden(photoType, PLATFORM_STEP) && [
          'Sells on',
          asList(platforms)
            .map((key) => PLATFORM_LABELS[key] || key)
            .join(', '),
        ],
        !isStepHidden(photoType, CROP_STEP) && ['Crop', crop],
      ].filter(Boolean),
    },
    {
      title: 'Services',
      step: 7,
      rows: [
        [
          'Final touch',
          asList(additional).length
            ? asList(additional)
                .map((key) => serviceLabel(key, photoType))
                .join(', ')
            : 'None selected',
        ],
        staging_rooms && ['Rooms to stage', staging_rooms],
      ].filter(Boolean),
    },
  ];

  return (
    <div className='rounded-xl bg-white p-6'>
      <p className='text-xs font-semibold uppercase tracking-wider text-main'>
        Last check
      </p>
      <h3 className='mb-1 mt-1 text-2xl font-bold'>Review your order</h3>
      <p className='text-sm text-gray-500'>
        Check everything below. Use Edit to change a choice.
      </p>

      {groups.map((group) => (
        <div
          key={group.title}
          className='mt-4 overflow-hidden rounded-xl border border-shadow'
        >
          <div className='flex items-center justify-between bg-gray-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500'>
            {group.title}
            <button
              type='button'
              onClick={() => goToStep(group.step)}
              className='text-sm font-semibold normal-case tracking-normal text-main'
            >
              Edit
            </button>
          </div>
          <dl>
            {group.rows.map(([label, value]) => (
              <Row key={label} label={label} value={value} />
            ))}
          </dl>
        </div>
      ))}

      <div className='mt-4 overflow-hidden rounded-xl border border-shadow'>
        <div className='flex items-center justify-between bg-gray-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500'>
          Delivery & notes
          <button
            type='button'
            onClick={() => router.push('/dashboard/specifications')}
            className='text-sm font-semibold normal-case tracking-normal text-main'
          >
            Edit
          </button>
        </div>
        <dl>
          <Row
            label='Turn around'
            value={returnTime ? `${returnTime} hours` : ''}
          />
          <Row
            label='Instructions'
            value={
              productDetailsDescription || instructionSource
                ? `Added${instructionSource ? ' · files attached' : ''}`
                : 'None'
            }
          />
        </dl>
      </div>
    </div>
  );
};

export default BillingReview;
