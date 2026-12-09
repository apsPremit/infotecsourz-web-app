'use client';
import { imageFormats } from '@/assets/images/imgTypes';
import RevisionImageShow from '@/components/ui/RevisionImageShow';
import RevisionImgUploadField from '@/components/ui/RevisionImgUploadField';
import config from '@/config';
import { useGetRevisionImgUploadUrlMutation } from '@/redux/services/revisionApi';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import React, { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import ReactImageUploading from 'react-images-uploading';

const RevisionSubmitPage = ({ order, user }) => {
  const params = useParams();
  const orderId = params.id;
  const router = useRouter();
  const [images, setImages] = useState([]);
  const [tempSource, setTempSource] = useState(null);
  const [imageSource, setImageSource] = useState(null);
  const [getUploadUrl] = useGetRevisionImgUploadUrlMutation();
  const handleRevisionSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const details = form.details.value;
    const formData = {
      order_id: order?.id,
      user_id: user?.userId,
      details,
      image_source: imageSource,
    };

    try {
      const response = await fetch(
        `${config.api_base_url}/revisions/create-revision`,
        {
          method: 'POST',
          headers: {
            'Content-type': 'application/json',
            Authorization: `Bearer ${user?.accessToken}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (result.success) {
        router.push(`/dashboard/revision/success?orderId=${order?.id}`);
      } else {
        return toast.error(result?.message || 'something went wrong');
      }
    } catch (error) {
      toast.error(error?.message);
      console.log('rev', error);
    }
  };

  const updateImgStatus = (imageName, loading = false, isUploaded = false) => {
    setImages((prevImages) =>
      prevImages.map((image) =>
        image.file.name === imageName
          ? { ...image, loading: loading, isUploaded: isUploaded }
          : image
      )
    );
  };

  const uploadFile = async (url, file) => {
    updateImgStatus(file.name, true, false);
    try {
      const response = await fetch(url, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
          'content-length': 0,
        },
      });
      if (!response.ok) {
        throw new Error(`Failed to upload file: ${response.statusText}`);
      }
      updateImgStatus(file.name, false, true);
    } catch (error) {
      updateImgStatus(file.name, false, false);
      console.error(`Error uploading ${file.name}:`, error);
    }
  };
  const uploadFiles = async (urls, files) => {
    const uploadPromises = urls.map((url, index) =>
      uploadFile(url, files[index])
    );
    // eslint-disable-next-line no-undef
    await Promise.all(uploadPromises);
  };

  const onChange = async (imageList, addUpdateIndex) => {
    // Function to handle renaming of files with duplicate names
    const renameDuplicateFiles = (fileList) => {
      const nameCount = {}; // Keeps track of file names and their counts
      return fileList.map((file) => {
        const { name } = file.file;
        // Initialize or increment count for the name
        if (!nameCount[name]) {
          nameCount[name] = 0;
        } else {
          nameCount[name]++;
        }

        // Generate a new file name with a count if it's a duplicate
        const newName =
          nameCount[name] > 0 ? `${name} (${nameCount[name]})` : name;

        return {
          ...file,
          file: new File([file.file], newName, { type: file.file.type }),
        };
      });
    };

    const updatedImageList = renameDuplicateFiles(
      imageList.map((img) => ({
        ...img,
        loading: false,
        isUploaded: false,
      }))
    );

    // Filter out files that are already in the images state
    const filteredImageList = updatedImageList.filter((newImage) => {
      return !images.some(
        (existingImage) =>
          existingImage.file.name === newImage.file.name &&
          existingImage.file.size === newImage.file.size
      );
    });

    // Merge the filtered new images with the existing ones
    const mergedImages = [...images, ...filteredImageList];
    setImages(mergedImages);

    // Filter images that need to be uploaded
    const imagesToUpload = mergedImages.filter((image) => !image.isUploaded);

    if (imagesToUpload.length === 0) {
      // If all images are already uploaded, proceed with the next step
      return;
    }

    // Upload image
    const files = imagesToUpload.map((image) => image.file);
    const filePayloads = imagesToUpload.map((image) => ({
      contentType: image.file.type,
      fileName: image.file.name,
    }));

    try {
      const response = await getUploadUrl({
        orderId,
        data: {
          filePayloads,
          userId: user?.userId,
          imageSource: tempSource || imageSource,
        },
      }).unwrap();

      const urls = response?.data?.urls;
      setTempSource(response?.data?.image_source);
      await uploadFiles(urls, files);
      setImageSource(response?.data?.image_source);
      toast.success('images uploaded successfully');
    } catch (error) {
      console.log(error);
      return toast.error(error?.data?.message || 'Something went wrong!');
    }
  };

  const allUploaded = images.every((image) => image.isUploaded);
  const isUploading = images.some((image) => image.loading);

  return (
    <div className='mx-auto max-w-4xl'>
      <Link
        href={`/dashboard/order/${orderId}`}
        className='text-sm font-semibold text-main hover:underline'
      >
        ← Back to order
      </Link>
      <div className='mt-3 rounded-xl bg-white p-6 md:p-8'>
        <p className='text-xs font-semibold uppercase tracking-wider text-main'>
          Revision
        </p>
        <h1 className='mt-1 text-2xl font-bold'>Request a revision</h1>
        <p className='mb-5 mt-1 text-sm text-gray-500'>
          Tell our editors what to change. Add example photos if they help.
        </p>

        <div className='mb-6 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#f1edff] px-4 py-3 text-sm'>
          <span>
            <b>{order?.order_name || 'Your order'}</b>
            <span className='text-gray-500'> · #{order?.id || orderId}</span>
          </span>
          <span className='text-gray-500'>
            {order?.photo_quantity} photo
            {Number(order?.photo_quantity) === 1 ? '' : 's'}
          </span>
        </div>

        <ReactImageUploading
          allowNonImageType
          onError={(error) => console.log('upload error', error)}
          multiple
          value={images}
          onChange={onChange}
          maxNumber={100000}
          dataURLKey='data_url'
          acceptType={imageFormats}
        >
          {({ onImageUpload, isDragging, dragProps }) => (
            <form onSubmit={handleRevisionSubmit}>
              <label
                htmlFor='details'
                className='mb-1.5 block text-sm font-semibold'
              >
                What should we change? <span className='text-red-500'>*</span>
              </label>
              <textarea
                id='details'
                name='details'
                rows={6}
                required
                className='block w-full rounded-lg border border-shadow p-3 text-sm outline-0 focus:border-main'
                placeholder='For example: the shadow on photo 3 is too dark, and please keep the original background colour.'
              />

              <p className='mb-1.5 mt-6 text-sm font-semibold'>
                Example photos{' '}
                <span className='font-normal text-gray-500'>(optional)</span>
              </p>
              <RevisionImgUploadField
                uploadEvent={onImageUpload}
                isDragging={isDragging}
                dragProps={{ ...dragProps }}
              />

              {images.length > 0 && (
                <div className='mt-6'>
                  <RevisionImageShow
                    images={images}
                    imageSource={imageSource}
                    setImages={setImages}
                  />
                </div>
              )}

              <div className='mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5'>
                <p className='text-sm text-gray-500'>
                  {isUploading
                    ? 'Uploading your photos...'
                    : 'Our team will email you when the revision is done.'}
                </p>
                <button
                  type='submit'
                  disabled={isUploading || !allUploaded}
                  className='rounded-lg bg-main px-6 py-2.5 text-sm font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-gray-300'
                >
                  Send revision request
                </button>
              </div>
            </form>
          )}
        </ReactImageUploading>
      </div>
      <Toaster />
    </div>
  );
};

export default RevisionSubmitPage;
