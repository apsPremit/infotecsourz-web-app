import SuccessOrder from '@/components/dashboard/order_success/SuccessOrder/SuccessOrder';
import React from 'react';
export const metadata = {
  title: 'Order Success | Infotecsourz',
  description: 'Photo Retouching App',
};
const page = () => {
  return (
    <div className='flex min-h-screen items-center justify-center bg-dashboard_background px-4 py-10'>
      <SuccessOrder />
    </div>
  );
};

export default page;
