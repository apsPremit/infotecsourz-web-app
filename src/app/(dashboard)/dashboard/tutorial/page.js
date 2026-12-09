import config from '@/config';
import Link from 'next/link';
import React from 'react';

const steps = [
  {
    title: 'Pick a plan',
    text: 'Choose a package you like, or start the free trial. Then go to the dashboard and press Create new order.',
  },
  {
    title: 'Choose the photo type',
    text: 'Select Product, Model, Real estate or Car photos, whichever you need edited.',
  },
  {
    title: 'Choose your services',
    text: 'Pick what you need done to your photos.',
    tags: [
      'Resize and cropping',
      'Background removal',
      'Color correction',
      'Blemish and spot removal',
      'Jewelry retouching',
      'Accessory addition and more',
    ],
  },
  {
    title: 'Add your options',
    text: 'Review your order details and add any extra options or instructions.',
  },
  {
    title: 'Upload your photos',
    text: 'Add the photos you want edited, or import them from a link.',
  },
  {
    title: 'Select turn around time',
    text: 'Choose how fast you need your photos back.',
  },
  {
    title: 'Review and place the order',
    text: 'Check everything, then press Confirm order to send your request.',
  },
  {
    title: 'Follow your order',
    text: 'You get updates as the Infotecsourz team works on it. Download your photos from the dashboard when it is delivered.',
  },
];

const page = () => {
  return (
    <div className='mx-auto max-w-3xl pb-10'>
      <div className='rounded-xl bg-gradient-to-r from-[#3a14c9] to-[#7551ff] p-6 text-white md:p-8'>
        <h1 className='text-2xl font-bold md:text-3xl'>
          How to place an order
        </h1>
        <p className='mt-2 text-sm text-white/80'>
          Eight short steps, from choosing a plan to downloading your photos.
        </p>
        <Link
          href='/dashboard/new_order'
          className='mt-5 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-main hover:bg-gray-100'
        >
          Create new order
        </Link>
      </div>

      {config.tutorial_link && (
        <div className='mt-5 overflow-hidden rounded-xl bg-white p-3'>
          <div className='aspect-video w-full'>
            <iframe
              className='h-full w-full rounded-lg'
              src={config.tutorial_link}
              title='Tutorial video'
              frameBorder='0'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
              referrerPolicy='strict-origin-when-cross-origin'
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      <ol className='mt-5 grid gap-3'>
        {steps.map((step, index) => (
          <li key={step.title} className='flex gap-4 rounded-xl bg-white p-5'>
            <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1edff] text-sm font-bold text-main'>
              {index + 1}
            </span>
            <div>
              <h2 className='font-semibold'>{step.title}</h2>
              <p className='mt-1 text-sm text-gray-600'>{step.text}</p>
              {step.tags && (
                <div className='mt-3 flex flex-wrap gap-1.5'>
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className='rounded-full bg-gray-100 px-2.5 py-0.5 text-xs'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

      <p className='mt-6 text-center text-sm text-gray-500'>
        Questions? Email{' '}
        <span className='text-main'>contact@infotecsourz.com</span> or{' '}
        <Link href='/dashboard/support' className='font-semibold text-main'>
          contact support
        </Link>
        .
      </p>
    </div>
  );
};

export default page;
