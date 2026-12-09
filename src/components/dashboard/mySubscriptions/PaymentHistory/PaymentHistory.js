import moment from 'moment';
import Link from 'next/link';
import React from 'react';

const th = 'px-5 py-3 text-left text-xs font-semibold uppercase text-gray-500';

const PaymentHistory = ({ transactions }) => {
  return (
    <div className='overflow-hidden rounded-xl bg-white'>
      <div className='px-5 pb-1 pt-5'>
        <h2 className='text-lg font-bold'>Payment history</h2>
        <p className='text-sm text-gray-500'>
          Every payment on your account, with its invoice.
        </p>
      </div>
      {transactions?.length > 0 ? (
        <div className='overflow-x-auto'>
          <table className='min-w-full'>
            <thead>
              <tr className='border-b border-gray-100'>
                <th className={th}>Date</th>
                <th className={th}>Description</th>
                <th className={th}>Amount</th>
                <th className={th}>Invoice</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr
                  key={transaction._id}
                  className='border-b border-gray-50 text-sm last:border-0'
                >
                  <td className='whitespace-nowrap px-5 py-3.5'>
                    {moment(transaction?.createdAT).format('D MMM YYYY')}
                  </td>
                  <td className='px-5 py-3.5 capitalize'>
                    {transaction?.pay_for}
                  </td>
                  <td className='px-5 py-3.5 font-semibold'>
                    ${transaction?.total_amount}
                  </td>
                  <td className='px-5 py-3.5'>
                    <Link
                      href={`/dashboard/invoice/${transaction.invoice_id}`}
                      className='font-semibold text-main hover:underline'
                    >
                      View invoice
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className='px-5 py-10 text-center text-sm text-gray-500'>
          No payments yet. They will show up here.
        </p>
      )}
    </div>
  );
};

export default PaymentHistory;
