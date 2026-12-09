'use client';
import Image from 'next/image';
import Link from 'next/link';
import moment from 'moment';
import React, { useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import Modal from '@/components/ui/Modal';
import UncancelModal from '@/components/ui/UncancelModal';
import { useDeleteUserMutation } from '@/redux/services/userApi';
import toast, { Toaster } from 'react-hot-toast';
import { ImSpinner3 } from 'react-icons/im';
import { useSelector } from 'react-redux';
import defaultProfileImage from '../../../../../public/images/others/profile.png';
import { useAuth } from '@/context/AuthProvider';
import { useGetOrdersQuery } from '@/redux/services/orderApi';

const Stat = ({ label, value }) => (
  <div className='rounded-xl border border-shadow bg-white p-5'>
    <p className='text-sm text-gray-500'>{label}</p>
    <p className='mt-1 text-3xl font-bold'>{value}</p>
  </div>
);

const Row = ({ label, value }) => (
  <div className='grid grid-cols-[130px_1fr] gap-3 border-b border-gray-100 py-3 text-sm last:border-0'>
    <dt className='text-gray-500'>{label}</dt>
    <dd className='font-medium'>{value || '-'}</dd>
  </div>
);

const ProfilePage = () => {
  const { userData } = useAuth();
  const session = useSession();
  const userId = session?.data?.user?.userId;
  const [isOpen, setOpen] = useState(false);
  const [openUncancel, setOpenUncancel] = useState(false);
  const [deleteAccount] = useDeleteUserMutation();

  const handleAccountDelete = async () => {
    try {
      await deleteAccount(userId).unwrap();
      setOpen(false);
      setOpenUncancel(true);
      setTimeout(() => {
        setOpenUncancel(false);
        signOut();
      }, 500);
    } catch (error) {
      toast.error(error?.data?.message || 'something went wrong');
    }
  };
  const { data } = useGetOrdersQuery(userId, { skip: !userId });
  const orders = data?.data || [];

  const img = useSelector((state) => state.profileImage?.img);
  const imgSrc = img
    ? `${img}?t=${new Date().getTime()}`
    : userData?.photo || defaultProfileImage;
  const { name, email, country, phone, createdAt, subscription } =
    userData || {};

  const photosEdited = orders
    .filter((order) => order.status === 'delivered')
    .reduce((sum, order) => sum + (Number(order.photo_quantity) || 0), 0);
  const revisions = orders.filter(
    (order) => order.status === 'in-revision'
  ).length;

  const remaining = Number(subscription?.remaining_credit ?? 0);
  const total = Number(subscription?.total_credit ?? 0);
  const percent =
    total > 0 ? Math.max(0, Math.min(100, (remaining / total) * 100)) : 0;

  return (
    <div className='lg:px-10'>
      <div className='overflow-hidden rounded-xl border border-shadow bg-white'>
        <div className='h-24 bg-gradient-to-r from-[#0E1A45] via-[#4A01A9] to-[#7a4dff]' />
        <div className='flex flex-wrap items-end gap-5 px-6 pb-6'>
          <Image
            src={imgSrc}
            height={96}
            width={96}
            alt='profile photo'
            className='-mt-10 h-24 w-24 rounded-full border-4 border-white bg-white object-cover'
          />
          <div className='min-w-0 flex-1'>
            <h3 className='text-2xl font-bold'>{name}</h3>
            <p className='text-sm text-gray-500'>{email}</p>
            <div className='mt-2 flex flex-wrap gap-2'>
              {subscription?.plan_name && (
                <span className='rounded-full bg-[#f1edff] px-3 py-0.5 text-xs font-semibold capitalize text-main'>
                  {subscription.plan_name}
                </span>
              )}
              {createdAt && (
                <span className='rounded-full bg-gray-100 px-3 py-0.5 text-xs font-semibold text-gray-600'>
                  Member since {moment(createdAt).format('MMM YYYY')}
                </span>
              )}
            </div>
          </div>
          <Link
            href='/dashboard/profile/edit'
            className='rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover'
          >
            Edit profile
          </Link>
        </div>
      </div>

      <div className='mt-5 grid grid-cols-2 gap-5 lg:grid-cols-4'>
        <Stat label='Orders placed' value={orders.length} />
        <Stat label='Photos edited' value={photosEdited} />
        <Stat
          label='Credits left'
          value={subscription ? remaining || 'Unlimited' : 0}
        />
        <Stat label='Revisions' value={revisions} />
      </div>

      <div className='mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]'>
        <div className='rounded-xl border border-shadow bg-white p-6'>
          <div className='flex items-center justify-between'>
            <h3 className='font-semibold'>Contact information</h3>
            <Link
              href='/dashboard/profile/edit'
              className='text-sm font-semibold text-main'
            >
              Edit
            </Link>
          </div>
          <dl className='mt-2'>
            <Row label='Name' value={name} />
            <Row label='Email address' value={email} />
            <Row label='Country' value={country} />
            <Row label='Phone' value={phone} />
          </dl>
        </div>

        <div className='grid content-start gap-5'>
          <div className='rounded-xl border border-shadow bg-white p-6'>
            <h3 className='font-semibold'>Your plan</h3>
            <p className='mt-2 text-xl font-bold capitalize'>
              {subscription?.plan_name || 'No plan yet'}
            </p>
            {subscription?.plan_name && (
              <>
                <p className='text-sm text-gray-500'>
                  {total > 0
                    ? `${remaining} of ${total} credits left`
                    : 'Unlimited credits'}
                </p>
                {total > 0 && (
                  <div className='my-3 h-2 overflow-hidden rounded-full bg-gray-200'>
                    <div
                      className='h-full rounded-full bg-main'
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                )}
              </>
            )}
            <Link
              href='/dashboard/pricing'
              className='mt-3 block rounded-lg bg-main px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-mainHover'
            >
              {subscription?.plan_name ? 'Upgrade plan' : 'Choose a plan'}
            </Link>
            <Link
              href='/dashboard/my-billing'
              className='mt-2 block rounded-lg border border-shadow px-4 py-2.5 text-center text-sm font-semibold hover:bg-gray-50'
            >
              View billing
            </Link>
          </div>
          <div className='rounded-xl border border-shadow bg-white p-6'>
            <h3 className='font-semibold'>Need help?</h3>
            <p className='mb-3 mt-1 text-sm text-gray-500'>
              Questions about your account or orders?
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

      {/* delete account */}
      <div className='mb-5 rounded bg-white p-5'>
        <h3 className='mb-5  text-xl'>Contact Information</h3>

        <div className='mb-2 justify-between md:flex'>
          <p className='text-main'>Name</p>
          <p>{name}</p>
        </div>
        <div className='mb-2 justify-between md:flex'>
          <p className='text-main'>Email Address</p>
          <p>{email}</p>
        </div>

        <div className='mb-2 justify-between md:flex'>
          <p className='text-main'>Country</p>
          <p>{country}</p>
        </div>
        <div className='mb-2 justify-between md:flex'>
          <p className='text-main'>Phone</p>
          <p>{phone}</p>
        </div>
      </div>
      {/* basic informatin  */}
      <div className='mt-5 rounded-xl border border-red-300 bg-white p-6'>
        <h3 className='mb-3  text-xl font-bold'>Delete Account</h3>
        <p>
          You are about to permanently delete your account from the Infotecsourz
          app. This action is irreversible, order and photos will be lost.
          Please proceed with caution.
        </p>
        <div className='flex justify-end mt-5'>
          <button
            onClick={() => setOpen(true)}
            className='px-3 py-1.5 rounded text-white bg-red-500 hover:bg-red-700'
          >
            Delete Account
          </button>
        </div>
        <Modal isOpen={isOpen} setOpen={setOpen} className='w-[450px]'>
          <div>
            <h3 className='text-xl font-semibold '>Confirm Account Deletion</h3>
            <div className='my-3'>
              <p>
                Please confirm that you want to proceed with this action. If you
                have any concerns, do not hesitate to contact our support team.
              </p>

              <div className='flex justify-end'>
                <button
                  onClick={handleAccountDelete}
                  className='mt-3 px-3 py-1.5 rounded text-white bg-red-500 hover:bg-red-700'
                  variant='primary'
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </Modal>
        <UncancelModal
          isOpen={openUncancel}
          setOpen={setOpenUncancel}
          className='w-[200px]'
        >
          <div className='flex flex-col justify-center items-center space-y-3'>
            <h3 className='text-xl font-semibold text-center'>Sign Out</h3>
            <ImSpinner3 className='text-main animate-spin' size={25} />
          </div>
        </UncancelModal>
      </div>
      <Toaster />
    </div>
  );
};

export default ProfilePage;
