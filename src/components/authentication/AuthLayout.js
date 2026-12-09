import Image from 'next/image';
import logoFull from '@/assets/images/logo-full.png';
import logoMark from '@/assets/images/logo-mark.png';

const perks = [
  'Edits for e-commerce, real estate and cars',
  'Turnaround from 12 to 72 hours',
  'Free revisions on delivered photos',
];

export default function AuthLayout({ children }) {
  return (
    <div className='grid min-h-screen bg-white lg:grid-cols-[5fr_6fr]'>
      <aside className='relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2a0f9e] via-main to-[#7a4dff] p-12 text-white lg:flex xl:p-14'>
        <span className='pointer-events-none absolute -right-36 -top-28 h-[420px] w-[420px] rounded-full bg-white/[0.07]' />
        <span className='pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-white/[0.07]' />
        <Image
          src={logoMark}
          alt=''
          aria-hidden='true'
          className='pointer-events-none absolute -bottom-10 -right-16 h-[380px] w-auto opacity-[0.08] brightness-0 invert'
        />

        <Image
          src={logoFull}
          alt='Infotecsourz'
          priority
          className='relative h-9 w-auto self-start brightness-0 invert'
        />

        <div className='relative'>
          <h2 className='mb-3.5 text-3xl font-semibold leading-tight'>
            Photo retouching,
            <br />
            done by a real studio.
          </h2>
          <p className='max-w-sm text-[15px] leading-relaxed text-white/85'>
            Upload your photos, pick a service, and get clean, consistent edits
            back on time.
          </p>
          <ul className='mt-7 space-y-3'>
            {perks.map((perk) => (
              <li key={perk} className='flex items-center gap-3 text-sm'>
                <span className='grid h-[26px] w-[26px] flex-none place-items-center rounded-lg bg-white/15 text-[13px]'>
                  ✓
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <small className='relative text-xs text-white/65'>
          Infotecsourz Photo Retouching
        </small>
      </aside>

      <main className='flex items-center justify-center px-5 py-10'>
        <div className='w-full max-w-[410px]'>
          <Image
            src={logoFull}
            alt='Infotecsourz'
            className='mb-8 h-[34px] w-auto'
          />
          {children}
        </div>
      </main>
    </div>
  );
}
