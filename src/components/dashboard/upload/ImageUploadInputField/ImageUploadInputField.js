import { useAuth } from '@/context/AuthProvider';
import { useDispatch, useSelector } from 'react-redux';
import { setPhotoLink } from '@/redux/features/uploadSlice';
import { selectUpload } from '@/redux/orderSelectors';
import randomGenerator from '@/utils/functions/randomGenerator';
import React from 'react';
import toast, { Toaster } from 'react-hot-toast';

const ImageUploadInputField = ({ isUploading, images }) => {
  const { userData } = useAuth();

  const dispatch = useDispatch();
  const { uploadedImageCount, imageQuantityFromUrl, fileUrl } =
    useSelector(selectUpload);
  const isDisabled = uploadedImageCount > 0 || images?.length > 0;

  const handleFileUrl = (e) => {
    const generateId = randomGenerator();
    e.preventDefault();

    // generate order id

    const url = e.target.fileURL.value;
    const imageQuantity = e.target.imageQuantity.value;
    if (
      userData?.subscription === null ||
      (userData?.subscription?.plan_type === 'paid' &&
        userData?.subscription?.remaining_credit < imageQuantity)
    ) {
      return toast.error('you have not require credit please update your plan');
    }
    dispatch(
      setPhotoLink({
        orderId: generateId,
        fileUrl: url,
        imageQuantityFromUrl: imageQuantity,
      })
    );
    toast.success('image source link added');
  };

  return (
    <div>
      <form
        onSubmit={handleFileUrl}
        className='grid items-start gap-3 md:grid-cols-[1fr_180px_auto]'
      >
        <div>
          <label
            className='mb-1.5 block text-xs font-semibold text-gray-700'
            htmlFor='fileURL'
          >
            File link
          </label>
          <input
            id='fileURL'
            defaultValue={fileUrl}
            required
            type='url'
            disabled={isDisabled}
            name='fileURL'
            placeholder='https://drive.google.com/...'
            className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-0 focus:border-main focus:ring-2 focus:ring-[#f1edff] disabled:bg-gray-50'
          />
        </div>
        <div>
          <label
            className='mb-1.5 block text-xs font-semibold text-gray-700'
            htmlFor='imageQuantity'
          >
            Number of photos
          </label>
          <input
            id='imageQuantity'
            defaultValue={imageQuantityFromUrl == 0 ? '' : imageQuantityFromUrl}
            required
            disabled={isDisabled}
            type='text'
            name='imageQuantity'
            placeholder='e.g. 25'
            className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-0 focus:border-main focus:ring-2 focus:ring-[#f1edff] disabled:bg-gray-50'
          />
        </div>
        <button
          disabled={isDisabled || isUploading}
          className='whitespace-nowrap rounded-lg bg-main px-4 py-2.5 text-sm font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-gray-300 md:mt-[26px]'
        >
          Add link
        </button>
        <p className='text-xs text-gray-500 md:col-span-3'>
          Make sure anyone with the link can view it. We use the number of
          photos to count credits. Adding a link replaces file upload for this
          order.
        </p>
      </form>
      <Toaster />
    </div>
  );
};

export default ImageUploadInputField;
