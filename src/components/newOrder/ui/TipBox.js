import React from 'react';
import { BsLightbulb } from 'react-icons/bs';

const TipBox = ({ children }) => (
  <div className='mt-5 flex gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-3 text-sm leading-6'>
    <BsLightbulb className='mt-1 shrink-0' size={16} />
    <div>{children}</div>
  </div>
);

export default TipBox;
