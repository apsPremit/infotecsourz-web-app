import React from 'react';
import { BsCheckLg } from 'react-icons/bs';

// Selectable card used by every step: icon, title, short explanation, price.
const OptionCard = ({
  selected,
  onClick,
  Icon,
  title,
  description,
  price,
  unit = 'photo',
  badge,
  size = 'md',
  disabled = false,
  children,
}) => {
  const large = size === 'lg';
  return (
    <button
      type='button'
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={`relative flex flex-col gap-1.5 rounded-xl border-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        large ? 'p-5' : 'p-4'
      } ${
        selected
          ? 'border-main bg-main/5'
          : 'border-shadow bg-white hover:border-main/40'
      }`}
    >
      {badge && (
        <span className='absolute -top-2.5 left-3 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white'>
          {badge}
        </span>
      )}
      <span
        className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full border ${
          selected ? 'border-main bg-main text-white' : 'border-shadow bg-white'
        }`}
      >
        {selected && <BsCheckLg size={10} />}
      </span>
      {Icon && (
        <span
          className={`mb-1 flex items-center justify-center rounded-xl ${
            large ? 'h-[52px] w-[52px]' : 'h-10 w-10'
          } ${selected ? 'bg-main text-white' : 'bg-dashboard_background text-main'}`}
        >
          <Icon size={large ? 26 : 20} />
        </span>
      )}
      <span className={`font-semibold ${large ? 'text-lg' : 'text-sm'}`}>
        {title}
      </span>
      {description && (
        <span className='text-xs leading-5 text-gray-500'>{description}</span>
      )}
      {children}
      {price !== undefined && price !== null && (
        <span
          className={`mt-auto pt-1 text-xs font-semibold ${
            price === 0 ? 'text-emerald-600' : 'text-main'
          }`}
        >
          {price === 0 ? 'Included' : `+$${price.toFixed(2)} / ${unit}`}
        </span>
      )}
    </button>
  );
};

export default OptionCard;
