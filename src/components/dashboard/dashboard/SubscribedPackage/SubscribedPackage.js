'use client';
import { useAuth } from '@/context/AuthProvider';
import Link from 'next/link';
import PlanAlert from '@/components/dashboard/ui/PlanAlert';

// Plan and credit summary at the top of the dashboard.
const SubscribedPackage = () => {
  const { userData } = useAuth();
  const subscription = userData?.subscription;
  const hasPlan = Boolean(subscription && subscription.plan_name);
  const remaining = Number(subscription?.remaining_credit ?? 0);
  const total = Number(subscription?.total_credit ?? 0);
  // Unlimited plans have no total, so there is nothing to draw a bar from.
  const percent =
    total > 0 ? Math.max(0, Math.min(100, (remaining / total) * 100)) : 0;

  return (
    <>
      <PlanAlert />
      <div className='flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-main to-[#7a4dff] p-6 text-white'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-wider opacity-80'>
            Your plan
          </p>
          {hasPlan ? (
            <>
              <h2 className='mt-1 text-2xl font-bold capitalize'>
                {subscription.plan_name}
              </h2>
              {total > 0 && (
                <div className='mt-3 h-2 w-64 max-w-full overflow-hidden rounded-full bg-white/30'>
                  <div
                    className='h-full rounded-full bg-white'
                    style={{ width: `${percent}%` }}
                  />
                </div>
              )}
              <p className='mt-2 text-sm opacity-90'>
                {total > 0
                  ? `${remaining} of ${total} credits left`
                  : `${remaining || 'Unlimited'} credits`}
              </p>
            </>
          ) : (
            <>
              <h2 className='mt-1 text-2xl font-bold'>No plan yet</h2>
              <p className='mt-2 text-sm opacity-90'>
                Choose a plan to start ordering.
              </p>
            </>
          )}
        </div>
        <Link
          href='/dashboard/pricing'
          className='rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-main hover:bg-[#f1edff]'
        >
          {hasPlan ? 'Upgrade plan' : 'Subscribe now'}
        </Link>
      </div>
    </>
  );
};

export default SubscribedPackage;
