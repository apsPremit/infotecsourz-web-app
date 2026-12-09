import SuccessCard from '@/components/shared/SuccessCard';

export const metadata = {
  title: 'Credits Added | Infotecsourz',
  description: 'Photo Retouching App',
};

const page = ({ searchParams }) => {
  const credit = searchParams.credit;
  return (
    <SuccessCard
      title='Credits added'
      text={
        credit
          ? `You bought ${credit} credits. They are ready to use.`
          : 'Your credits are ready to use.'
      }
    />
  );
};

export default page;
