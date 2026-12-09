'use client';
import { StateContext } from '@/context/StateProvider';
import React, { useContext } from 'react';
import { usePathname } from 'next/navigation';
import { RxHamburgerMenu } from 'react-icons/rx';

// Title and one-line help for each dashboard page. The first entry whose
// path matches wins, so list the most specific paths first.
const PAGE_TITLES = [
  ['/dashboard/new_order', 'New Order', ''],
  ['/dashboard/upload', 'New Order', ''],
  ['/dashboard/specifications', 'New Order', ''],
  ['/dashboard/billing', 'New Order', ''],
  ['/dashboard/order/', 'Order details', 'Everything about this order.'],
  ['/dashboard/revision', 'Revision', 'Ask for changes on a delivered order.'],
  ['/dashboard/invoice', 'Invoice', ''],
  ['/dashboard/profile/edit', 'Edit profile', 'Update your contact details.'],
  ['/dashboard/profile', 'Profile', 'Your contact details and plan.'],
  [
    '/dashboard/pricing',
    'Pricing',
    'Choose a plan. Every plan includes all services.',
  ],
  ['/dashboard/plans', 'Plans', ''],
  ['/dashboard/my-billing', 'My Billing', 'Your plan and payment history.'],
  ['/dashboard/faq', 'Help center', 'Answers to common questions.'],
  [
    '/dashboard/support',
    'Support',
    'Tell us what you need and we will reply by email.',
  ],
  ['/dashboard/tutorial', 'Tutorial', ''],
  [
    '/dashboard',
    'Dashboard',
    'Welcome back. Here is what is happening with your orders.',
  ],
];

const getTitle = (pathname) => {
  const match = PAGE_TITLES.find(([path]) =>
    path === '/dashboard'
      ? pathname === '/dashboard'
      : pathname === path || pathname.startsWith(path)
  );
  return match ? { title: match[1], hint: match[2] } : { title: '', hint: '' };
};

const DashboardHeader = () => {
  const { isSidebarOpen, setSidebarOpen } = useContext(StateContext);
  const pathname = usePathname() || '';
  const { title, hint } = getTitle(pathname);

  // A full page load starts the new order wizard from a clean state.
  const newOrderHandler = () => {
    window.location.assign('/dashboard/new_order');
  };

  return (
    <div className='flex items-center justify-between py-5'>
      <div className='flex items-center'>
        <button
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className='mr-3 text-xl lg:hidden'
          aria-label='Open menu'
        >
          <RxHamburgerMenu />
        </button>
        <div>
          <h2 className='text-lg font-bold lg:text-2xl'>{title}</h2>
          {hint && (
            <p className='hidden text-sm font-normal text-gray-500 sm:block'>
              {hint}
            </p>
          )}
        </div>
      </div>
      <div className='flex flex-nowrap items-center gap-2'>
        {pathname !== '/dashboard/new_order' && (
          <button
            onClick={newOrderHandler}
            className='rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover'
          >
            + Create new order
          </button>
        )}
      </div>
    </div>
  );
};

export default DashboardHeader;
