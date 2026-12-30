'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { resetDashboard } from '@/redux/features/resetDashboard';

// Shows nothing. It is removed when the customer leaves the dashboard, and then
// clears the order, so the next one starts empty.
const DashboardReset = () => {
  const dispatch = useDispatch();

  useEffect(
    () => () => {
      dispatch(resetDashboard());
    },
    [dispatch]
  );

  return null;
};

export default DashboardReset;
