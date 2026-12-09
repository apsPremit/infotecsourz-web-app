'use client';
import React from 'react';
import PlanBox from '../Planbox/Planbox';
import PaymentHistory from '../PaymentHistory/PaymentHistory';
import SavedCards from '../SavedCards/SavedCards';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import config from '@/config';
import Loader from '@/components/shared/Loader/Loader';
import { useSession } from 'next-auth/react';
import { useAuth } from '@/context/AuthProvider';

const getTransactions = async (userId, accessToken) => {
  return await axios.get(
    `${config.api_base_url}/transactions/${userId}/transactions`,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
};
const getSubscriptions = async (subscriptionId, accessToken) => {
  return await axios.get(
    `${config.api_base_url}/subscriptions/${subscriptionId}`,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
};

const MyBillingPage = () => {
  const { userData } = useAuth();
  const session = useSession();
  const user = session?.data?.user;
  const { data: transactions, isLoading } = useQuery({
    queryKey: 'transactions',
    queryFn: async () => getTransactions(user?.userId, user?.accessToken),
    enabled: !!session,
    select: (data) => data.data.data,
  });
  const { data: subscriptions, isLoading: subscriptionLoading } = useQuery({
    queryKey: 'subscriptions',
    queryFn: async () =>
      getSubscriptions(userData?.subscription?.id, user?.accessToken),
    enabled: !!userData?.subscription,
    select: (data) => data.data.data,
  });

  if (isLoading || subscriptionLoading) {
    return <Loader />;
  }

  return (
    <div className='mx-auto grid max-w-4xl gap-5'>
      {userData?.subscription === null ? (
        <div className='rounded-xl bg-white p-10 text-center'>
          <h2 className='text-lg font-bold'>You have no plan yet</h2>
          <p className='mb-5 mt-2 text-sm text-gray-500'>
            Choose a plan to start ordering. Your payments will appear here.
          </p>
          <Link
            href='/dashboard/pricing'
            className='inline-block rounded-lg bg-main px-5 py-2.5 text-sm font-semibold text-white hover:bg-mainHover'
          >
            Choose a plan
          </Link>
        </div>
      ) : (
        <PlanBox subscription={subscriptions} />
      )}
      <SavedCards />
      <PaymentHistory transactions={transactions} />
    </div>
  );
};

export default MyBillingPage;
