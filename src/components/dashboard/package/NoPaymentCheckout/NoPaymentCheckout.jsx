'use client';
import React, { useContext, useState } from 'react';
import Link from 'next/link';
import { Toaster } from 'react-hot-toast';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { StateContext } from '@/context/StateProvider';
import randomGenerator from '@/utils/functions/randomGenerator';
import config from '@/config';
import PlanSummary from '@/components/dashboard/ui/PlanSummary';
import useUpdateSession from '@/hook/useUpdateSession';

const NoPaymentCheckout = ({ plan, user }) => {
  const [isProcessing, setProcessing] = useState(false);
  const [isTermsAgreed, setIsTermsAgreed] = useState(false);
  const { taxRate } = useContext(StateContext);
  const router = useRouter();
  const params = useSearchParams();
  const { updateSession } = useUpdateSession();
  const [paymentMethod, setPaymentMethod] = useState('paypal / credit card');
  const { plan_name, price, credit, validity, type } = plan || {};
  // console.log("ifo", packageInfo);

  let subTotal = price;
  let taxTotal = (price / 100) * taxRate;
  let grandTotal = subTotal + taxTotal;

  let billProperties = [
    { title: 'Package Name', value: plan_name },
    {
      title: 'Validity',
      value: type === 'pay-as-go' ? 'unlimited' : validity + ' days',
    },
    { title: 'Credit', value: type === 'pay-as-go' ? 'unlimited' : credit },
    { title: 'Package Price', value: '$' + price },
    { title: 'Subtotal', value: '$' + price },
    { title: 'Tax', value: '$' + taxTotal.toFixed(2) },
    { title: 'Total', value: '$' + grandTotal.toFixed(2) },
  ];
  // const generatedId = generateOrderId();
  const confirmSubscribe = async () => {
    try {
      setProcessing(true);
      const response = await fetch(
        `${config.api_base_url}/subscriptions/create-subscription-no-payment`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({ plan_id: plan.id, user_id: user.userId }),
        }
      );
      const result = await response.json();
      if (result.success) {
        await updateSession(result.data);
        router.refresh();
        router.replace('/subscription-success');
      }
      return;
    } catch (error) {
      setProcessing(false);
      return console.log(error);
    }
  };

  return (
    <>
      <PlanSummary
        rows={billProperties}
        totalLabel={`$${grandTotal.toFixed(2)}`}
        buttonLabel={isProcessing ? 'Processing...' : 'Subscribe'}
        disabled={!isTermsAgreed || isProcessing}
        onConfirm={confirmSubscribe}
        agreed={isTermsAgreed}
        onAgreeChange={() => setIsTermsAgreed(!isTermsAgreed)}
      />
      <Toaster />
    </>
  );
};

export default NoPaymentCheckout;
