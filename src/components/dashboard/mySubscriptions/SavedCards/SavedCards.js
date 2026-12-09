'use client';
import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useSession } from 'next-auth/react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  PayPalScriptProvider,
  usePayPalScriptReducer,
} from '@paypal/react-paypal-js';
import config from '@/config';

const NAMESPACE = 'paypalCards';
const QUERY_KEY = ['payment-methods'];

const BRAND_LABELS = {
  VISA: 'Visa',
  MASTERCARD: 'Mastercard',
  AMEX: 'American Express',
  DISCOVER: 'Discover',
  DINERS: 'Diners Club',
  JCB: 'JCB',
  MAESTRO: 'Maestro',
  ELO: 'Elo',
  CHINA_UNION_PAY: 'UnionPay',
};
const brandLabel = (brand) =>
  BRAND_LABELS[String(brand).toUpperCase()] ||
  String(brand || 'Card').replace(/_/g, ' ');

const fieldStyle = {
  input: { 'font-size': '15px', color: '#111', padding: '10px' },
  '.invalid': { color: '#dc2626' },
};

// The four boxes below are rendered by PayPal inside their own frames, so the
// card number never touches our page or our servers.
const CardForm = ({ api, onDone, onCancel }) => {
  const [{ isResolved, isRejected }] = usePayPalScriptReducer();
  const numberRef = useRef(null);
  const expiryRef = useRef(null);
  const cvvRef = useRef(null);
  const nameRef = useRef(null);
  const fieldsRef = useRef(null);
  const [status, setStatus] = useState('loading');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const paypal = window[NAMESPACE];
    if (!isResolved || !paypal?.CardFields) return;

    const cardFields = paypal.CardFields({
      style: fieldStyle,
      createVaultSetupToken: async () => {
        const res = await api.post('/payment-methods/setup-token');
        return res.data.data.id;
      },
      onApprove: async (data) => {
        try {
          await api.post('/payment-methods', {
            setup_token_id: data.vaultSetupToken,
          });
          toast.success('Card saved');
          onDone();
        } catch (error) {
          toast.error(
            error?.response?.data?.message || 'Could not save the card'
          );
          setSaving(false);
        }
      },
      onError: () => {
        toast.error('The card could not be saved. Check the details.');
        setSaving(false);
      },
    });

    if (!cardFields.isEligible()) {
      setStatus('unavailable');
      return;
    }
    fieldsRef.current = cardFields;
    // eslint-disable-next-line no-undef
    Promise.all([
      cardFields
        .NameField({ placeholder: 'Name on card', style: fieldStyle })
        .render(nameRef.current),
      cardFields
        .NumberField({ placeholder: 'Card number', style: fieldStyle })
        .render(numberRef.current),
      cardFields
        .ExpiryField({ placeholder: 'MM / YY', style: fieldStyle })
        .render(expiryRef.current),
      cardFields
        .CVVField({ placeholder: 'CVV', style: fieldStyle })
        .render(cvvRef.current),
    ])
      .then(() => setStatus('ready'))
      .catch(() => setStatus('unavailable'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isResolved]);

  const submit = async () => {
    if (!fieldsRef.current) return;
    setSaving(true);
    try {
      await fieldsRef.current.submit();
    } catch (error) {
      setSaving(false);
    }
  };

  if (isRejected || status === 'unavailable') {
    return (
      <p className='rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-700'>
        Saving cards is not available right now. Please try again later.
      </p>
    );
  }

  const box = 'h-12 overflow-hidden rounded-lg border border-shadow bg-white';
  return (
    <div className='rounded-xl border border-shadow p-4'>
      {status === 'loading' && (
        <p className='mb-3 text-sm text-gray-500'>
          Loading secure card form...
        </p>
      )}
      <div className='grid gap-3 md:grid-cols-2'>
        <div ref={nameRef} className={`${box} md:col-span-2`} />
        <div ref={numberRef} className={`${box} md:col-span-2`} />
        <div ref={expiryRef} className={box} />
        <div ref={cvvRef} className={box} />
      </div>
      <p className='mt-3 text-xs text-gray-500'>
        Your card details go straight to PayPal. We only keep the card type,
        last 4 digits and expiry date.
      </p>
      <div className='mt-4 flex justify-end gap-3'>
        <button
          onClick={onCancel}
          disabled={saving}
          className='rounded-lg border border-shadow px-4 py-2 text-sm font-semibold hover:bg-gray-50'
        >
          Cancel
        </button>
        <button
          onClick={submit}
          disabled={saving || status !== 'ready'}
          className='rounded-lg bg-main px-5 py-2 text-sm font-semibold text-white hover:bg-mainHover disabled:bg-gray-300'
        >
          {saving ? 'Saving...' : 'Save card'}
        </button>
      </div>
    </div>
  );
};

