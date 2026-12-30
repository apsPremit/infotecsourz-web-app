'use client';
import BillingReview from '../BillingReview/BillingReview';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import config from '@/config';
import { useOrderPricing } from '@/components/newOrder/useOrderPricing';
import {
  selectOrder,
  selectPhotoRequirements,
  selectRoomService,
  selectStagingCost,
  selectUpload,
} from '@/redux/orderSelectors';
import PaypalCheckoutButtons from '../PaypalCheckoutButtons/PaypalCheckoutButtons';
import OrderConfirmButton from '../OrderConfirmButton/OrderConfirmButton';
import Link from 'next/link';
import Image from 'next/image';
import paymentMethods from '../../../../../public/images/others/payment_methods.png';
import { useAuth } from '@/context/AuthProvider';
import { useSession } from 'next-auth/react';
import { useApplyCouponMutation } from '@/redux/services/couponApi';
import toast, { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const BillingPage = () => {
  const router = useRouter();
  const {
    photoType,
    orderName,
    stagingRooms,
    returnTime,
    productDetailsDescription,
  } = useSelector(selectOrder);
  const photoRequirements = useSelector(selectPhotoRequirements);
  const roomService = useSelector(selectRoomService);
  const stagingCost = useSelector(selectStagingCost);
  const { isPayAsGo, perPhotoCost, needsPaidOption } = useOrderPricing();
  const {
    uploadedImageCount,
    imageQuantityFromUrl,
    fileUrl,
    imageSource,
    instructionSource,
    orderId,
    images,
  } = useSelector(selectUpload);
  const [coupon, setCoupon] = useState(null);
  const [isAppliedCoupon, setAppliedCoupon] = useState(false);
  const [applyCoupon] = useApplyCouponMutation();
  const [discountRate, setDiscountRate] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState(null);

  const { userData } = useAuth();
  const session = useSession();
  const user = session?.data?.user;
  const [agree, setAgree] = useState(false);

  const { plan_name, remaining_credit, price, photos, facilities } =
    userData?.subscription || {};

  const taxRate = config.tax_rate;
  let totalPhotos =
    uploadedImageCount < 1 ? imageQuantityFromUrl : images?.length;
  // Virtual staging is charged per room, on top of the per-photo price.
  const roomsTotal = isPayAsGo ? stagingCost : 0;
  let subTotal = totalPhotos * perPhotoCost + roomsTotal;
  let taxTotal = (taxRate / 100) * subTotal;
  let grandTotal = subTotal + taxTotal - discountAmount;

  const remainingCredit =
    userData?.subscription?.remaining_credit - totalPhotos;

  const orderDetails = {
    id: orderId,
    order_name: orderName,
    user_id: user?.userId,
    photo_type: photoType,
    plan: userData?.subscription?.plan_name,
    photo_quantity: parseInt(totalPhotos),
    per_photo_cost: perPhotoCost,
    subtotal: subTotal,
    tax_rate: taxRate,
    tax_total: taxTotal,
    grand_total: grandTotal,
    details: productDetailsDescription,
    image_url: fileUrl,
    image_source: imageSource,
    requirements: photoRequirements,
    turn_around_time: returnTime,
    instruction_source: instructionSource,
    source: 'web',
    discount_rate: discountRate,
  };

  const handleApplyCoupon = async () => {
    try {
      const response = await applyCoupon({ code: coupon, grandTotal }).unwrap();
      setDiscountAmount(response?.data?.discountAmount || 0);
      setDiscountRate(response?.data?.discountRate || 0);
      setAppliedCoupon(true);
      setPaymentMethod(null);

      toast.success('coupon applied successfully');
    } catch (error) {
      console.log('error', error);
      toast.error(error?.data?.message || 'something went wrong!');
    }
  };

  const Row = ({ label, value }) => (
    <div className='flex justify-between py-2 text-sm'>
      <dt className='text-gray-500'>{label}</dt>
      <dd className='font-semibold'>{value}</dd>
    </div>
  );

  return (
    <div className='mx-auto grid max-w-5xl grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]'>
      <BillingReview />

      <div className='rounded-xl bg-white p-6 lg:sticky lg:top-4'>
        <h3 className='mb-2 text-lg font-bold'>Order total</h3>
        <dl>
          <Row label='Photos' value={totalPhotos} />
          {isPayAsGo && (
            <>
              <Row
                label='Price per photo'
                value={'$' + parseFloat(perPhotoCost).toFixed(2)}
              />
              {roomService && (
                <Row
                  label={`${roomService.title} (${Number(stagingRooms)} ${
                    Number(stagingRooms) === 1 ? 'room' : 'rooms'
                  })`}
                  value={'$' + roomsTotal.toFixed(2)}
                />
              )}
              <Row label='Subtotal' value={'$' + subTotal.toFixed(2)} />
              <Row label='Tax' value={'$' + taxTotal.toFixed(2)} />
              {discountRate > 0 && (
                <Row label='Discount' value={discountRate + '%'} />
              )}
            </>
          )}
          <div className='mt-2 flex justify-between border-t border-shadow pt-3 text-base font-bold'>
            <dt>Total</dt>
            <dd className='text-lg text-main'>
              {isPayAsGo
                ? '$' + orderDetails.grand_total.toFixed(2)
                : totalPhotos + (totalPhotos == 1 ? ' credit' : ' credits')}
            </dd>
          </div>
        </dl>

        {!isPayAsGo && (
          <>
            <div className='my-4 rounded-lg bg-[#f1edff] p-3 text-xs text-gray-600'>
              <span className='capitalize'>{plan_name}</span> plan
              {!Number.isNaN(remainingCredit) && (
                <b className='block text-sm text-black'>
                  {remainingCredit} credits left after this order
                </b>
              )}
            </div>
            <OrderConfirmButton
              agree={agree}
              setAgree={setAgree}
              orderDetails={orderDetails}
            />
          </>
        )}

        {needsPaidOption && (
          <p className='mt-4 rounded-lg bg-[#f1edff] p-3 text-sm text-gray-600'>
            This order has nothing to pay for yet. Use Edit to add a service or
            choose a faster turn around time.
          </p>
        )}

        {isPayAsGo && !needsPaidOption && (
          <div className='mt-5'>
            <label htmlFor='coupon' className='text-sm font-semibold'>
              Coupon
            </label>
            <div className='mt-1.5 flex items-center gap-3'>
              <input
                id='coupon'
                type='text'
                onChange={(e) => setCoupon(e.target.value)}
                className='w-full rounded-lg border border-shadow px-3 py-2 text-sm outline-0 focus:border-main'
              />
              <button
                disabled={isAppliedCoupon}
                onClick={handleApplyCoupon}
                className='rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover disabled:bg-gray-300'
              >
                Apply
              </button>
            </div>

            <p className='mb-2 mt-5 text-sm font-semibold'>Payment method</p>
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
                checked={paymentMethod === 'paypal / credit card'}
                id='agree_terms'
                type='checkbox'
                readOnly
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

            {paymentMethod === 'paypal / credit card' && (
              <div className='mt-6'>
                <PaypalCheckoutButtons
                  orderDetails={orderDetails}
                  userData={userData}
                  agree={agree}
                />
              </div>
            )}
          </div>
        )}

        <button
          onClick={() => router.back()}
          className='mt-4 w-full rounded-lg border border-shadow py-2.5 text-sm font-semibold hover:bg-gray-50'
        >
          Back
        </button>
      </div>
      <Toaster />
    </div>
  );
};

export default BillingPage;
