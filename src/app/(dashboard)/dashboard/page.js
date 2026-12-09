import React from 'react';
import { AiOutlinePlus } from 'react-icons/ai';
import { BsBookmark } from 'react-icons/bs';
import OrderStats from '@/components/dashboard/dashboard/OrderStats/OrderStats';
import { LuMessagesSquare } from 'react-icons/lu';
import Link from 'next/link';
import OrderTable from '@/components/dashboard/dashboard/OrderTable/OrderTable';
import SubscribedPackage from '@/components/dashboard/dashboard/SubscribedPackage/SubscribedPackage';
import FreeTrialBox from '@/components/dashboard/dashboard/FreeTrialBox/FreeTrialBox';
import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/dist/server/api-utils';
import { baseUrl } from '@/utils/functions/baseUrl';
import Alert from '@/components/shared/Alert/Alert';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import config from '@/config';
import NotificationToast from '@/components/ui/NotficationToast';

export const metadata = {
  title: 'Dashboard | Infotecsourz',
  description: 'Photo Retouching App',
};
const fetchOrders = async (userId, accessToken) => {
  try {
    const orderRes = await fetch(
      `${config.api_base_url}/orders/${userId}/orders`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    const orderData = await orderRes.json();
    return orderData.data;
  } catch (error) {}
};

const actions = [
  {
    href: '/dashboard/new_order',
    title: 'Create order',
    text: 'Start a retouching project',
    Icon: AiOutlinePlus,
    tone: 'bg-[#f1edff] text-main',
  },
  {
    href: '/dashboard/tutorial',
    title: 'How to order',
    text: 'Watch the quick tutorial',
    Icon: BsBookmark,
    tone: 'bg-orange-50 text-orange-600',
  },
  {
    href: '/dashboard/support',
    title: 'Need help?',
    text: 'Talk to our team',
    Icon: LuMessagesSquare,
    tone: 'bg-pink-50 text-pink-600',
  },
];

const page = async (props) => {
  const session = await getServerSession(authOptions);

  if (!session) {
    return redirect('/login');
  }

  const orders = await fetchOrders(
    session?.user?.userId,
    session?.user?.accessToken
  );

  // const res = await fetch(`${baseUrl}/user/${session?.user?.email}`);
  // const data = await res.json();

  return (
    <div className='bg-[#F5F5F5] lg:p-10'>
      {props?.searchParams?.message && (
        <Alert message={props?.searchParams?.message} />
      )}
      <NotificationToast />
      <SubscribedPackage />
      <OrderStats orders={orders} />

      <div className='mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'>
        <FreeTrialBox />
        {actions.map(({ href, title, text, Icon, tone }) => (
          <Link
            key={title}
            href={href}
            className='group flex items-center gap-4 rounded-xl border border-shadow bg-white p-5 transition hover:border-[#b9a8f7]'
          >
            <span
              className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl text-xl ${tone}`}
            >
              <Icon />
            </span>
            <span>
              <span className='block font-semibold'>{title}</span>
              <span className='block text-sm text-gray-500'>{text}</span>
            </span>
          </Link>
        ))}
      </div>

      <h3 className='mb-3 mt-8 text-lg font-bold'>Recent orders</h3>
      <OrderTable orders={orders} />
    </div>
  );
};

export default page;
