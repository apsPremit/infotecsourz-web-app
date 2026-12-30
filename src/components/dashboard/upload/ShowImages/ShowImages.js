import React from 'react';
import Image from 'next/image';
import { ImSpinner10 } from 'react-icons/im';
import { FaRegEdit, FaRegTrashAlt } from 'react-icons/fa';
import { FaCheck } from 'react-icons/fa6';
import { useDispatch, useSelector } from 'react-redux';
import { ifSameVisit, setImages } from '@/redux/features/uploadSlice';
import { selectUpload } from '@/redux/orderSelectors';
import { useDeleteSingleImageMutation } from '@/redux/services/imageApi';

const ShowImages = ({ onRetry }) => {
  const [deleteImage] = useDeleteSingleImageMutation();
  const dispatch = useDispatch();
  const { uploadedImageCount, images, imageSource, visit } =
    useSelector(selectUpload);
  const isUploaded = uploadedImageCount > 0;
  const allUploaded = images.every((img) => img.isUploaded === true);
  // a photo that failed to upload is not in the bucket, so just drop it here
  const handleRemoveFailed = (index) => {
    dispatch(setImages(images.filter((_, i) => i !== index)));
  };

  const handleDeleteImage = async (index) => {
    const removedImage = images[index];

    // Check if all images have isUploaded set to true
    const allUploaded = images.every((img) => img.isUploaded === true);

    if (!allUploaded) {
      console.log('Not all images are uploaded yet.');
      return;
    }

    const key = `${imageSource}/${removedImage?.file?.name}`;

    try {
      const response = await deleteImage(key).unwrap();
      const deleteResponse = response?.data?.status === 204;

      if (deleteResponse) {
        // Remove the image from the state if deletion is successful
        const updatedImages = images.filter((_, i) => i !== index);
        dispatch(ifSameVisit(visit, setImages(updatedImages)));
      } else {
        console.log('Failed to delete the image.');
        return;
      }
    } catch (error) {
      console.log('error', error);
    }
  };

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h3 className='font-semibold'>Added photos</h3>
        <p className='text-sm text-gray-500'>
          {images.length} {images.length === 1 ? 'photo' : 'photos'}
        </p>
      </div>
      <hr className='my-3 border-shadow' />
      {images.length === 0 && (
        <p className='py-6 text-center text-sm text-gray-500'>
          No photos yet. They will appear here.
        </p>
      )}
      <div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4'>
        {images.length > 0 &&
          images.map((image, index) => (
            <div
              className='relative overflow-hidden rounded-xl border border-shadow'
              key={index}
            >
              <Image
                src={image['data_url']}
                width={300}
                height={180}
                alt={`uploaded image ${index}`}
                className='max-h-44 w-full '
                style={{ objectFit: 'fill', height: '100%' }}
              />

              {image?.loading && (
                <div className='absolute bg-black w-full h-full bg-opacity-90 top-0 left-0 flex justify-center items-center'>
                  <span className='flex justify-center items-center'>
                    <ImSpinner10
                      size={30}
                      className='animate-spin text-shadow'
                    />
                  </span>
                </div>
              )}
              {image?.failed && (
                <div
                  role='alert'
                  className='absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-red-900/85 p-2 text-center text-white'
                >
                  <p className='text-xs font-semibold'>Upload failed</p>
                  <p className='text-[11px] leading-4'>{image.errorMessage}</p>
                  <div className='flex gap-2'>
                    <button
                      type='button'
                      onClick={() => onRetry && onRetry(image)}
                      className='rounded bg-white px-2 py-1 text-xs font-semibold text-red-700'
                    >
                      Retry
                    </button>
                    <button
                      type='button'
                      onClick={() => handleRemoveFailed(index)}
                      className='rounded border border-white px-2 py-1 text-xs'
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
              <p className='absolute top-1 left-2 text-xs text-ellipsis bg-white px-1.5 rounded bg-opacity-25'>
                {image.file.name.length > 25
                  ? image.file.name.substring(0, 25) + '...'
                  : image.file.name}
              </p>
              <p className='absolute bottom-1 left-2 text-xs bg-white px-1.5 rounded bg-opacity-25'>
                {(image.file.size / (1024 * 1024)).toFixed(3)} mb
              </p>
              {image?.isUploaded && (
                <div className='absolute bottom-1  font-bold flex gap-5 right-2 '>
                  <span className=' text-white p-1.5 bg-green-500 rounded-full text-sm'>
                    <FaCheck />
                  </span>
                  {allUploaded && (
                    <button
                      title='remove image'
                      // onClick={() => onImageRemove(index)}
                      onClick={() => handleDeleteImage(index)}
                      className=' text-md text-red-500 p-1.5 rounded bg-white'
                    >
                      <FaRegTrashAlt />
                    </button>
                  )}
                </div>
              )}
              {(image.isUploaded === false || image.loading) && (
                <div className={`absolute bottom-1 right-4 space-x-2`}>
                  {/* <button
                    title='remove image'
                    onClick={() => onImageRemove(index)}
                    className=' text-md text-red-500 p-1.5 rounded bg-white'
                  >
                    <FaRegTrashAlt />
                  </button>
                  <button
                    title='Update image'
                    onClick={() => onImageUpdate(index)}
                    className=' text-md text-green-500 p-1.5 rounded bg-white'
                  >
                    <FaRegEdit />
                  </button> */}
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default ShowImages;
