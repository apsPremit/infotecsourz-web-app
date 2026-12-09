'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import logoFull from '../../../../../public/images/others/logo-full.png';
import { useReactToPrint } from 'react-to-print';
import { useParams } from 'next/navigation';
import axios from 'axios';
import moment from 'moment';
import './invoice.css';

const Invoice = ({ invoice }) => {
  const componentPDF = useRef();

  const {
    user,
    id,
    sender,
    createdAT,
    items,
    customerName,
    country,
    order_name,
    discount,
    paymentStatus,
    photoRequirements,
    subTotal,
    grandTotal,
    taxTotal,
    date,
    taxRate,
    transaction,
    fullName,
    transactionId,
  } = invoice || {};

  const { additional } = photoRequirements || {};
  const generatePdf = useReactToPrint({
    content: () => componentPDF.current,
    documentTitle: 'invoice',
  });
  const formateBillingAddress = (address) => {
    const arr = address.split(',');
    return {
      name: arr[0],
      street: arr[1],
      city: arr[2],
      postal: arr[3],
      country: arr[4],
    };
  };

  const address = transaction?.shipping_address
    ? formateBillingAddress(transaction.shipping_address)
    : null;
  const money = (value) => `$${Number(value || 0).toFixed(2)}`;

  return (
    <div className='mx-auto my-4 max-w-4xl sm:my-8 lg:px-8'>
      <div className='mb-4 flex items-center justify-between'>
        <Link
          href='/dashboard/my-billing'
          className='text-sm font-semibold text-main hover:underline'
        >
          ← Back to billing
        </Link>
        <button
          onClick={generatePdf}
          className='rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover'
        >
          Print or save as PDF
        </button>
      </div>

      <div
        ref={componentPDF}
        className='invoice-container w-full rounded-xl border border-shadow bg-white p-6 md:p-12'
      >
        <div className='flex flex-wrap items-start justify-between gap-6'>
          <div>
            <Image src={logoFull} width={150} height={100} alt='company logo' />
            <address className='mt-2 text-sm not-italic text-gray-600'>
              <span className='font-semibold text-black'>{sender?.name}</span>
              <br />
              {sender?.address}
            </address>
          </div>
          <div className='text-right'>
            <h2 className='text-3xl font-bold uppercase text-main'>Invoice</h2>
            <p className='mt-1 text-sm text-gray-500'>#{id}</p>
          </div>
        </div>

        <div className='mt-8 grid gap-6 border-t border-gray-100 pt-6 md:grid-cols-2'>
          <div>
            <p className='text-xs font-semibold uppercase tracking-wide text-gray-500'>
              Billed to
            </p>
            <p className='mt-1 text-lg font-bold'>{user?.name}</p>
            {address && (
              <p className='mt-1 text-sm text-gray-600'>
                {address.name}
                {address.street}
                <br />
                {address.city}
                {address.postal}
                {address.country}
              </p>
            )}
          </div>
          <dl className='grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm md:justify-self-end'>
            <dt className='text-gray-500'>Date</dt>
            <dd className='font-semibold'>
              {moment(createdAT).format('D MMMM YYYY')}
            </dd>
            <dt className='text-gray-500'>Status</dt>
            <dd className='font-semibold capitalize'>{transaction?.status}</dd>
            {transaction?.transaction_id && (
              <>
                <dt className='text-gray-500'>Transaction</dt>
                <dd className='break-all font-semibold'>
                  {transaction.transaction_id}
                </dd>
              </>
            )}
          </dl>
        </div>

        <div className='mt-8 overflow-x-auto'>
          <table className='min-w-full text-sm'>
            <thead>
              <tr className='border-y border-gray-300 text-left text-xs uppercase text-gray-500'>
                <th className='px-3 py-2.5'>No</th>
                <th className='px-3 py-2.5'>Description</th>
                <th className='px-3 py-2.5'>Qty</th>
                <th className='px-3 py-2.5'>Price</th>
                <th className='px-3 py-2.5'>Total</th>
              </tr>
            </thead>
            <tbody>
              {(items || []).map((item, i) => (
                <tr key={item.name} className='border-b border-gray-100'>
                  <td className='px-3 py-3'>{i + 1}</td>
                  <td className='px-3 py-3'>{item.name}</td>
                  <td className='px-3 py-3'>{item.quantity}</td>
                  <td className='px-3 py-3'>{item.price}</td>
                  <td className='px-3 py-3'>{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='mt-6 ml-auto w-full max-w-xs text-sm'>
          <div className='flex justify-between py-1'>
            <span className='text-gray-500'>Subtotal</span>
            <span className='font-semibold'>
              {money(transaction?.subtotal)}
            </span>
          </div>
          <div className='flex justify-between py-1'>
            <span className='text-gray-500'>Tax</span>
            <span className='font-semibold'>
              {money(transaction?.tax_total)}
            </span>
          </div>
          <div className='flex justify-between py-1'>
            <span className='text-gray-500'>Discount</span>
            <span className='font-semibold'>
              {transaction?.discount_rate || 0}%
            </span>
          </div>
          <div className='mt-3 flex items-center justify-between rounded-lg bg-main px-4 py-2.5 text-base font-bold text-white'>
            <span>Grand total</span>
            <span>{money(transaction?.total_amount)}</span>
          </div>
        </div>

        <p className='mt-10 text-center text-xs text-gray-400'>
          Thank you for choosing Infotecsourz.
        </p>
      </div>
    </div>
  );
};

export default Invoice;
