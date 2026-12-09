'use client';
import { useContext } from 'react';
import { StateContext } from '@/context/StateProvider';
import { useAuth } from '@/context/AuthProvider';

// Per-photo prices are only shown to pay-as-you-go customers.
// Customers on a plan pay with credits (1 credit per photo).
export const useOrderPricing = () => {
  const { costOptions } = useContext(StateContext);
  const { userData } = useAuth();
  const isPayAsGo = userData?.subscription?.plan_type === 'pay-as-go';
  // price for a cost key; undefined hides the price on plan customers' cards
  const priceOf = (costKey) =>
    isPayAsGo ? (costOptions?.[costKey] ?? 0) : undefined;
  return { isPayAsGo, priceOf };
};
