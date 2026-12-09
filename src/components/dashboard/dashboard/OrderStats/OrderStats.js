'use client';
import React from 'react';

// Three counts worked out from the same orders list the table uses.
const OrderStats = ({ orders = [] }) => {
  const count = (...statuses) =>
    orders.filter((order) => statuses.includes(order.status)).length;

  const stats = [
    { label: 'In progress', value: count('pending', 'processing') },
    { label: 'Delivered', value: count('delivered') },
    { label: 'Revision requests', value: count('in-revision') },
  ];

  return (
    <div className='mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3'>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className='rounded-xl border border-shadow bg-white p-5'
        >
          <p className='text-sm text-gray-500'>{stat.label}</p>
          <p className='mt-1 text-3xl font-bold'>{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default OrderStats;
