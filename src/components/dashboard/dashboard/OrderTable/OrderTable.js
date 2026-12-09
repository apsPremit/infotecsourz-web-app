'use client';
import React from 'react';
import Link from 'next/link';
import OrderRow from '../OrderRow/OrderRow';

const HEADINGS = [
  'Order',
  'Name',
  'Files',
  'Status',
  'Created',
  'Return time',
  'Details',
  'Revision',
  'Revised files',
];

const OrderTable = ({ orders }) => {
  if (!orders || orders.length < 1) {
    return (
      <div className='rounded-xl border border-shadow bg-white p-10 text-center'>
        <p className='font-semibold'>No orders yet</p>
        <p className='mb-4 mt-1 text-sm text-gray-500'>
          Your orders will show up here once you place one.
        </p>
        <Link
          href='/dashboard/new_order'
          className='inline-block rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover'
        >
          Create your first order
        </Link>
      </div>
    );
  }

  return (
    <div className='overflow-x-auto rounded-xl border border-shadow bg-white'>
      <table className='min-w-full divide-y divide-gray-100'>
        <thead>
          <tr>
            {HEADINGS.map((heading) => (
              <th
                key={heading}
                scope='col'
                className='whitespace-nowrap px-5 py-3 text-left text-xs font-semibold text-gray-500'
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className='divide-y divide-gray-100'>
          {orders.map((order) => (
            <OrderRow key={order?._id} order={order} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;
