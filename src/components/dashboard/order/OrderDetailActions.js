'use client';
import axios from 'axios';
import Link from 'next/link';
import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { ImSpinner2 } from 'react-icons/im';
import config from '@/config';

const primary =
  'rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover';
const ghost =
  'rounded-lg border border-shadow bg-white px-4 py-2 text-sm font-semibold hover:bg-gray-50';

// Download and revision buttons for one order, same rules as the dashboard list.
const OrderDetailActions = ({ id, status, deliveredFileUrl }) => {
  const session = useSession();
  const token = session?.data?.user?.accessToken;
  const [downloading, setDownloading] = useState(false);
  const canDownload = status === 'delivered' || status === 'in-revision';

  const download = () => {
    setDownloading(true);
    axios
      .get(`${config.api_base_url}/images/download?orderId=${id}`, {
        responseType: 'blob',
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const blob = new Blob([res.data], {
          type: res.headers['content-type'],
        });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('download', `${id}.zip`);
        link.href = url;
        link.click();
        window.URL.revokeObjectURL(url);
      })
      .catch(() => alert('did not find any files'))
      .finally(() => setDownloading(false));
  };

  return (
    <div className='flex flex-wrap gap-2'>
      {canDownload &&
        (deliveredFileUrl ? (
          <a
            href={deliveredFileUrl}
            target='_blank'
            rel='noreferrer'
            className={primary}
          >
            Download files
          </a>
        ) : (
          <button onClick={download} disabled={downloading} className={primary}>
            {downloading ? (
              <span className='flex items-center gap-2'>
                Downloading <ImSpinner2 className='animate-spin' />
              </span>
            ) : (
              'Download files'
            )}
          </button>
        ))}
      {status === 'delivered' && (
        <Link href={`/dashboard/revision/${id}`} className={ghost}>
          Request revision
        </Link>
      )}
      {status === 'in-revision' && (
        <span className='rounded-lg bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-600'>
          Revision requested
        </span>
      )}
    </div>
  );
};

export default OrderDetailActions;
