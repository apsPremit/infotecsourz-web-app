import React, { useContext } from 'react';
import { StateContext } from '@/context/StateProvider';

const suggestions = ['Summer collection', 'New arrivals', 'Amazon main images'];

const OrderName = () => {
  const { orderName, setOrderName } = useContext(StateContext);

  return (
    <div>
      <label htmlFor='order-name' className='mb-2 block text-sm font-semibold'>
        Order name
      </label>
      <input
        id='order-name'
        type='text'
        required
        placeholder='e.g. Summer collection – sneakers'
        className='w-full max-w-xl rounded-lg border-2 border-shadow px-3.5 py-2.5 outline-0 focus:border-main'
        onChange={(e) => {
          setOrderName(e.target.value);
        }}
        value={orderName ? orderName : ''}
      />
      <p className='mt-1.5 text-xs text-gray-400'>
        Only you and our editors see this name.
      </p>
      <div className='mt-3 flex flex-wrap gap-2'>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type='button'
            onClick={() => setOrderName(suggestion)}
            className='rounded-full border border-dashed border-main/50 px-3 py-1 text-xs text-main hover:bg-main/5'
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default OrderName;
