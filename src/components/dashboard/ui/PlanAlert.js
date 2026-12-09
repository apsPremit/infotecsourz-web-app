'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthProvider';

const DAY = 24 * 60 * 60 * 1000;
const PAYPAL_AUTOPAY_URL = 'https://www.paypal.com/myaccount/autopay/';

// The checkout for the customer's current plan. It cancels the old
// subscription and starts a new period with fresh credits.
export const renewHref = (subscription) =>
  `/dashboard/pricing/billing?plan=${subscription?.plan_id}`;

// Only plans paid through PayPal can be renewed here. Shopify bills its own.
export const canRenew = (subscription) =>
  subscription?.plan_type === 'paid' && subscription?.vendor === 'paypal';

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

const tones = {
  red: 'border-red-200 bg-red-50 text-red-900',
  amber: 'border-amber-200 bg-amber-50 text-amber-900',
};

// A banner for plans that need attention: expired, cancelled, a failed
// renewal payment, or a plan that is about to end without a renewal.
const PlanAlert = () => {
  const { userData } = useAuth();
  const subscription = userData?.subscription;
  if (!canRenew(subscription)) return null;

  const status = subscription.status;
  const ends = subscription.expiration
    ? new Date(subscription.expiration)
    : null;
  const daysLeft = ends ? Math.ceil((ends.getTime() - Date.now()) / DAY) : null;

  let tone = null;
  let title = '';
  let text = '';
  let showPaypal = false;

  if (status === 'expired') {
    tone = 'red';
    title = 'Your plan has expired';
    text = 'Renew now to get your credits back and keep placing orders.';
  } else if (['canceled', 'cancelled'].includes(status)) {
    tone = 'red';
    title = 'Your plan is cancelled';
    text = 'Renew to start a new plan period and keep placing orders.';
  } else if (status === 'active' && subscription.payment_failed_on) {
    tone = 'amber';
    title = 'We could not collect your renewal payment';
    text = ends
      ? `Your plan stays active until ${formatDate(ends)}. Update your payment method in PayPal, or renew now.`
      : 'Update your payment method in PayPal, or renew now.';
    showPaypal = true;
  } else if (
    status === 'active' &&
    !subscription.next_billing &&
    daysLeft !== null &&
    daysLeft <= 5
  ) {
    tone = 'amber';
    title =
      daysLeft <= 0
        ? 'Your plan ends today'
        : `Your plan ends in ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`;
    text = 'Renew now so you do not lose access.';
  }

  if (!tone) return null;

  return (
    <div
      role='alert'
      className={`mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 ${tones[tone]}`}
    >
      <div className='max-w-2xl'>
        <p className='font-semibold'>{title}</p>
        <p className='mt-0.5 text-sm'>{text}</p>
        <p className='mt-1 text-xs opacity-75'>
          Renewing starts a new billing period today. Credits left from the
          current period are replaced by the new ones.
        </p>
      </div>
      <div className='flex flex-wrap gap-2'>
        {showPaypal && (
          <a
            href={PAYPAL_AUTOPAY_URL}
            target='_blank'
            rel='noreferrer'
            className='rounded-lg border border-current bg-white px-4 py-2 text-sm font-semibold hover:bg-gray-50'
          >
            Update payment in PayPal
          </a>
        )}
        <Link
          href={renewHref(subscription)}
          className='rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover'
        >
          Renew now
        </Link>
      </div>
    </div>
  );
};

export default PlanAlert;
