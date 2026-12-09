'use client';
import { useState } from 'react';
import { inputClass } from './styles';

// Password field with a Show / Hide toggle. Pass react-hook-form's `field`.
const PasswordInput = ({ id, ...props }) => {
  const [show, setShow] = useState(false);
  return (
    <div className='relative'>
      <input
        id={id}
        type={show ? 'text' : 'password'}
        className={`${inputClass} pr-16`}
        {...props}
      />
      <button
        type='button'
        onClick={() => setShow((s) => !s)}
        className='absolute right-1.5 top-1/2 -translate-y-1/2 px-2 py-1.5 text-[12.5px] font-medium text-main'
      >
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  );
};

export default PasswordInput;
