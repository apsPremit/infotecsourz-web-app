import FAQS from '@/components/dashboard/faq/FAQS/FAQS';
import React from 'react';
export const metadata = {
  title: 'FAQ | Infotecsourz',
  description: 'Photo Retouching App',
};
const page = () => {
  return (
    <div className='pb-10'>
      <FAQS />
    </div>
  );
};

export default page;
