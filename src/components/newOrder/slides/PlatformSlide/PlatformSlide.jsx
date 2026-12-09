import React, { useContext } from 'react';
import { BsCart, BsGlobe, BsShop } from 'react-icons/bs';
import { StateContext } from '@/context/StateProvider';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';

const platformOptions = [
  {
    label: 'Amazon',
    value: 'amazon',
    Icon: BsCart,
    description: 'Main image must be on pure white.',
  },
  {
    label: 'Shopify',
    value: 'shopify',
    Icon: BsShop,
    description: 'Square images keep your collection grid even.',
  },
  {
    label: 'BigCommerce',
    value: 'bigcommerce',
    Icon: BsShop,
    description: 'Consistent sizes across product pages.',
  },
  {
    label: 'eBay',
    value: 'ebay',
    Icon: BsCart,
    description: 'Clean backgrounds stand out in search.',
  },
  {
    label: 'Etsy',
    value: 'etcy',
    Icon: BsShop,
    description: 'Lifestyle and natural shadows work well.',
  },
  {
    label: 'WooCommerce',
    value: 'woocommerce',
    Icon: BsShop,
    description: "Matches your theme's image ratio.",
  },
  {
    label: 'Others',
    value: 'others',
    Icon: BsGlobe,
    description: 'Other marketplaces or your own website.',
  },
];

const PlatformSlide = () => {
  const { platforms, setPlatforms, handleSingleValueChange, backgroundColor } =
    useContext(StateContext);

  return (
    <div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {platformOptions.map((item) => (
          <OptionCard
            key={item.value}
            selected={platforms[item.value]}
            onClick={() =>
              handleSingleValueChange(
                setPlatforms,
                item.value,
                !platforms[item.value]
              )
            }
            Icon={item.Icon}
            title={item.label}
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