const SavedCards = () => {
  const session = useSession();
  const token = session?.data?.user?.accessToken;
  const queryClient = useQueryClient();
  const [adding, setAdding] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const api = axios.create({
    baseURL: config.api_base_url,
    headers: { Authorization: `Bearer ${token}` },
  });

  const { data: cards, isLoading } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => api.get('/payment-methods'),
    enabled: !!token,
    select: (res) => res.data.data,
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: QUERY_KEY });

  const makeDefault = async (id) => {
    setBusyId(id);
    try {
      await api.patch(`/payment-methods/${id}/default`);
      await refresh();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Something went wrong');
    }
    setBusyId(null);
  };

  const remove = async (id) => {
    if (!window.confirm('Remove this card?')) return;
    setBusyId(id);
    try {
      await api.delete(`/payment-methods/${id}`);
      toast.success('Card removed');
      await refresh();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || 'Could not remove the card'
      );
    }
    setBusyId(null);
  };

  return (
    <div className='rounded-xl bg-white'>
      <div className='flex flex-wrap items-center justify-between gap-3 px-5 pb-1 pt-5'>
        <div>
          <h2 className='text-lg font-bold'>Payment methods</h2>
          <p className='text-sm text-gray-500'>
            Cards saved for faster checkout.
          </p>
        </div>
        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className='rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover'
          >
            Add card
          </button>
        )}
      </div>

      <div className='p-5'>
        {adding && (
          <div className='mb-4'>
            <PayPalScriptProvider
              options={{
                clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID,
                components: 'card-fields',
                dataNamespace: NAMESPACE,
                currency: 'USD',
              }}
            >
              <CardForm
                api={api}
                onCancel={() => setAdding(false)}
                onDone={() => {
                  setAdding(false);
                  refresh();
                }}
              />
            </PayPalScriptProvider>
          </div>
        )}

        {isLoading ? (
          <p className='py-6 text-center text-sm text-gray-500'>Loading...</p>
        ) : cards?.length > 0 ? (
          <ul className='grid gap-3'>
            {cards.map((card) => (
              <li
                key={card.id}
                className='flex flex-wrap items-center justify-between gap-3 rounded-xl border border-shadow px-4 py-3'
              >
                <div className='flex items-center gap-3'>
                  <span className='flex h-9 w-14 items-center justify-center rounded-md bg-[#f1edff] text-[11px] font-bold uppercase text-main'>
                    {brandLabel(card.brand).split(' ')[0]}
                  </span>
                  <div>
                    <p className='text-sm font-semibold'>
                      {brandLabel(card.brand)} ending {card.last4}
                      {card.is_default && (
                        <span className='ml-2 rounded-full bg-green-50 px-2 py-0.5 text-xs font-semibold text-green-600'>
                          Default
                        </span>
                      )}
                    </p>
                    <p className='text-xs text-gray-500'>
                      {card.expiry ? `Expires ${card.expiry}` : ''}
                    </p>
                  </div>
                </div>
                <div className='flex gap-3 text-sm font-semibold'>
                  {!card.is_default && (
                    <button
                      onClick={() => makeDefault(card.id)}
                      disabled={busyId === card.id}
                      className='text-main hover:underline disabled:opacity-50'
                    >
                      Make default
                    </button>
                  )}
                  <button
                    onClick={() => remove(card.id)}
                    disabled={busyId === card.id}
                    className='text-red-500 hover:underline disabled:opacity-50'
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          !adding && (
            <p className='py-6 text-center text-sm text-gray-500'>
              No saved cards yet. Add one to check out faster.
            </p>
          )
        )}
      </div>
    </div>
  );
};

export default SavedCards;
