import React, { useContext } from 'react';
import config from '@/config';
import InputField from '@/components/shared/InputFiled/InputField';
import TabButton from '@/components/shared/TabButton/TabButton';
import { StateContext } from '@/context/StateProvider';
import SwitchToggle from '@/components/ui/SwitchToggle';

const ratioOptions = [
  {
    value: '1/1',
    name: '1:1',
    label: 'Square',
    use: 'Shopify, Amazon, Instagram',
    w: 46,
    h: 46,
  },
  {
    value: '2/3',
    name: '2:3',
    label: 'Portrait',
    use: 'Clothing & models',
    w: 34,
    h: 50,
  },
  {
    value: '3/2',
    name: '3:2',
    label: 'Landscape',
    use: 'Websites, blogs',
    w: 54,
    h: 36,
  },
  {
    value: '16/9',
    name: '16:9',
    label: 'Widescreen',
    use: 'Banners, sliders',
    w: 60,
    h: 34,
  },
];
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
  const {
    openOptions,
    setOpenOptions,
    handleSingleValueChange,
    alignments,
    setAlignments,
  } = useContext(StateContext);
  // The position preview follows NEXT_PUBLIC_SHOW_ORDER_PREVIEW (default on).
  const showPreview = config.show_order_preview;
  const isOriginal = openOptions.isOriginalAspect;

  const toggleCropAndMargin = () => {
    if (openOptions.isOpenCrop) {
      setOpenOptions((prevOptions) => ({
        ...prevOptions,
        isOpenCrop: false,
        isOpenMargin: true,
      }));
    } else {
      setOpenOptions((prevOptions) => ({
        ...prevOptions,
        isOpenCrop: true,
        isOpenMargin: false,
      }));
    }
  };

  const handleInputChange = (e, inputName) => {
    handleSingleValueChange(setAlignments, inputName, e.target.value);
  };

  // choosing a ratio turns "keep original" off; click it again to clear
  const chooseRatio = (value) => {
    handleSingleValueChange(setOpenOptions, 'isOriginalAspect', false);
    handleSingleValueChange(
      setAlignments,
      'ratio',
      alignments.ratio === value ? null : value
    );
  };
  const chooseOriginal = () =>
    handleSingleValueChange(setOpenOptions, 'isOriginalAspect', !isOriginal);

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
            event={toggleCropAndMargin}
            isActive={openOptions['isOpenCrop']}
            padding_x='2'
            padding_y='1'
            text_size='xs'
          />
          <TabButton
            title='Margin'
            id={2}
            event={toggleCropAndMargin}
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
              {ratioOptions.map((item) => (
                <RatioCard
                  key={item.value}
                  selected={!isOriginal && alignments.ratio === item.value}
                  onClick={() => chooseRatio(item.value)}
                  {...item}
                />
              ))}
              <RatioCard
                selected={isOriginal}
                onClick={chooseOriginal}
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
                    handleSingleValueChange(
                      setAlignments,
                      'horizontalAlignment',
                      value
                    )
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
                    handleSingleValueChange(
                      setAlignments,
                      'verticalAlignment',
                      value
                    )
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
                event={(e) => handleInputChange(e, 'marginOverall')}
                label='Overall margin'
                valueField='marginOverall'
              />
              <p className='mt-1.5 text-xs text-gray-400'>
                Most stores use 5–10%, so products don&apos;t touch the edge.
              </p>
            </div>
            {/* custom margin  */}
            <div>
              <SwitchToggle
                toggler={() =>
                  handleSingleValueChange(
                    setOpenOptions,
                    'isOpenCustomMargin',
                    !openOptions['isOpenCustomMargin']
                  )
                }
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
                    event={(e) => handleInputChange(e, 'marginTop')}
                    valueField='marginTop'
                  />
                </div>
                <div>
                  <InputField
                    label='Bottom'
                    event={(e) => handleInputChange(e, 'marginBottom')}
                    valueField='marginBottom'
                  />
                </div>
                <div>
                  <InputField
                    label='Left'
                    event={(e) => handleInputChange(e, 'marginLeft')}
                    valueField='marginLeft'
                  />
                </div>
                <div>
                  <InputField
                    label='Right'
                    event={(e) => handleInputChange(e, 'marginRight')}
                    valueField='marginRight'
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
