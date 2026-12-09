'use client';
import React, { useMemo, useState } from 'react';
import { Disclosure } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/20/solid';
import Link from 'next/link';

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'start', label: 'Getting started' },
  { key: 'orders', label: 'Orders' },
  { key: 'billing', label: 'Plans & billing' },
  { key: 'files', label: 'Files & delivery' },
  { key: 'revisions', label: 'Revisions' },
];

const TOPICS = [
  {
    key: 'start',
    title: 'Create your first order',
    text: 'Step by step, from photo type to upload.',
    tone: 'bg-[#f1edff] text-main',
    mark: '✦',
  },
  {
    key: 'orders',
    title: 'Turn around and status',
    text: 'How long orders take and what each status means.',
    tone: 'bg-orange-50 text-orange-600',
    mark: '◷',
  },
  {
    key: 'revisions',
    title: 'Request a revision',
    text: 'Ask for changes on a delivered order.',
    tone: 'bg-pink-50 text-pink-600',
    mark: '↺',
  },
];

// `search` is plain text used for the search box, since answers can hold links.
const FAQS_LIST = [
  {
    cat: 'start',
    title: 'How do I create an order?',
    search:
      'Choose a plan, open Create Order and follow the steps. Upload your photos, add instructions and confirm.',
    description: (
      <>
        Choose a plan, then open <b>Create Order</b> and follow the steps: photo
        type, order name, file format, background, where it sells, crop and
        final touches. After that, upload your photos, add your instructions and
        confirm the order.
      </>
    ),
  },
  {
    cat: 'start',
    title: 'What services do you offer?',
    search:
      'e-commerce product photo editing model photo retouching clipping path color correction',
    description: (
      <>
        We offer all types of e-commerce product photo editing and model photo
        retouching services. For example, cloth photos, retouched products, food
        items, apparel models, cosmetics, machinery/parts, jewelry, farming
        equipment, background removal,{' '}
        <a
          href='https://www.infotecsourz.com/blog/what-is-clipping-path-service/'
          className='text-main'
        >
          clipping path
        </a>
        , color correction and more.
      </>
    ),
  },
  {
    cat: 'start',
    title: 'What photo types can I order?',
    search: 'product model real estate car photo types',
    description:
      'Product photos, model photos, real estate photos and car photos. The type you choose decides which retouching services you see. For a mixed batch, create one order per type.',
  },
  {
    cat: 'start',
    title: 'Do you offer a free trial?',
    search: 'free trial credits no credit card',
    description:
      'We have 3 free trial credits. You can try our service for free. No credit card required!',
  },
  {
    cat: 'orders',
    title: 'How long will the photo editing take?',
    search: 'turnaround time hours 12-72',
    description:
      'The normal turnaround time is 12-72 hours. Depending on your subscription package, we encourage you to contact us directly for faster turnaround.',
  },
  {
    cat: 'orders',
    title: 'What do the order statuses mean?',
    search: 'pending processing delivered in revision denied status',
    description:
      'Pending means we received your order. In progress means our editors are working on it. Delivered means your files are ready to download. In revision means a revision request is being handled. If an order shows Denied, contact support with your order number.',
  },
  {
    cat: 'orders',
    title: 'How can I get help with an order?',
    search: 'support customer support 24/7 ticket',
    description: (
      <>
        Yes, we provide 24/7 customer support. Create a ticket on the{' '}
        <Link href='/dashboard/support' className='text-main'>
          support
        </Link>{' '}
        page and include your order number so we can find your order quickly.
      </>
    ),
  },
  {
    cat: 'billing',
    title: 'How much do you charge for photo editing?',
    search: 'price pricing monthly yearly packages cost',
    description: (
      <>
        We offer many monthly and yearly packages. To get more information about
        pricing, please visit our{' '}
        <Link href='/dashboard/pricing' className='text-main'>
          pricing
        </Link>{' '}
        page.
      </>
    ),
  },
  {
    cat: 'billing',
    title: 'How do credits work?',
    search: 'credit credits photo uses one remaining',
    description:
      'Each photo uses 1 credit. Your plan sets how many credits you get. You can see the credits you have left on your dashboard.',
  },
  {
    cat: 'billing',
    title: 'How do I pay?',
    search: 'pay payment invoice later',
    description:
      'We work now, you can pay later. We will send you an invoice at the end of every project.',
  },
  {
    cat: 'files',
    title: 'How can I share my photos?',
    search: 'upload share photos link google drive dropbox wetransfer',
    description: (
      <>
        You can upload your files to our secured server from the upload step, or
        attach a link to your files (for example Google Drive, Dropbox or
        WeTransfer). For more info, visit our{' '}
        <Link href='/dashboard/support' className='text-main'>
          support
        </Link>{' '}
        page.
      </>
    ),
  },
  {
    cat: 'files',
    title: 'Which file types can I upload?',
    search: 'file types formats jpg png tiff psd raw heic',
    description:
      'JPG, PNG, TIFF, PSD, HEIC, WebP and many camera RAW formats such as CR2, NEF and ARW.',
  },
  {
    cat: 'files',
    title: 'How do I download my finished photos?',
    search: 'download delivered files dashboard',
    description:
      'When an order is delivered, use the Download button next to it in Recent orders on your dashboard.',
  },
  {
    cat: 'revisions',
    title: 'Do you offer revisions?',
    search: 'revision free of cost',
    description: "You will get revisions for each photo. It's free of cost.",
  },
  {
    cat: 'revisions',
    title: 'How do I ask for a revision?',
    search: 'request revision delivered order',
    description:
      'On your dashboard, find the delivered order and click Request revision. Describe what you want changed and send it to us.',
  },
];

