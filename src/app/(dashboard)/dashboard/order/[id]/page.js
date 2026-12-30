import React from 'react';
import Link from 'next/link';
import moment from 'moment';
import config from '@/config';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import StatusPill from '@/components/dashboard/ui/StatusPill';
import OrderDetailActions from '@/components/dashboard/order/OrderDetailActions';
import { photoTypeLabel } from '@/utils/functions/photoTypeLabel';
import {
  BACKGROUND_STEP,
  PLATFORM_STEP,
  isStepHidden,
} from '@/components/newOrder/stepConfig';
import { serviceLabel } from '@/utils/functions/serviceLabels';
import {
  BACKGROUND_LABELS,
  PLATFORM_LABELS,
} from '@/utils/functions/orderLabels';

const fetchOrder = async (orderId, accessToken) => {
  try {
    const res = await fetch(`${config.api_base_url}/orders/${orderId}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    });
    const result = await res.json();
    return result.data;
  } catch (error) {
    console.log('order details', error);
  }
};

const Card = ({ title, children }) => (
  <div className='rounded-xl border border-shadow bg-white p-6'>
    <h3 className='mb-2 font-semibold'>{title}</h3>
    {children}
  </div>
);

const Row = ({ label, children }) => (
  <div className='flex items-start justify-between gap-4 border-b border-gray-100 py-2.5 text-sm last:border-0'>
    <dt className='shrink-0 text-gray-500'>{label}</dt>
    <dd className='text-right font-medium'>{children || '-'}</dd>
  </div>
);

const Chips = ({ items }) =>
  items?.length ? (
    <span className='flex flex-wrap justify-end gap-1.5'>
      {items.map((item) => (
        <span
          key={item}
          className='rounded-full bg-[#f1edff] px-2.5 py-0.5 text-xs font-semibold text-main'
        >
          {item}
        </span>
      ))}
    </span>
  ) : null;

// Where the order is, as three steps. An order in revision has been delivered.
const STEPS = ['Order received', 'Editors working', 'Delivered'];
const stepIndex = (status) =>
  status === 'delivered' || status === 'in-revision'
    ? 2
    : status === 'processing'
      ? 1
      : 0;

const OrderDetails = async ({ params }) => {
  const orderId = params.id;
  const session = await getServerSession(authOptions);
  const orderInfo = await fetchOrder(orderId, session?.user?.accessToken);

  if (!orderInfo) {
    return (
      <div className='mx-auto max-w-xl rounded-xl border border-shadow bg-white p-10 text-center'>
        <h2 className='text-lg font-bold'>We could not load this order</h2>
        <p className='mb-5 mt-2 text-sm text-gray-500'>
          It may not exist, or something went wrong. Try again, or contact
          support with the order number.
        </p>
        <Link
          href='/dashboard'
          className='inline-block rounded-lg bg-main px-5 py-2.5 text-sm font-semibold text-white hover:bg-mainHover'
        >
          Back to dashboard
        </Link>
      </div>
    );
  }

  const {
    order_name,
    status,
    photo_type,
    photo_quantity,
    createdAt,
    turn_around_time,
    file_url,
    details,
    delivered_file_url,
  } = orderInfo;

  const {
    formats,
    additional,
    background_color,
    platforms,
    alignments,
    staging_rooms,
  } = orderInfo.requirements || {};
  // Older real estate and car orders did choose platforms (and a background),
  // so those rows are only hidden when nothing was chosen.
  const hidesRow = (step) =>
    isStepHidden(photo_type, step) && !platforms?.length;
  const { name, email } = orderInfo.user || {};
  const { subtotal, tax_rate, total_amount, tax_total } =
    orderInfo.transaction || {};

  const hours = Number(turn_around_time) || 0;
  const dueAt =
    createdAt && hours
      ? moment(createdAt).add(hours, 'hours').format('ddd, D MMM, h:mm a')
      : null;
  const current = stepIndex(status);
  const denied = status === 'denied';
  const hasPrice = Number(total_amount) > 0;

  return (
    <div className='lg:px-10'>
      {/* header */}
      <div className='rounded-xl border border-shadow bg-white p-6'>
        <Link
          href='/dashboard'
          className='text-sm font-semibold text-main hover:underline'
        >
          ← Back to orders
        </Link>
        <div className='mt-3 flex flex-wrap items-start justify-between gap-4'>
          <div>
            <div className='flex flex-wrap items-center gap-3'>
              <h1 className='text-2xl font-bold'>{order_name}</h1>
              <StatusPill status={status} />
            </div>
            <p className='mt-1 text-sm text-gray-500'>
              Order #{orderId} · placed{' '}
              {moment(createdAt).format('D MMM YYYY, h:mm a')}
            </p>
          </div>
          <OrderDetailActions
            id={orderId}
            status={status}
            deliveredFileUrl={delivered_file_url}
          />
        </div>

        {denied ? (
          <div
            role='alert'
            className='mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700'
          >
            This order was denied.{' '}
            <Link href='/dashboard/support' className='font-semibold underline'>
              Contact support
            </Link>{' '}
            with your order number to find out why.
          </div>
        ) : (
          <>
            <ol className='mt-6 grid grid-cols-3 gap-2'>
              {STEPS.map((step, index) => (
                <li key={step}>
                  <div
                    className={`h-1.5 rounded-full ${
                      index <= current ? 'bg-main' : 'bg-gray-200'
                    }`}
                  />
                  <p
                    className={`mt-2 text-xs ${
                      index === current
                        ? 'font-semibold text-black'
                        : 'text-gray-500'
                    }`}
                  >
                    {step}
                  </p>
                </li>
              ))}
            </ol>
            {dueAt && current < 2 && (
              <p className='mt-4 rounded-lg bg-[#f1edff] px-4 py-2.5 text-sm text-gray-600'>
                Expected delivery: <b className='text-main'>{dueAt}</b> (within{' '}
                {hours} hours)
              </p>
            )}
          </>
        )}
      </div>

      <div className='mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]'>
        <div className='grid gap-5'>
          <Card title='Order'>
            <dl>
              <Row label='Order name'>{order_name}</Row>
              <Row label='Photo type'>{photoTypeLabel(photo_type)}</Row>
              <Row label='Photos'>{photo_quantity}</Row>
              <Row label='Turn around'>{hours ? `${hours} hours` : ''}</Row>
              {file_url && (
                <Row label='Photos link'>
                  <a
                    href={file_url}
                    target='_blank'
                    rel='noreferrer'
                    className='break-all text-main hover:underline'
                  >
                    {file_url}
                  </a>
                </Row>
              )}
            </dl>
          </Card>

          <Card title='What you asked for'>
            <dl>
              <Row label='Format'>
                <Chips items={formats?.map((f) => String(f).toUpperCase())} />
              </Row>
              {!hidesRow(BACKGROUND_STEP) && (
                <Row label='Background'>
                  {BACKGROUND_LABELS[background_color] || background_color}
                </Row>
              )}
              {!hidesRow(PLATFORM_STEP) && (
                <Row label='Sells on'>
                  <Chips
                    items={platforms?.map((p) => PLATFORM_LABELS[p] || p)}
                  />
                </Row>
              )}
              <Row label='Crop'>
                {alignments?.ratio
                  ? String(alignments.ratio).replace('/', ':')
                  : ''}
              </Row>
              <Row label='Services'>
                <Chips
                  items={additional?.map((key) =>
                    serviceLabel(key, photo_type)
                  )}
                />
              </Row>
              {staging_rooms > 0 && (
                <Row label='Rooms to stage'>{staging_rooms}</Row>
              )}
            </dl>
          </Card>

          {details && (
            <Card title='Your instructions'>
              <p className='whitespace-pre-wrap text-sm leading-relaxed text-gray-600'>
                {details}
              </p>
            </Card>
          )}
        </div>

        <div className='grid gap-5'>
          <Card title={hasPrice ? 'Price' : 'Payment'}>
            {hasPrice ? (
              <dl>
                <Row label='Subtotal'>${Number(subtotal).toFixed(2)}</Row>
                {Number(tax_rate) > 0 && (
                  <Row label='Tax rate'>{tax_rate}%</Row>
                )}
                <Row label='Tax'>${Number(tax_total).toFixed(2)}</Row>
                <div className='mt-2 flex justify-between border-t border-shadow pt-3 text-base font-bold'>
                  <dt>Total</dt>
                  <dd className='text-main'>
                    ${Number(total_amount).toFixed(2)}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className='text-sm text-gray-600'>
                Paid with plan credits.{' '}
                <b className='text-black'>{photo_quantity}</b>{' '}
                {Number(photo_quantity) === 1 ? 'credit was' : 'credits were'}{' '}
                used.
              </p>
            )}
          </Card>

          <Card title='Contact'>
            <dl>
              <Row label='Name'>{name}</Row>
              <Row label='Email'>{email}</Row>
            </dl>
          </Card>

          <div className='rounded-xl border border-shadow bg-white p-6'>
            <h3 className='font-semibold'>Need help with this order?</h3>
            <p className='mb-3 mt-1 text-sm text-gray-500'>
              Quote order #{orderId} and our team will find it straight away.
            </p>
            <Link
              href='/dashboard/support'
              className='block rounded-lg border border-shadow px-4 py-2.5 text-center text-sm font-semibold hover:bg-gray-50'
            >
              Contact support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
