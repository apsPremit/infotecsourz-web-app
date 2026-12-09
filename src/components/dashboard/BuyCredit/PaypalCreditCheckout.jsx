'use client';
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js';
import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { ImSpinner2 } from 'react-icons/im';
import config from '@/config';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const PaypalCreditCheckout = ({ orderDetails, agree = true }) => {
  let validateData = null;
  const [isLoading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    setLoading(false);
  }, []);

  const paypalClientId = config.paypal_client_id;

  const initialOptions = {
    clientId: paypalClientId,
    vault: false,
    currency: 'USD',
    intent: 'capture',
  };

  const buyCredit = async (data) => {
    try {
      const response = await axios.post(
        `${config.api_base_url}/credits/buy-credit`,
        data
      );
      const result = await response.data;
      return result;
    } catch (error) {
      console.log('err', error);
    }
  };

  return (
    <div className='mx-auto max-w-lg'>
      <Link
        href='/dashboard'
        className='text-sm font-semibold text-main hover:underline'
      >
        ← Back to dashboard
      </Link>
      <div className='mt-3 rounded-xl bg-white p-6 md:p-8'>
        <p className='text-xs font-semibold uppercase tracking-wider text-main'>
          Checkout
        </p>
        <h1 className='mb-4 mt-1 text-2xl font-bold'>Pay for credits</h1>
        <dl>
          <div className='flex justify-between border-b border-gray-100 py-2.5 text-sm'>
            <dt className='text-gray-500'>Credits</dt>
            <dd className='font-semibold'>{orderDetails.credit}</dd>
          </div>
        </dl>
        <div className='my-5 flex items-center justify-between rounded-lg bg-[#f1edff] px-4 py-3'>
          <span className='text-sm font-semibold'>Total today</span>
          <span className='text-xl font-bold text-main'>
            ${Number(orderDetails.price).toFixed(2)}
          </span>
        </div>
        {isLoading ? (
          <div className='flex items-center justify-center '>
            <ImSpinner2 size={25} className='animate-spin' />
          </div>
        ) : (
          <PayPalScriptProvider options={initialOptions}>
            <PayPalButtons
              disabled={!agree}
              style={{ label: 'checkout' }}
              createOrder={async (data, actions) => {
                return actions.order.create({
                  intent: 'CAPTURE',

                  purchase_units: [
                    {
                      // description: 'purchase_credit',
                      // reference_id: orderDetails.id,
                      custom_id: orderDetails.id,
                      amount: {
                        currency_code: 'USD',
                        value: parseFloat(orderDetails?.price),
                      },
                      // items: [
                      //   {
                      //     name: 'credit_purchase',
                      //     quantity: 1,
                      //   },
                      // ],
                    },
                  ],
                });

                // await createOrder();
              }}
              onApprove={async (data, actions) => {
                const capture = await actions.order.capture();
                const order = await actions.order.get();

                if (capture.status === 'COMPLETED') {
                  const response = await buyCredit({
                    ...orderDetails,
                    capture_id: capture.id,
                    order_id: order.id,
                  });
                  if (response.success) {
                    router.replace(
                      `/credit-success?credit=${orderDetails.credit}`
                    );
                  }
                }
              }}
              onError={(error) => {
                console.log('payment error', error);
                return toast.error(error.message);
              }}
            />
          </PayPalScriptProvider>
        )}
      </div>
      <Toaster />
    </div>
  );
};

export default PaypalCreditCheckout;
