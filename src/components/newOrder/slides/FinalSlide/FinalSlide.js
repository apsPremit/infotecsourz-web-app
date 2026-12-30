import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStagingRooms, toggleService } from '@/redux/features/orderSlice';
import {
  selectOrder,
  selectRoomService,
  selectSelectedServices,
  selectStagingCost,
} from '@/redux/orderSelectors';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';
import { ORDER_ICONS } from '@/components/newOrder/orderIcons';
import { useOrderPricing } from '@/components/newOrder/useOrderPricing';
import { getActiveServices } from '@/utils/order/orderPricing';

const FinalSlide = () => {
  const dispatch = useDispatch();
  const { photoType, stagingRooms } = useSelector(selectOrder);
  const selectedServices = useSelector(selectSelectedServices);
  const roomService = useSelector(selectRoomService);
  const stagingCost = useSelector(selectStagingCost);
  const { isPayAsGo, priceOf } = useOrderPricing();

  return (
    <div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {getActiveServices(photoType).map((service) => (
          <OptionCard
            key={service.key}
            selected={Boolean(selectedServices[service.key])}
            onClick={() => dispatch(toggleService(service.key))}
            Icon={ORDER_ICONS[service.icon]}
            title={service.title}
            description={service.description}
            price={priceOf(service.key)}
            unit={service.unit}
          />
        ))}
      </div>
      {roomService && (
        <div className='mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-main bg-main/5 p-4'>
          <label htmlFor='staging_rooms'>
            <span className='block text-sm font-semibold'>
              How many rooms should we stage?
            </span>
            <span className='block text-xs leading-5 text-gray-500'>
              Tell us which rooms in your instructions later.
            </span>
          </label>
          <div className='flex items-center gap-3'>
            <input
              id='staging_rooms'
              type='text'
              inputMode='numeric'
              value={stagingRooms}
              onChange={(e) =>
                dispatch(
                  setStagingRooms(e.target.value.replace(/\D/g, '').slice(0, 3))
                )
              }
              className='w-20 rounded-lg border-2 border-shadow bg-white px-3 py-2 text-center text-sm font-semibold outline-0 focus:border-main'
            />
            {isPayAsGo && (
              <span className='text-sm font-semibold text-main'>
                ${roomService.price.toFixed(2)} × {Number(stagingRooms)} = $
                {stagingCost.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      )}
      <TipBox>
        <b>Next:</b> you&apos;ll upload your photos, then review and confirm
        your order.
      </TipBox>
    </div>
  );
};

export default FinalSlide;
