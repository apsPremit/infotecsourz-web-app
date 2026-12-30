'use client';
import { useSelector } from 'react-redux';
import { selectUpload } from '@/redux/orderSelectors';
import { BsUpload } from 'react-icons/bs';

const UploadField = ({ uploadEvent, isDragging, dragProps }) => {
  const { imageQuantityFromUrl } = useSelector(selectUpload);
  // A link and file uploads cannot be mixed in one order.
  const usingLink = Boolean(imageQuantityFromUrl);

  return (
    <div {...dragProps} className={usingLink ? 'pointer-events-none' : ''}>
      <div
        className={`flex min-h-[220px] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-8 text-center transition ${
          usingLink
            ? 'border-shadow bg-gray-50 opacity-50'
            : isDragging
              ? 'border-main bg-[#e6deff]'
              : 'border-[#b9a8f7] bg-[#f1edff]'
        }`}
      >
        <span className='flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-main'>
          <BsUpload />
        </span>
        {isDragging ? (
          <p className='font-semibold text-main'>Drop your photos here</p>
        ) : (
          <>
            <h3 className='text-base font-semibold'>
              Drag and drop your photos here
            </h3>
            <button
              type='button'
              onClick={uploadEvent}
              className='rounded-lg bg-main px-5 py-2.5 text-sm font-semibold text-white hover:bg-mainHover'
            >
              Choose photos
            </button>
            <p className='text-xs text-gray-500'>
              {usingLink
                ? 'You added a link. Remove it to upload files instead.'
                : 'JPG, PNG, TIFF, PSD, RAW and more'}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default UploadField;