const FAQS = () => {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS_LIST.filter(
      (faq) =>
        (category === 'all' || faq.cat === category) &&
        (!q || `${faq.title} ${faq.search}`.toLowerCase().includes(q))
    );
  }, [category, query]);

  return (
    <div className='lg:px-10'>
      <div className='rounded-2xl bg-gradient-to-r from-main to-[#7a4dff] p-7 text-white'>
        <h2 className='text-2xl font-bold'>How can we help you?</h2>
        <p className='mt-1 text-sm opacity-90'>
          Search the questions below or pick a topic.
        </p>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Search for an answer, for example credits or revision'
          aria-label='Search questions'
          className='mt-4 w-full max-w-lg rounded-xl border-0 px-4 py-3 text-sm text-black outline-none'
        />
      </div>

      <div className='mt-5 grid grid-cols-1 gap-4 md:grid-cols-3'>
        {TOPICS.map((topic) => (
          <button
            key={topic.key}
            onClick={() => setCategory(topic.key)}
            className='flex items-start gap-3 rounded-xl border border-shadow bg-white p-4 text-left transition hover:border-[#b9a8f7]'
          >
            <span
              className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl text-lg ${topic.tone}`}
            >
              {topic.mark}
            </span>
            <span>
              <b className='block text-sm'>{topic.title}</b>
              <small className='text-xs leading-relaxed text-gray-500'>
                {topic.text}
              </small>
            </span>
          </button>
        ))}
      </div>

      <div className='my-5 flex flex-wrap gap-2'>
        {CATEGORIES.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setCategory(key)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
              category === key
                ? 'border-main bg-main text-white'
                : 'border-shadow bg-white text-gray-700 hover:border-[#b9a8f7]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className='grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]'>
        <div className='space-y-3'>
          {visible.map((faq) => (
            <Disclosure key={faq.title}>
              {({ open }) => (
                <div className='rounded-xl border border-shadow bg-white px-5'>
                  <Disclosure.Button className='flex w-full items-center justify-between py-4 text-left focus:outline-none focus-visible:ring'>
                    <span className='font-semibold'>{faq.title}</span>
                    <ChevronUpIcon
                      className={`${
                        open ? '' : 'rotate-180'
                      } h-5 w-5 flex-none text-main transition`}
                    />
                  </Disclosure.Button>
                  <Disclosure.Panel className='pb-4 text-sm leading-relaxed text-gray-500'>
                    {faq.description}
                  </Disclosure.Panel>
                </div>
              )}
            </Disclosure>
          ))}
          {visible.length === 0 && (
            <div className='rounded-xl border border-shadow bg-white p-8 text-center text-sm text-gray-500'>
              No questions match your search.{' '}
              <Link
                href='/dashboard/support'
                className='font-semibold text-main'
              >
                Ask our team
              </Link>
            </div>
          )}
        </div>

        <aside className='grid gap-4'>
          <div className='rounded-xl border border-shadow bg-white p-5'>
            <h3 className='font-semibold'>Still need help?</h3>
            <p className='mb-4 mt-2 text-sm text-gray-500'>
              Create a ticket and our team will reply by email.
            </p>
            <Link
              href='/dashboard/support'
              className='block rounded-lg bg-main px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-mainHover'
            >
              Contact support
            </Link>
          </div>
          <div className='rounded-xl border border-shadow bg-white p-5'>
            <h3 className='font-semibold'>Quick links</h3>
            <div className='mt-3 grid gap-2 text-sm font-semibold text-main'>
              <Link href='/dashboard/pricing'>See plans and prices</Link>
              <Link href='/dashboard/my-billing'>Plan and payments</Link>
              <Link href='/dashboard/tutorial'>Watch the order tutorial</Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default FAQS;
