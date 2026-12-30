'use client';
import { useAuth } from '@/context/AuthProvider';
import { canRenew } from '@/components/dashboard/ui/PlanAlert';
import Link from 'next/link';
import { IoIosWarning } from 'react-icons/io';

const titles = {
  expired: 'Your subscription has expired',
  cancelled: 'Your subscription is cancelled',
  canceled: 'Your subscription is cancelled',
};

// Shown when the subscription is not active. PlanAlert already covers expired
// and cancelled PayPal plans, so those are skipped to avoid two banners.
const NotificationToast = () => {
  const { userData } = useAuth();
  const subscription = userData?.subscription;
  if (!subscription || subscription.status === 'active') return null;

  const title = titles[subscription.status];
  if (title && canRenew(subscription)) return null;

  return (
    <div
      role='alert'
      className='mb-5 flex flex-col gap-4 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between'
    >
      <div className='flex items-start gap-3'>
        <span className='flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-red-100 text-red-600'>
          <IoIosWarning size={22} aria-hidden='true' />
        </span>
        <div>
          <p className='font-semibold text-red-900'>
            {title || 'Your subscription is not active'}
          </p>
          <p className='mt-0.5 text-sm text-red-800'>
            Upgrade your plan to keep placing orders.
          </p>
        </div>
      </div>
      <Link
        href='/dashboard/plans'
        className='flex-none rounded-lg bg-main px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-mainHover'
      >
        Upgrade plan
      </Link>
    </div>
  );
};

export default NotificationToast;
