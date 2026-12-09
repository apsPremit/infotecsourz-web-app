import Link from 'next/link';
import { IoMdCheckmark } from 'react-icons/io';

// Full-page success screen used after a subscription or a credit purchase.
const SuccessCard = ({ title, text, children }) => (
  <div className='flex min-h-screen items-center justify-center bg-dashboard_background px-4 py-10'>
    <div className='w-full max-w-md overflow-hidden rounded-2xl border border-shadow bg-white shadow-lg'>
      <div className='bg-gradient-to-b from-green-50 to-white px-6 pb-4 pt-9 text-center'>
        <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-4xl text-white'>
          <IoMdCheckmark />
        </div>
        <h1 className='text-2xl font-bold'>{title}</h1>
        <p className='mt-2 text-sm leading-relaxed text-gray-500'>{text}</p>
        {children}
      </div>
      <div className='px-6 pb-7 pt-2'>
        <Link
          href='/dashboard'
          className='block rounded-lg bg-main px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-mainHover'
        >
          Go to dashboard
        </Link>
      </div>
    </div>
  </div>
);

export default SuccessCard;
