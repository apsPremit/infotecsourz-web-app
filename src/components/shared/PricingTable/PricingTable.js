'use client';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { CAR_SERVICES } from '@/utils/functions/carServices';
import { REAL_ESTATE_SERVICES } from '@/utils/functions/realEstateServices';

// Pay-as-you-go prices. Keep the product, model and turn around prices the
// same as in StateProvider, which works out what the customer is charged.
const PRODUCT_PRICES = [
  ['File naming', 0.3],
  ['PSD format', 0.5],
  ['Resizing', 0.2],
  ['Background', 0.25],
  ['Masking', 0.3],
  ['Clipping', 0.29],
  ['Shadow', 0.4],
  ['Reflection', 0.5],
  ['Ghost mannequin', 0.45],
  ['Color correction', 0.29],
  ['Color variant', 0.5],
  ['Product retouching', 0.6],
];
const MODEL_PRICES = [
  ['File naming', 0.45],
  ['PSD format', 0.5],
  ['Resizing', 0.25],
  ['Background', 0.25],
  ['Masking', 0.5],
  ['Clipping', 0.39],
  ['Pimples remove', 0.3],
  ['Wrinkles remove', 0.4],
  ['Teeth retouching', 0.25],
  ['Hair fixing', 0.4],
  ['Beauty makeup', 0.8],
  ['Red eye fixing', 0.4],
  ['Cloth fixing', 0.3],
  ['Body shaping', 0.4],
];
const TURN_AROUND_PRICES = [
  ['12 hours', 1],
  ['24 hours', 0.8],
  ['48 hours', 0.5],
  ['72 hours', 0],
];
const toRows = (services) =>
  services.map(({ title, price, unit }) => [title, price, unit]);

const GROUPS = [
  { title: 'Product photos', rows: PRODUCT_PRICES },
  { title: 'Model photos', rows: MODEL_PRICES },
  {
    title: 'Real estate photos',
    rows: toRows(REAL_ESTATE_SERVICES),
    note: 'File naming, PSD format and resizing cost the same as for product photos.',
  },
  {
    title: 'Car photos',
    rows: toRows(CAR_SERVICES),
    note: 'File naming, PSD format, resizing and background cost the same as for product photos.',
  },
  { title: 'Turn around time', rows: TURN_AROUND_PRICES },
];

const PricingTable = ({ isShowPricingModal = false, setShowPricingModal }) => {
  const closeModal = () => setShowPricingModal(false);

  return (
    <Transition appear show={isShowPricingModal} as={Fragment}>
      <Dialog as='div' className='relative z-50' onClose={closeModal}>
        <Transition.Child
          as={Fragment}
          enter='ease-out duration-300'
          enterFrom='opacity-0'
          enterTo='opacity-100'
          leave='ease-in duration-200'
          leaveFrom='opacity-100'
          leaveTo='opacity-0'
        >
          <div className='fixed inset-0 bg-black/25' />
        </Transition.Child>

        <div className='fixed inset-0 overflow-y-auto'>
          <div className='flex min-h-full items-center justify-center p-4'>
            <Transition.Child
              as={Fragment}
              enter='ease-out duration-300'
              enterFrom='opacity-0 scale-95'
              enterTo='opacity-100 scale-100'
              leave='ease-in duration-200'
              leaveFrom='opacity-100 scale-100'
              leaveTo='opacity-0 scale-95'
            >
              <Dialog.Panel className='w-full max-w-5xl rounded-2xl bg-white p-6 text-left shadow-xl'>
                <Dialog.Title as='h3' className='text-xl font-bold'>
                  Pay as you go prices
                </Dialog.Title>
                <p className='mb-5 mt-1 text-sm text-gray-500'>
                  Prices are per photo unless it says per room. You only pay for
                  what you pick.
                </p>
                <div className='grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3'>
                  {GROUPS.map(({ title, rows, note }) => (
                    <div key={title}>
                      <h4 className='mb-2 font-semibold'>{title}</h4>
                      <ul className='text-sm'>
                        {rows.map(([label, price, unit]) => (
                          <li
                            key={label}
                            className='flex justify-between gap-3 border-b border-gray-100 py-1.5'
                          >
                            <span className='text-gray-600'>{label}</span>
                            <span className='whitespace-nowrap font-semibold'>
                              ${price.toFixed(2)}
                              {unit === 'room' && ' / room'}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {note && (
                        <p className='mt-2 text-xs text-gray-500'>{note}</p>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  type='button'
                  className='mt-6 rounded-lg bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-mainHover'
                  onClick={closeModal}
                >
                  Got it, thanks!
                </button>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default PricingTable;
