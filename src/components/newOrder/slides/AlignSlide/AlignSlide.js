import React from 'react';
import config from '@/config';
import { CROP_RATIOS } from '@/config/orderCatalog';
import InputField from '@/components/shared/InputFiled/InputField';
import TabButton from '@/components/shared/TabButton/TabButton';
import { useDispatch, useSelector } from 'react-redux';
import {
  setAlignment,
  toggleCropTab,
  toggleCustomMargin,
  toggleOriginalAspect,
  toggleRatio,
} from '@/redux/features/orderSlice';
import { selectOrder } from '@/redux/orderSelectors';
import SwitchToggle from '@/components/ui/SwitchToggle';

const horizontalAlignOptions = [
  { value: 'left', title: 'Left' },
  { value: 'center', title: 'Center' },
  { value: 'right', title: 'Right' },
];
const verticalAlignOptions = [
  { value: 'top', title: 'Top' },
  { value: 'center', title: 'Center' },
  { value: 'bottom', title: 'Bottom' },
];

const RatioCard = ({ selected, onClick, name, label, use, w, h, dashed }) => (
  <button
    type='button'
    onClick={onClick}
    aria-pressed={selected}
    className={`flex flex-col items-center gap-2.5 rounded-xl border-2 px-2 pb-2.5 pt-3.5 text-xs ${
      selected
        ? 'border-main bg-main/5'
        : 'border-shadow bg-white hover:border-main/40'
    }`}
  >
    <span
      className={`rounded border-2 ${dashed ? 'border-dashed' : ''} ${
        selected ? 'border-main bg-main/10' : 'border-gray-400 bg-white'
      }`}
      style={{ width: w, height: h }}
    />
    <span className='font-semibold'>
      {name} · {label}
    </span>
    <span className='text-center text-[11px] text-gray-500'>{use}</span>
  </button>
);

const Segmented = ({ options, value, onChange, disabled }) => (
  <div
    className={`inline-flex overflow-hidden rounded-lg border-2 border-shadow ${
      disabled ? 'opacity-50' : ''
    }`}
  >
    {options.map((option) => (
      <button
        key={option.value}
        type='button'
        disabled={disabled}
        // click the selected one again to clear it
        onClick={() => onChange(value === option.value ? null : option.value)}
        className={`border-r border-shadow px-4 py-2 text-sm last:border-r-0 disabled:cursor-not-allowed ${
          value === option.value ? 'bg-main text-white' : 'bg-white'
        }`}
      >
        {option.title}
      </button>
    ))}
  </div>
);

// Drawn frame (no images) showing the chosen shape, position and margin.
const FramePreview = ({ alignments, openOptions }) => {
  const percent = (value) => {
    const n = parseFloat(value);
    return Number.isFinite(n) ? Math.min(Math.max(n, 0), 40) : 0;
  };
  const custom = openOptions.isOpenCustomMargin;
  const overall = percent(alignments.marginOverall);
  const top = custom ? percent(alignments.marginTop) : overall;
  const right = custom ? percent(alignments.marginRight) : overall;
  const bottom = custom ? percent(alignments.marginBottom) : overall;
  const left = custom ? percent(alignments.marginLeft) : overall;
  const original = openOptions.isOriginalAspect;

  return (
    <div>
      <p className='mb-2 text-sm font-semibold'>Position preview</p>
      <div
        className='flex w-full max-w-[220px] rounded-lg border border-dashed border-main/60'
        style={{
          aspectRatio: !original && alignments.ratio ? alignments.ratio : '1/1',
          padding: `${top}% ${right}% ${bottom}% ${left}%`,
          justifyContent:
            { left: 'flex-start', right: 'flex-end' }[
              alignments.horizontalAlignment
            ] || 'center',
          alignItems:
            { top: 'flex-start', bottom: 'flex-end' }[
              alignments.verticalAlignment
            ] || 'center',
        }}
      >
        <div
          className='flex h-3/5 w-3/5 flex-none items-center justify-center rounded text-[11px] text-main'
          style={{
            background:
              'repeating-linear-gradient(45deg,#e4dcff,#e4dcff 6px,#f1edff 6px,#f1edff 12px)',
          }}
        >
          product
        </div>
      </div>
      <p className='mt-2 text-xs text-gray-400'>
        {original
          ? 'The original shape is kept.'
          : 'Sample frame. Your photos are not shown here.'}
      </p>
    </div>
  );
};

