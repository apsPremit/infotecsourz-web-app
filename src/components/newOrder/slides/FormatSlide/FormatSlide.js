import React, { useContext } from 'react';
import { BsFileEarmark, BsImage, BsLayers } from 'react-icons/bs';
import { StateContext } from '@/context/StateProvider';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';
import { useOrderPricing } from '@/components/newOrder/useOrderPricing';

const FormatSlide = () => {
  const { formats, setFormats, handleSingleValueChange, backgroundColor } =
    useContext(StateContext);
  const { priceOf } = useOrderPricing();

  const formatOptions = [
    {
      label: 'JPEG',
      value: 'jpeg',
      Icon: BsImage,
      description: 'Small files. Best for store and marketplace listings.',
      badge: 'Most popular',
    },
    {
      label: 'PNG',
      value: 'png',
      Icon: BsImage,
      description: 'Supports transparent backgrounds.',
    },
    {
      label: 'TIFF',
      value: 'tiff',
      Icon: BsFileEarmark,
      description: 'Full quality, best for print.',
    },
    {
      label: 'PSD',
      value: 'psd',
      Icon: BsLayers,
      description: 'Photoshop file with editable layers.',
      costKey: 'fileFormat',
    },
  ];

  const needsTransparency =
    backgroundColor === 'transparent' && !formats.png && !formats.psd;

  return (
    <div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {formatOptions.map((item) => (
          <OptionCard
            key={item.value}
            selected={formats[item.value]}
            onClick={() =>
              handleSingleValueChange(
                setFormats,
                item.value,
                !formats[item.value]
              )
            }
            Icon={item.Icon}
            title={item.label}
            description={item.description}
            badge={item.badge}
            price={priceOf(item.costKey)}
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
