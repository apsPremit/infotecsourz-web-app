import React, { useContext } from 'react';
import { SketchPicker } from 'react-color';
import { BsGrid, BsImage, BsPalette, BsSquare } from 'react-icons/bs';
import { StateContext } from '@/context/StateProvider';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';
import { useOrderPricing } from '@/components/newOrder/useOrderPricing';

const backgroundOptions = [
  {
    value: 'white',
    title: 'Pure white',
    Icon: BsSquare,
    description: 'Required for Amazon main images. Clean and classic.',
    badge: 'Most popular',
    priceKey: 'background',
  },
  {
    value: 'transparent',
    title: 'Transparent',
    Icon: BsGrid,
    description: 'Place the product on any design later. Needs PNG or PSD.',
    priceKey: 'background',
  },
  {
    value: 'original',
    title: 'Keep original',
    Icon: BsImage,
    description: 'Leave the background as it is.',
  },
  {
    value: 'custom',
    title: 'Custom color',
    Icon: BsPalette,
    description: 'Match your brand color.',
    priceKey: 'background',
  },
];

const BackgroundSlide = () => {
  const {
    backgroundColor,
    setBackgroundColor,
    customBackground,
    setCustomBackground,
    photoRequirements,
  } = useContext(StateContext);
  const { priceOf } = useOrderPricing();

  const handleColorChange = (color) => {
    setCustomBackground(color?.hex);
  };

  return (
    <div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {backgroundOptions.map((item) => (
          <OptionCard
            key={item.value}
            selected={item.value === backgroundColor}
            onClick={() => setBackgroundColor(item.value)}
            Icon={item.Icon}
            title={item.title}
            description={item.description}
            badge={item.badge}
            price={priceOf(item.priceKey)}
          />
        ))}
      </div>

      {backgroundColor === 'custom' && (
        <div className='mt-5'>
          <p className='mb-2 text-sm font-semibold'>Your color</p>
          <SketchPicker
            className='sketch-picker'
            onChange={handleColorChange}
            color={customBackground || '#ffffff'}
          />
        </div>
      )}

      {photoRequirements.platforms.includes('amazon') &&
        backgroundColor &&
        backgroundColor !== 'white' && (
          <TipBox>
            <b>Selling on Amazon?</b> Your main image needs a pure white
            background.
          </TipBox>
        )}
    </div>
  );
};

export default BackgroundSlide;
