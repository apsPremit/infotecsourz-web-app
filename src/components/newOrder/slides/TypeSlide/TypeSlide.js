import React from 'react';
import { ORDER_CATALOG } from '@/config/orderCatalog';
import { useDispatch, useSelector } from 'react-redux';
import { setPhotoType } from '@/redux/features/orderSlice';
import { selectOrder } from '@/redux/orderSelectors';
import { ORDER_ICONS } from '@/components/newOrder/orderIcons';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';

const TypeSlide = () => {
  const dispatch = useDispatch();
  const { photoType } = useSelector(selectOrder);

  return (
    <>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {Object.entries(ORDER_CATALOG).map(([value, { title, icon }]) => (
          <OptionCard
            key={value}
            size='lg'
            selected={photoType === value}
            onClick={() => dispatch(setPhotoType(value))}
            Icon={ORDER_ICONS[icon]}
            title={title}
          />
        ))}
      </div>
      <TipBox>
        <b>Mixed batch?</b> Create one order per type, so each photo gets the
        right editor.
      </TipBox>
    </>
  );
};

export default TypeSlide;
