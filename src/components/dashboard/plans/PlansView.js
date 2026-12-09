import Link from 'next/link';
import { BsArrowRight, BsCheck2, BsGift, BsGrid } from 'react-icons/bs';

const steps = [
  ['1', 'Pick a plan', 'Start with the free trial or choose a package.'],
  ['2', 'Upload your photos', 'Tell us what you need done on each photo.'],
  [
    '3',
    'Get edits back',
    'Download your retouched photos when they are ready.',
  ],
];

const trialPoints = ['3 free credits', 'Valid for 14 days', 'No credit card'];

const PlansView = ({ canTrial = true }) => (
  <div className='mx-auto mb-[120px] w-full max-w-5xl'>
    <div className='mb-8 mt-3 text-center'>
      <h1 className='text-3xl font-bold'>Welcome to Infotecsourz</h1>
      <p className='mt-2 text-sm text-gray-500'>
        Choose how you want to get started with photo retouching.
      </p>
    </div>

    <div
      className={`grid gap-5 ${canTrial ? 'lg:grid-cols-2' : 'mx-auto max-w-xl'}`}
    >
      {canTrial && (
        <div className='relative flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-[#2a0f9e] via-main to-[#7a4dff] p-8 text-white'>
          <span className='pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10' />
          <span className='relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl'>
            <BsGift />
          </span>
          <h2 className='relative text-xl font-semibold'>Start free trial</h2>
          <p className='relative mt-2 text-sm leading-relaxed text-white/85'>
            Enjoy 3 free credits on us to try our photo retouching. Your trial
            is valid for 14 days.
          </p>
          <ul className='relative mt-5 space-y-2 text-sm'>
            {trialPoints.map((point) => (
              <li key={point} className='flex items-center gap-2'>
                <BsCheck2 className='text-lg' /> {point}
              </li>
            ))}
          </ul>
          <Link
            href='/dashboard/pricing'
            className='relative mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-main transition hover:bg-[#f1edff]'
          >
            Get free trial <BsArrowRight />
          </Link>
        </div>
      )}

      <div className='flex flex-col rounded-2xl border border-shadow bg-white p-8'>
        <span className='mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f1edff] text-2xl text-main'>
          <BsGrid />
        </span>
        <h2 className='text-xl font-semibold'>See all packages</h2>
        <p className='mt-2 text-sm leading-relaxed text-gray-500'>
          Explore our complete range of packages and pick the one that fits your
          photos and your volume.
        </p>
        <div className='flex-1' />
        <Link
          href='/dashboard/pricing'
          className='mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-main px-4 py-3 text-sm font-semibold text-white transition hover:bg-mainHover'
        >
          See all packages <BsArrowRight />
        </Link>
      </div>
    </div>

    <div className='mt-10 rounded-2xl border border-shadow bg-white p-6'>
      <h3 className='mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500'>
        How it works
      </h3>
      <ol className='grid gap-5 sm:grid-cols-3'>
        {steps.map(([n, title, text]) => (
          <li key={n} className='flex gap-3'>
            <span className='flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#f1edff] text-sm font-semibold text-main'>
              {n}
            </span>
            <span>
              <span className='block font-medium'>{title}</span>
              <span className='block text-sm text-gray-500'>{text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  </div>
);

export default PlansView;
