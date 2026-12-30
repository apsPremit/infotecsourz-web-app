import React, { useContext } from 'react';
import { ORDER_CATALOG } from '@/config/orderCatalog';
import { StateContext } from '@/context/StateProvider';
import { ORDER_ICONS } from '@/components/newOrder/orderIcons';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';

const TypeSlide = () => {
  const { photoType, setPhotoType } = useContext(StateContext);

  return (
    <>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {Object.entries(ORDER_CATALOG).map(([value, { title, icon }]) => (
          <OptionCard
            key={value}
            size='lg'
            selected={photoType === value}
            onClick={() => setPhotoType(value)}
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
