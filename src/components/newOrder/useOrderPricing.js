'use client';
import { useSelector } from 'react-redux';
import {
  selectOrder,
  selectPhotoTotalCost,
  selectStagingCost,
} from '@/redux/orderSelectors';
import { useAuth } from '@/context/AuthProvider';
import { getPrice } from '@/utils/order/orderPricing';

// Per-photo prices are only shown to pay-as-you-go customers.
// Customers on a plan pay with credits (1 credit per photo).
export const useOrderPricing = () => {
  const { photoType } = useSelector(selectOrder);
  const photoTotalCost = useSelector(selectPhotoTotalCost);
  const stagingCost = useSelector(selectStagingCost);
  const { userData } = useAuth();
  const isPayAsGo = userData?.subscription?.plan_type === 'pay-as-go';
  // price of an extra or service; undefined hides it on plan customers' cards
  const priceOf = (key) => (isPayAsGo ? getPrice(photoType, key) : undefined);
  const perPhotoCost = isPayAsGo ? photoTotalCost : 0;
  // PayPal refuses a $0 payment, so something in the order has to cost money
  const needsPaidOption = isPayAsGo && photoTotalCost + stagingCost === 0;
  return { isPayAsGo, priceOf, perPhotoCost, needsPaidOption };
};
