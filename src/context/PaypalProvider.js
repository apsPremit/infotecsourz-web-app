'use client';
import { PayPalScriptProvider } from '@paypal/react-paypal-js';
import config from '@/config';

const initialOptions = {
  clientId: config.paypal_client_id,
  currency: 'USD',
  intent: 'capture',
};

export const PaypalProvider = ({ children }) => {
  return (
    <PayPalScriptProvider options={initialOptions}>
      {children}
    </PayPalScriptProvider>
  );
};
