'use client';
import React from 'react';
import SpecificationsLeftSide from '../SpecificationsLeftSide/SpecificationsLeftSide';
import SpecificationsRightSide from '../SpecificationsRightSide/SpecificationsRightSide';

const SpecificationPage = () => {
  return (
    <div className='lg:px-10'>
      <div className='mx-auto max-w-3xl rounded-xl bg-white p-6'>
        {/* delivery time */}
        <SpecificationsLeftSide />

        {/* instructions, files and the Continue button */}
        <SpecificationsRightSide />
      </div>
    </div>
  );
};

export default SpecificationPage;
