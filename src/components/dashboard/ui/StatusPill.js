import React from 'react';

// One look for every order or ticket status across the dashboard.
const TONES = {
  ok: 'bg-green-50 text-green-600',
  warn: 'bg-amber-50 text-amber-700',
  bad: 'bg-red-50 text-red-600',
  info: 'bg-blue-50 text-blue-700',
  pink: 'bg-pink-50 text-pink-600',
  neutral: 'bg-gray-100 text-gray-600',
};

const STATUS_TONE = {
  pending: ['warn', 'Pending'],
  processing: ['info', 'In progress'],
  'in-process': ['info', 'In progress'],
  delivered: ['ok', 'Delivered'],
  resolved: ['ok', 'Resolved'],
  denied: ['bad', 'Denied'],
  'in-revision': ['pink', 'In revision'],
};

const StatusPill = ({ status }) => {
  const [tone, label] = STATUS_TONE[status] || ['neutral', status || '-'];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONES[tone]}`}
    >
      <span className='h-1.5 w-1.5 rounded-full bg-current' />
      {label}
    </span>
  );
};

export default StatusPill;
