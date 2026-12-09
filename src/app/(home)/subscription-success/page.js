import SuccessCard from '@/components/shared/SuccessCard';

export const metadata = {
  title: 'Subscription Success | Infotecsourz',
  description: 'Photo Retouching App',
};

const SubscriptionSuccess = () => (
  <SuccessCard
    title='You are subscribed'
    text='Your plan is active and all its features are unlocked.'
  />
);

export default SubscriptionSuccess;
