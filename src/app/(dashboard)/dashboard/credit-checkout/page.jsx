import PaypalCreditCheckout from '@/components/dashboard/BuyCredit/PaypalCreditCheckout';
import React from 'react';

export const metadata = {
  title: 'Credit Checkout | Infotecsourz',
  description: 'Photo Retouching App',
};

const page = ({ searchParams }) => {
  const price = parseFloat(searchParams.price);
  const credit = parseInt(searchParams.credit);
  const sub = searchParams.sub;
  const details = { price, credit, subscription_id: sub };
  return (
    <div className='py-6'>
      <PaypalCreditCheckout orderDetails={details} />
    </div>
  );
};

export default page;
