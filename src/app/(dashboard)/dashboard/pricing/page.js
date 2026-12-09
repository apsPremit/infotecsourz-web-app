import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import PricingPage from '@/components/dashboard/package/PicingPage/PricingPage';
import config from '@/config';
import { getServerSession } from 'next-auth';

export const metadata = {
  title: 'Billing Info | Infotecsourz',
  description: 'Photo Retouching App',
};

const fetchPlans = async (token) => {
  try {
    const res = await fetch(`${config.api_base_url}/plans`, {
      next: { revalidate: 60 * 5 },
      headers: {
        Authorization: `Bearer ${token}`,
        source: 'web',
      },
    });
    if (!res.ok) {
      throw new Error(res.statusText);
    }
    const result = await res.json();
    return result.data;
  } catch (error) {
    throw new Error(error.message || 'something went wrong');
  }
};

const Pricing = async () => {
  const session = await getServerSession(authOptions);

  const plans = await fetchPlans(session?.user?.accessToken);
  return (
    <div>
      <div className='mb-8 mt-5 text-center'>
        <h1 className='text-3xl font-bold'>Choose your plan</h1>
        <p className='mt-2 text-sm text-gray-500'>
          Pick the plan that fits your photos. You can change it any time.
        </p>
      </div>
      {/* <h1>{error.message}</h1> */}
      <PricingPage plans={plans} />
    </div>
  );
};

export default Pricing;
