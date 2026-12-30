'use client';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { ORDER_CATALOG, TURNAROUND_PRICES } from '@/config/orderCatalog';
import { getExtras, getPriceList } from '@/utils/order/orderPricing';

const nameOf = ({ title, summaryTitle, priceListTitle }) =>
  priceListTitle || summaryTitle || title;
const toRows = (items) =>
  items.map((item) => [nameOf(item), item.price, item.unit]);

// "File naming, PSD format and resizing"
const toSentence = (extras) => {
  const names = extras.map(nameOf).map((name, index) =>
    // keep capitals at the start and in names such as PSD
    index === 0 || /^[A-Z]{2}/.test(name)
      ? name
      : name[0].toLowerCase() + name.slice(1)
  );
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
};

// Pay-as-you-go prices of a photo type. Real estate and car orders pay the
// product price for the extras, so a note replaces those rows.
const toGroup = (photoType) => {
  const extras = getExtras(photoType);
  const services = toRows(getPriceList(photoType));
  const { title } = ORDER_CATALOG[photoType];
  const sameAsProduct =
    photoType !== 'product' &&
    extras.length > 1 &&
    extras.every(
      ({ key, price }) => price === ORDER_CATALOG.product.extras[key]?.price
    );
  return sameAsProduct
    ? {
        title,
        rows: services,
        note: `${toSentence(extras)} cost the same as for product photos.`,
      }
    : { title, rows: [...toRows(extras), ...services] };
};

const GROUPS = [
  ...Object.keys(ORDER_CATALOG).map(toGroup),
  {
    title: 'Turn around time',
    rows: Object.entries(TURNAROUND_PRICES).map(([hours, price]) => [
      `${hours} hours`,
      price,
    ]),
  },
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
