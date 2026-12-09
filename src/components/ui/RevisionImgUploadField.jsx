'use client';

import { BsUpload } from 'react-icons/bs';

const RevisionImgUploadField = ({ uploadEvent, isDragging, dragProps }) => {
  return (
    <div
      {...dragProps}
      className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 text-center ${
        isDragging
          ? 'border-main bg-[#e6e0ff]'
          : 'border-[#b9a8ff] bg-[#f1edff]'
      }`}
    >
      {isDragging ? (
        <p className='font-semibold text-main'>Drop your photos here</p>
      ) : (
        <>
          <span className='mb-2 text-2xl text-main'>
            <BsUpload />
          </span>
          <p className='text-sm font-semibold'>Drag and drop photos here</p>
          <button
            type='button'
            onClick={uploadEvent}
            className='mt-3 rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover'
          >
            Choose photos
          </button>
        </>
      )}
    </div>
  );
};

export default RevisionImgUploadField;
