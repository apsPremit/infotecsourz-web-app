import React from 'react';
import { PLATFORMS } from '@/config/orderCatalog';
import { useDispatch, useSelector } from 'react-redux';
import { togglePlatform } from '@/redux/features/orderSlice';
import { selectOrder } from '@/redux/orderSelectors';
import { ORDER_ICONS } from '@/components/newOrder/orderIcons';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';

const PlatformSlide = () => {
  const dispatch = useDispatch();
  const { platforms, backgroundColor } = useSelector(selectOrder);

  return (
    <div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {PLATFORMS.map((item) => (
          <OptionCard
            key={item.key}
            selected={Boolean(platforms[item.key])}
            onClick={() => dispatch(togglePlatform(item.key))}
            Icon={ORDER_ICONS[item.icon]}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
      {platforms.amazon && (
        <TipBox>
          <b>Amazon tip:</b> main images need a pure white background and the
          product should fill most of the frame.
          {backgroundColor && backgroundColor !== 'white' && (
            <>
              {' '}
              Your background is not pure white right now. You can change it in
              step 4.
            </>
          )}
        </TipBox>
      )}
    </div>
  );
};

export default PlatformSlide;
