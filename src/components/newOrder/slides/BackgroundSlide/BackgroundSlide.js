import React from 'react';
import { SketchPicker } from 'react-color';
import { BACKGROUNDS } from '@/config/orderCatalog';
import { useDispatch, useSelector } from 'react-redux';
import {
  setBackgroundColor,
  setCustomBackground,
} from '@/redux/features/orderSlice';
import { selectOrder, selectPhotoRequirements } from '@/redux/orderSelectors';
import { ORDER_ICONS } from '@/components/newOrder/orderIcons';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';
import { useOrderPricing } from '@/components/newOrder/useOrderPricing';

const BackgroundSlide = () => {
  const dispatch = useDispatch();
  const { backgroundColor, customBackground } = useSelector(selectOrder);
  const photoRequirements = useSelector(selectPhotoRequirements);
  const { priceOf } = useOrderPricing();

  const handleColorChange = (color) => {
    dispatch(setCustomBackground(color?.hex));
  };

  return (
    <div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {BACKGROUNDS.map((item) => (
          <OptionCard
            key={item.key}
            selected={item.key === backgroundColor}
            onClick={() => dispatch(setBackgroundColor(item.key))}
            Icon={ORDER_ICONS[item.icon]}
            title={item.title}
            description={item.description}
            badge={item.badge}
            price={priceOf(item.extra)}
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