const AlignSlide = () => {
  const dispatch = useDispatch();
  const { openOptions, alignments } = useSelector(selectOrder);
  // The position preview follows NEXT_PUBLIC_SHOW_ORDER_PREVIEW (default on).
  const showPreview = config.show_order_preview;
  const isOriginal = openOptions.isOriginalAspect;

  const handleAlignment = (name, value) =>
    dispatch(setAlignment({ name, value }));

  return (
    <div
      className={
        showPreview ? 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px]' : ''
      }
    >
      <div className='w-full'>
        <div className='flex items-center gap-x-5'>
          <TabButton
            title='Crop'
            id={1}
            event={() => dispatch(toggleCropTab())}
            isActive={openOptions['isOpenCrop']}
            padding_x='2'
            padding_y='1'
            text_size='xs'
          />
          <TabButton
            title='Margin'
            id={2}
            event={() => dispatch(toggleCropTab())}
            isActive={openOptions['isOpenMargin']}
            padding_x='2'
            padding_y='1'
            text_size='xs'
          />
        </div>

        {openOptions['isOpenCrop'] ? (
          <div className='mt-5'>
            <p className='mb-2 text-sm font-semibold'>Aspect ratio</p>
            <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5'>
              {CROP_RATIOS.map(
                ({ key, title, label, description, preview }) => (
                  <RatioCard
                    key={key}
                    selected={!isOriginal && alignments.ratio === key}
                    onClick={() => dispatch(toggleRatio(key))}
                    name={title}
                    label={label}
                    use={description}
                    w={preview[0]}
                    h={preview[1]}
                  />
                )
              )}
              <RatioCard
                selected={isOriginal}
                onClick={() => dispatch(toggleOriginalAspect())}
                name='Original'
                label='Keep as shot'
                use='No cropping'
                w={46}
                h={34}
                dashed
              />
            </div>

            <div className='mt-6 flex flex-wrap gap-x-8 gap-y-4'>
              <div>
                <p className='mb-2 text-sm font-semibold'>
                  Horizontal position
                </p>
                <Segmented
                  options={horizontalAlignOptions}
                  value={alignments.horizontalAlignment}
                  disabled={isOriginal}
                  onChange={(value) =>
                    handleAlignment('horizontalAlignment', value)
                  }
                />
              </div>
              <div>
                <p className='mb-2 text-sm font-semibold'>Vertical position</p>
                <Segmented
                  options={verticalAlignOptions}
                  value={alignments.verticalAlignment}
                  disabled={isOriginal}
                  onChange={(value) =>
                    handleAlignment('verticalAlignment', value)
                  }
                />
              </div>
            </div>
            {isOriginal && (
              <p className='mt-3 text-xs text-gray-500'>
                The original shape is kept, so no position is needed.
              </p>
            )}
          </div>
        ) : (
          <div>
            {/* overall margin  */}
            <div className='mb-5 mt-5 max-w-xs'>
              <InputField
                disabled={openOptions['isOpenCustomMargin']}
                event={(e) => handleAlignment('marginOverall', e.target.value)}
                label='Overall margin'
                value={alignments.marginOverall}
              />
              <p className='mt-1.5 text-xs text-gray-400'>
                Most stores use 5–10%, so products don&apos;t touch the edge.
              </p>
            </div>
            {/* custom margin  */}
            <div>
              <SwitchToggle
                toggler={() => dispatch(toggleCustomMargin())}
                isChecked={openOptions.isOpenCustomMargin}
                label='Use custom margin'
              />
            </div>

            {/* margin parts  */}
            {openOptions['isOpenCustomMargin'] && (
              <div className='my-5 grid max-w-md grid-cols-2 gap-3'>
                <div>
                  <InputField
                    label='Top'
                    event={(e) => handleAlignment('marginTop', e.target.value)}
                    value={alignments.marginTop}
                  />
                </div>
                <div>
                  <InputField
                    label='Bottom'
                    event={(e) =>
                      handleAlignment('marginBottom', e.target.value)
                    }
                    value={alignments.marginBottom}
                  />
                </div>
                <div>
                  <InputField
                    label='Left'
                    event={(e) => handleAlignment('marginLeft', e.target.value)}
                    value={alignments.marginLeft}
                  />
                </div>
                <div>
                  <InputField
                    label='Right'
                    event={(e) =>
                      handleAlignment('marginRight', e.target.value)
                    }
                    value={alignments.marginRight}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {showPreview && (
        <FramePreview alignments={alignments} openOptions={openOptions} />
      )}
    </div>
  );
};

export default AlignSlide;
