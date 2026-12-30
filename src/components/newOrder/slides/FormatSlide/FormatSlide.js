import React from 'react';
import { FILE_FORMATS } from '@/config/orderCatalog';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFormat } from '@/redux/features/orderSlice';
import { selectOrder } from '@/redux/orderSelectors';
import { ORDER_ICONS } from '@/components/newOrder/orderIcons';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';
import { useOrderPricing } from '@/components/newOrder/useOrderPricing';

const FormatSlide = () => {
  const dispatch = useDispatch();
  const { formats, backgroundColor } = useSelector(selectOrder);
  const { priceOf } = useOrderPricing();

  const needsTransparency =
    backgroundColor === 'transparent' && !formats.png && !formats.psd;

  return (
    <div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {FILE_FORMATS.map((item) => (
          <OptionCard
            key={item.key}
            selected={Boolean(formats[item.key])}
            onClick={() => dispatch(toggleFormat(item.key))}
            Icon={ORDER_ICONS[item.icon]}
            title={item.title}
            description={item.description}
            badge={item.badge}
            price={priceOf(item.extra)}
          />
        ))}
      </div>
      {needsTransparency ? (
        <TipBox>
          <b>Transparent background</b> needs PNG or PSD. JPEG can&apos;t store
          transparency.
        </TipBox>
      ) : (
        <TipBox>
          <b>Not sure?</b> JPEG works for almost every online store.
        </TipBox>
      )}
    </div>
  );
};

export default FormatSlide;
