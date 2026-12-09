import Link from 'next/link';
import AuthLayout from '@/components/authentication/AuthLayout';

export const metadata = {
  title: 'Not Found | Infotecsourz',
  description: 'Photo Retouching App',
};

const NotFound = () => (
  <AuthLayout>
    <p className='text-sm font-semibold uppercase tracking-wider text-main'>
      Error 404
    </p>
    <h1 className='mb-2 mt-2 text-[25px] font-semibold text-[#17142b]'>
      We can&apos;t find that page
    </h1>
    <p className='mb-6 text-sm leading-relaxed text-[#6b6880]'>
      The page may have moved, or the link may be wrong. Go back to your
      dashboard to keep working.
    </p>
    <Link
      href='/dashboard'
      className='flex w-full items-center justify-center rounded-[10px] bg-main px-3 py-3.5 text-[15px] font-semibold text-white transition hover:bg-mainHover'
    >
      Go to dashboard
    </Link>
  </AuthLayout>
);

export default NotFound;
