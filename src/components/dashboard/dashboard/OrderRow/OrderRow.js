'use client';
import config from '@/config';
import axios from 'axios';
import moment from 'moment';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import React, { useState } from 'react';
import { ImSpinner2 } from 'react-icons/im';
import StatusPill from '@/components/dashboard/ui/StatusPill';

const downloadBtn =
  'rounded-lg bg-main px-3 py-1.5 text-xs font-semibold text-white hover:bg-mainHover';
const cell = 'whitespace-nowrap px-5 py-4 text-sm text-black';

const OrderRow = ({ order }) => {
  const [downloading, setDownloading] = useState({ type: null, id: null });
  const {
    id,
    order_name,
    status,
    createdAt,
    turn_around_time,
    delivered_file_url,
  } = order || {};
  const session = useSession();
  const user = session?.data?.user;

  const handleDownload = (url, fileName, id, type = 'order') => {
    setDownloading({ type, id });
    axios
      .get(url, {
        responseType: 'blob',
        headers: { Authorization: `Bearer ${user?.accessToken}` },
      })
      .then((res) => {
        const blob = new Blob([res.data], {
          type: res.headers['content-type'],
        });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('download', fileName);
        link.href = url;
        link.click();
        window.URL.revokeObjectURL(url);
        setDownloading({ type: null, id: null });
      })
      .catch(() => {
        alert('did not find any files');
        setDownloading({ type: null, id: null });
      });
  };

  const isDownloading = (type, key) =>
    downloading.type === type && downloading.id === key;

  const DownloadLabel = ({ type, itemId }) =>
    isDownloading(type, itemId) ? (
      <span className='flex items-center justify-center text-xs text-white'>
        Downloading
        <ImSpinner2 className='ml-2 animate-spin text-white' />
      </span>
    ) : (
      'Download'
    );

  return (
    <tr className='hover:bg-gray-50'>
      <td className={`${cell} font-semibold text-main`}>
        <Link href={`/dashboard/order/${id}`} className='hover:underline'>
          #{id}
        </Link>
      </td>
      <td className={cell}>{order_name}</td>
      <td className={cell}>
        {(status === 'delivered' || status === 'in-revision') &&
          (delivered_file_url ? (
            <a href={delivered_file_url} target='_blank' rel='noreferrer'>
              <span className={`${downloadBtn} inline-block`}>Download</span>
            </a>
          ) : (
            <button
              onClick={() =>
                handleDownload(
                  `${config.api_base_url}/images/download?orderId=${id}`,
                  `${id}.zip`,
                  id
                )
              }
              className={downloadBtn}
            >
              <DownloadLabel type='order' itemId={id} />
            </button>
          ))}
      </td>
      <td className={cell}>
        <StatusPill status={status} />
      </td>
      <td className={cell}>{moment(createdAt).format('MMM Do YY, h:mm a')}</td>
      <td className={cell}>
        {turn_around_time && turn_around_time + ' hours'}
      </td>
      <td className={cell}>
        <Link
          href={`/dashboard/order/${id}`}
          className='font-semibold text-main hover:underline'
        >
          View
        </Link>
      </td>
      <td className={cell}>
        {status === 'in-revision' ? (
          <span className='text-gray-500'>Request sent</span>
        ) : status === 'delivered' ? (
          <Link
            className='font-semibold text-main hover:underline'
            href={`/dashboard/revision/${id}`}
          >
            Request revision
          </Link>
        ) : null}
      </td>
      <td className={cell}>
        {order?.revision && order?.revision?.resolved_image_source && (
          <button
            onClick={() =>
              handleDownload(
                `${config.api_base_url}/revisions/${order?.revision?.id}/download-image`,
                `revision_${id}.zip`,
                order?.revision?.id,
                'revision'
              )
            }
            className={downloadBtn}
          >
            <DownloadLabel type='revision' itemId={order?.revision?.id} />
          </button>
        )}
      </td>
    </tr>
  );
};

export default OrderRow;
