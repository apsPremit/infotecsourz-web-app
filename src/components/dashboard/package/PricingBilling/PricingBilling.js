'use client';
import React, { useContext, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Link from 'next/link';
import Image from 'next/image';
import paymentMethods from '../../../../../public/images/others/payment_methods.png';
import Swal from 'sweetalert2';
import { StateContext } from '@/context/StateProvider';
import PaypalSubscriptionButtons from './PaypalSubscription.buttons';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
const PricingBilling = ({ plan }) => {
  const router = useRouter();
  const { taxRate, isTermsAgreed, setIsTermsAgreed } = useContext(StateContext);
  const [showDetails, setShowDetails] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [agree, setAgree] = useState(false);
  const { data: session, update } = useSession();
  const user = session?.user;

  const { plan_name, price, credit, facilities, validity, plan_id } =
    plan || {};

  let subTotal = price;
  let taxTotal = (price / 100) * taxRate;
  let grandTotal = subTotal + taxTotal;

  let billProperties = [
    { title: 'Plan', value: plan_name },
    { title: 'Credits', value: credit },
    { title: 'Photos', value: credit },
    { title: 'Plan price', value: '$' + price },
    { title: 'Subtotal', value: '$' + Number(subTotal).toFixed(2) },
    { title: 'Total', value: '$' + Number(grandTotal).toFixed(2) },
  ];
  const createOrderId = () => {
    const randomNum = Math.floor(Math.random() * 100000000);
    const randomString = String(randomNum).padStart(8, '0');
    return randomString;
  };
  const orderDetails = {
    orderId: createOrderId(),
    orderName: `subscription for ${plan_name} package`,
    name: user?.name,
    email: user?.email,
    package: plan_name,
    validity,
    subTotal,
    taxRate,
    taxTotal,
    grandTotal,
    credit: credit,
    country: user?.country || '',
    paymentMethod,
    paymentStatus: 'unpaid',
  };

  const updateSession = async (newSubscription) => {
    await update({
      ...session,
      user: {
        ...session.user,
        subscription: newSubscription,
      },
    });
  };

  return (
    <div className='mx-auto max-w-4xl'>
      <Link
        href='/dashboard/pricing'
        className='text-sm font-semibold text-main hover:underline'
      >
        ← Back to plans
      </Link>
      <div className='mt-3 grid grid-cols-1 items-start gap-5 md:grid-cols-2'>
        <div className='rounded-xl bg-white p-6'>
          <p className='text-xs font-semibold uppercase tracking-wider text-main'>
            Checkout
          </p>
          <h3 className='mb-3 mt-1 text-xl font-bold'>Subscription summary</h3>
          <dl>
            {billProperties.map((property) => (
              <div
                key={property.title}
                className='flex justify-between border-b border-gray-100 py-2.5 text-sm last:border-0'
              >
                <dt className='text-gray-500'>{property.title}</dt>
                <dd className='font-semibold capitalize'>{property.value}</dd>
              </div>
            ))}
          </dl>

          {facilities?.length > 0 && (
            <div className='mt-3'>
              <button
                onClick={() => setShowDetails(!showDetails)}
                className='text-sm font-semibold text-main'
              >
                {showDetails ? 'Fewer details' : 'More details'}
              </button>
              <ul
                className={`mt-2 list-inside list-disc text-sm ${
                  showDetails ? '' : 'hidden'
                }`}
              >
                {facilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className='mt-5 flex items-center justify-between rounded-lg bg-[#f1edff] px-4 py-3'>
            <span className='text-sm font-semibold'>Total today</span>
            <span className='text-xl font-bold text-main'>
              ${Number(subTotal).toFixed(2)}
            </span>
          </div>
        </div>

        <div className='rounded-xl bg-white p-6'>
          <h3 className='text-xl font-bold'>Payment</h3>
          <p className='mb-2 mt-4 text-sm font-semibold'>Payment method</p>
          <label
            htmlFor='paypal_credit'
            className='mb-4 grid cursor-pointer grid-cols-2 items-center rounded-lg border border-shadow px-3 py-2'
          >
            <div className='flex items-center gap-2 font-semibold'>
              <input
                onClick={(e) => {
                  setPaymentMethod(
                    paymentMethod === e.target.value ? null : e.target.value
                  );
                  setAgree(!agree);
                }}
                value='paypal / credit card'
                id='paypal_credit'
                type='radio'
                className='h-4 w-4 accent-main'
                checked={paymentMethod === 'paypal / credit card'}
                readOnly
              />
              <p className='whitespace-nowrap text-sm'>PayPal / Card</p>
            </div>
            <Image alt='payment methods' src={paymentMethods} width={200} />
          </label>

          <label
            htmlFor='agree_terms'
            className='flex cursor-pointer items-start gap-x-3'
          >
            <input
              readOnly
              id='agree_terms'
              checked={agree}
              type='checkbox'
              className='mt-1 h-4 w-4 accent-main'
            />
            <p className='text-sm'>
              I accept{' '}
              <Link
                target='_blank'
                href='https://www.infotecsourz.com/terms-and-conditions/'
                className='text-main hover:underline'
              >
                Terms
              </Link>
              <span className='px-2'>&</span>
              <Link
                target='_blank'
                href='https://www.infotecsourz.com/privacy-policy/'
                className='text-main hover:underline'
              >
                Privacy policy
              </Link>
            </p>
          </label>

          <div className='mt-6'>
            <PaypalSubscriptionButtons
              plan_id={plan_id}
              user={user}
              agree={agree}
            />
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
};

export default PricingBilling;
