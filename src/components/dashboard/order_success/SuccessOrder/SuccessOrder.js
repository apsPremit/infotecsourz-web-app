'use client';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import moment from 'moment';
import React, { useState } from 'react';
import { IoMdCheckmark } from 'react-icons/io';
import { useQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import axios from 'axios';
import config from '@/config';
import Confetti from 'react-confetti';
import { photoTypeLabel } from '@/utils/functions/photoTypeLabel';

const btnPrimary =
  'flex-1 min-w-[160px] rounded-lg bg-main px-5 py-3 text-center text-sm font-semibold text-white hover:bg-mainHover';
const btnGhost =
  'flex-1 min-w-[160px] rounded-lg border border-shadow bg-white px-5 py-3 text-center text-sm font-semibold hover:bg-gray-50';

const Row = ({ label, value }) => (
  <div className='flex justify-between gap-3 border-b border-dotted border-shadow py-2.5 text-sm last:border-0'>
    <dt className='text-gray-500'>{label}</dt>
    <dd className='text-right font-semibold'>{value}</dd>
  </div>
);

const SuccessOrder = () => {
  const search = useSearchParams();
  const orderId = search.get('orderId');
  // A subscription also lands here (message "Subscription Successful").
  // A placed order sends its own message, so check the text, not just its presence.
  const isSubscription = /subscription/i.test(search.get('message') || '');
  const [copied, setCopied] = useState(false);

  // The order details are optional. A PayPal id or a failed request simply
  // leaves out the summary and the delivery estimate.
  const session = useSession();
  const accessToken = session?.data?.user?.accessToken;
  const { data: order } = useQuery({
    queryKey: ['order-success', orderId],
    queryFn: () =>
      axios.get(`${config.api_base_url}/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
    enabled: !!orderId && !isSubscription && !!accessToken,
    select: (res) => res.data.data,
    retry: false,
  });

  const copyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(orderId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (error) {
      setCopied(false);
    }
  };

  const hours = Number(order?.turn_around_time) || 0;
  const dueAt =
    order?.createdAt && hours
      ? moment(order.createdAt).add(hours, 'hours').format('ddd, D MMM, h:mm a')
      : null;
  const total = Number(order?.transaction?.total_amount) || 0;

  const summary = order
    ? [
        ['Order name', order.order_name],
        ['Photo type', photoTypeLabel(order.photo_type)],
        ['Photos', order.photo_quantity],
        hours ? ['Turn around', `${hours} hours`] : null,
        total > 0
          ? ['Total paid', `$${total.toFixed(2)}`]
          : ['Credits used', order.photo_quantity],
      ].filter(Boolean)
    : [];

  const steps = [
    {
      title: 'Order received',
      text: 'We have your photos and instructions.',
      done: true,
    },
    {
      title: 'Our editors retouch your photos',
      text: 'The status on your dashboard changes from Pending to In progress.',
    },
    {
      title: 'Download your finished photos',
      text: 'You can also request a revision if you want changes.',
    },
  ];

  return (
    <>
      <Confetti recycle={false} numberOfPieces={250} />
      <div className='mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-shadow bg-white shadow-lg'>
        <div className='bg-gradient-to-b from-green-50 to-white px-6 pb-6 pt-9 text-center'>
          <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-4xl text-white'>
            <IoMdCheckmark />
          </div>
          <h1 className='text-2xl font-bold'>
            {isSubscription
              ? 'Subscription successful'
              : 'Your order is placed'}
          </h1>
          <p className='mt-2 text-sm leading-relaxed text-gray-500'>
            {isSubscription
              ? 'Thank you! Your plan is active and your credits are ready to use.'
              : 'Thank you! We have received your photos and our editors will start soon.'}
          </p>
          {orderId && !isSubscription && (
            <div className='mt-4 inline-flex items-center gap-2 rounded-full border border-shadow bg-white py-1.5 pl-4 pr-2 text-sm'>
              <span>
                Order <b className='font-semibold'>#{orderId}</b>
              </span>
              <button
                onClick={copyOrderId}
                className='rounded-full bg-[#f1edff] px-3 py-1 text-xs font-semibold text-main'
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}
        </div>

        <div className='px-6 pb-7'>
          {summary.length > 0 && (
            <>
              <h2 className='mb-1 mt-5 text-xs font-semibold uppercase tracking-wider text-gray-500'>
                Order summary
              </h2>
              <dl>
                {summary.map(([label, value]) => (
                  <Row key={label} label={label} value={value} />
                ))}
              </dl>
            </>
          )}

          {!isSubscription && (
            <>
              <h2 className='mb-3 mt-6 text-xs font-semibold uppercase tracking-wider text-gray-500'>
                What happens next
              </h2>
              <ol>
                {steps.map((step, index) => (
                  <li key={step.title} className='flex gap-3 pb-4 last:pb-0'>
                    <span
                      className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold ${
                        step.done
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {step.done ? '✓' : index + 1}
                    </span>
                    <span>
                      <b className='block text-sm'>{step.title}</b>
                      <small className='text-xs leading-relaxed text-gray-500'>
                        {step.text}
                      </small>
                    </span>
                  </li>
                ))}
              </ol>
              {dueAt && (
                <div className='mt-4 rounded-lg bg-[#f1edff] px-4 py-3 text-sm text-gray-600'>
                  Expected delivery: <b className='text-main'>{dueAt}</b>{' '}
                  (within {hours} hours)
                </div>
              )}
            </>
          )}

          <div className='mt-6 flex flex-wrap gap-3'>
            {orderId && !isSubscription ? (
              <>
                <Link
                  href={`/dashboard/order/${orderId}`}
                  className={btnPrimary}
                >
                  View this order
                </Link>
                <a href='/dashboard/new_order' className={btnGhost}>
                  Create another order
                </a>
              </>
            ) : (
              <>
                <a href='/dashboard/new_order' className={btnPrimary}>
                  Create an order
                </a>
                <Link href='/dashboard' className={btnGhost}>
                  Go to dashboard
                </Link>
              </>
            )}
          </div>
          {orderId && !isSubscription && (
            <Link
              href='/dashboard'
              className='mt-4 block text-center text-sm font-semibold text-main'
            >
              Go to dashboard
            </Link>
          )}
          <p className='mt-5 text-center text-xs leading-relaxed text-gray-500'>
            Need to add something?{' '}
            <Link href='/dashboard/support' className='font-semibold text-main'>
              Contact support
            </Link>{' '}
            {!isSubscription && 'and quote your order number.'}
          </p>
        </div>
      </div>
    </>
  );
};

export default SuccessOrder;
