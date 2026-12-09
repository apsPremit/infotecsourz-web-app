'use client';
import { useAuth } from '@/context/AuthProvider';
import PlansView from './PlansView';

// Show the free-trial card only to users who can still claim a trial.
// While the user is loading, keep it visible so the page does not jump.
const PlansContent = () => {
  const { userData } = useAuth();
  const canTrial = userData ? userData.able_free_trial === true : true;
  return <PlansView canTrial={canTrial} />;
};

export default PlansContent;
