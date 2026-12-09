import React, { useContext } from 'react';
import { BsBoxSeam, BsHouseDoor, BsPerson } from 'react-icons/bs';
import { IoCarSportOutline } from 'react-icons/io5';

import { StateContext } from '@/context/StateProvider';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';

const photoTypes = [
  { value: 'product', title: 'Product photos', Icon: BsBoxSeam },
  { value: 'model', title: 'Model photos', Icon: BsPerson },
  { value: 'real_estate', title: 'Real estate photos', Icon: BsHouseDoor },
  { value: 'car', title: 'Car photos', Icon: IoCarSportOutline },
];

const TypeSlide = () => {
  const { photoType, setPhotoType } = useContext(StateContext);

  return (
    <>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {photoTypes.map(({ value, title, Icon }) => (
          <OptionCard
            key={value}
            size='lg'
            selected={photoType === value}
            onClick={() => setPhotoType(value)}
            Icon={Icon}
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
