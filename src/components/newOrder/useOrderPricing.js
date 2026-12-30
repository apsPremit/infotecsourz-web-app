'use client';
import { useContext } from 'react';
import { StateContext } from '@/context/StateProvider';
import { useAuth } from '@/context/AuthProvider';
import { getPrice } from '@/utils/order/orderPricing';

// Per-photo prices are only shown to pay-as-you-go customers.
// Customers on a plan pay with credits (1 credit per photo).
export const useOrderPricing = () => {
  const { photoType } = useContext(StateContext);
  const { userData } = useAuth();
  const isPayAsGo = userData?.subscription?.plan_type === 'pay-as-go';
  // price of an extra or service; undefined hides it on plan customers' cards
  const priceOf = (key) => (isPayAsGo ? getPrice(photoType, key) : undefined);
  return { isPayAsGo, priceOf };
};
