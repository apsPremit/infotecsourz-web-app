import config from '@/config';
import { useAuth } from '@/context/AuthProvider';
import useUpdateSession from '@/hook/useUpdateSession';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

const OrderConfirmButton = ({ agree, setAgree, orderDetails }) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { updateSession } = useUpdateSession();
  const session = useSession();
  const user = session?.data?.user;
  const confirmOrder = async (data) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${config.api_base_url}/orders/create-order`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify(data),
        }
      );
      const result = await response.json();
      if (result.success) {
        updateSession(result.data);
      }
      setLoading(false);
      if (!result.success) {
        throw new Error(result.message);
      }

      router.push(
        `/order_success?orderId=${result?.data?.id}&&message=order placed successfully`
      );
    } catch (error) {
      setLoading(false);
      toast.error(error.message);
      console.log('order error', error);
    }
  };
  return (
    <div>
      <label
        htmlFor='agree_terms'
        className='my-4 flex cursor-pointer items-start gap-x-3'
      >
        <input
          onChange={() => setAgree(!agree)}
          id='agree_terms'
          checked={agree}
          type='checkbox'
          className='mt-1 h-4 w-4 accent-main'
        />
        <p className='text-sm'>
          I accept{' '}
          <Link
            target='_blank'
            href='https://www.infotecsourz.com/terms-and-conditions/'
            className='text-main hover:underline'
          >
            Terms
          </Link>
          <span className='px-2'>&</span>
          <Link
            target='_blank'
            className='text-main hover:underline me-3'
            href=' https://www.infotecsourz.com/privacy-policy/'
          >
            Privacy Policy
          </Link>
        </p>
      </label>
      <button
        disabled={!agree || loading}
        onClick={() => confirmOrder(orderDetails)}
        className='w-full cursor-pointer rounded-lg bg-main py-3 text-center text-base font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-gray-300'
      >
        {loading ? 'Processing...' : 'Confirm order'}
      </button>
      <Toaster />
    </div>
  );
};

export default OrderConfirmButton;
