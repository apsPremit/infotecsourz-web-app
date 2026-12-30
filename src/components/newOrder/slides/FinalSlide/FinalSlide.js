import React, { useContext } from 'react';
import { IoCarSportOutline } from 'react-icons/io5';
import {
  BsBandaid,
  BsBoundingBox,
  BsBrightnessHigh,
  BsBrush,
  BsCloudSun,
  BsDisc,
  BsDroplet,
  BsEmojiSmile,
  BsEraser,
  BsEye,
  BsFilm,
  BsGem,
  BsHouseDoor,
  BsImage,
  BsLayers,
  BsLamp,
  BsMagic,
  BsMoonStars,
  BsPalette,
  BsPerson,
  BsScissors,
  BsStars,
  BsSun,
  BsTree,
} from 'react-icons/bs';
import { StateContext } from '@/context/StateProvider';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';
import { CAR_SERVICES } from '@/utils/functions/carServices';
import {
  REAL_ESTATE_SERVICES,
  VIRTUAL_STAGING,
} from '@/utils/functions/realEstateServices';
import { useOrderPricing } from '@/components/newOrder/useOrderPricing';

// costKey = key in the price list of StateProvider (no key = no extra price)
const productFinalOptions = [
  {
    value: 'basicClipping',
    title: 'Basic clipping path',
    Icon: BsScissors,
    costKey: 'clipping',
    description: 'Clean cut-out around a single product.',
  },
  {
    value: 'multipleClipping',
    title: 'Multiple clipping path',
    Icon: BsLayers,
    costKey: 'clipping',
    description:
      'Separate paths for each part, so colors can be edited one by one.',
  },
  {
    value: 'masking',
    title: 'Keep mask',
    Icon: BsLayers,
    costKey: 'masking',
    description: 'Soft edges kept for fur or see-through items.',
  },
  {
    value: 'naturalShadow',
    title: 'Natural shadow',
    Icon: BsSun,
    costKey: 'shadow',
    description:
      "A soft shadow under the product so it doesn't look like it floats.",
  },
  {
    value: 'reflectionShadow',
    title: 'Reflection shadow',
    Icon: BsDroplet,
    costKey: 'reflection',
    description: 'A mirror reflection under the product, like a glossy table.',
  },
  {
    value: 'ghostMannequin',
    title: 'Ghost mannequin',
    Icon: BsBoundingBox,
    costKey: 'ghostMannequin',
    description: 'Removes the mannequin so clothes look worn but empty.',
  },
  {
    value: 'productRetouching',
    title: 'Product retouching',
    Icon: BsMagic,
    costKey: 'productRetouching',
    description: 'Removes dust, scratches and reflections.',
  },
  {
    value: 'colorCorrection',
    title: 'Color correction',
    Icon: BsPalette,
    costKey: 'colorCorrection',
    description: 'True-to-life colors, so fewer returns for color mismatch.',
  },
  {
    value: 'colorVariant',
    title: 'Color variant',
    Icon: BsPalette,
    costKey: 'colorVariant',
    description: 'Make the same photo in your other colors.',
  },
];

const modelFinalOptions = [
  {
    value: 'beautyMakeup',
    title: 'Beauty Makeup Retouching',
    Icon: BsStars,
    costKey: 'beautyMakeup',
    description: 'Even skin tone and polished makeup.',
  },
  {
    value: 'bodyShaping',
    title: 'Body shaping',
    Icon: BsPerson,
    costKey: 'bodyShaping',
    description: 'Subtle, natural-looking shaping.',
  },
  {
    value: 'clipping',
    title: 'Clipping path',
    Icon: BsScissors,
    costKey: 'clipping',
    description: 'Clean cut-out around the model.',
  },
  {
    value: 'clothFixing',
    title: 'Cloth fixing',
    Icon: BsBoundingBox,
    costKey: 'clothFixing',
    description: 'Removes creases, lint and pins.',
  },
  {
    value: 'colorCorrection',
    title: 'Color correction',
    Icon: BsPalette,
    description: 'True-to-life colors.',
  },
  {
    value: 'hairFixing',
    title: 'Hair fixing',
    Icon: BsBrush,
    costKey: 'hairFixing',
    description: 'Tames flyaway hair and fills gaps.',
  },
  {
    value: 'masking',
    title: 'Masking',
    Icon: BsLayers,
    costKey: 'masking',
    description: 'Keeps fine hair detail when the background changes.',
  },
  {
    value: 'noiseRemove',
    title: 'Noise remove',
    Icon: BsMagic,
    description: 'Reduces grain from low-light photos.',
  },
  {
    value: 'pimplesRemove',
    title: 'Pimples, blemishes remove',
    Icon: BsMagic,
    costKey: 'pimplesRemove',
    description: 'Removes spots while keeping natural skin texture.',
  },
  {
    value: 'redEyeFixing',
    title: 'Eye Retouching',
    Icon: BsEye,
    costKey: 'redEyeFixing',
    description: 'Removes red-eye and brightens eyes.',
  },
  {
    value: 'teethRetouching',
    title: 'Teeth retouching',
    Icon: BsEmojiSmile,
    costKey: 'teethRetouching',
    description: 'Natural whitening.',
  },
  {
    value: 'wrinklesRemove',
    title: 'Wrinkles remove',
    Icon: BsMagic,
    costKey: 'wrinklesRemove',
    description: 'Softens wrinkles on skin and clothes.',
  },
];

// Names and prices come from realEstateServices.js.
const realEstateCards = {
  hdrEditing: {
    Icon: BsBrightnessHigh,
    description: 'Blends exposures so rooms and windows are both clear.',
  },
  virtualStaging: {
    Icon: BsLamp,
    description: 'Adds realistic furniture and decor to empty rooms.',
  },
  dayToDusk: {
    Icon: BsMoonStars,
    description: 'Turns a daytime exterior into a warm evening shot.',
  },
  skyReplacement: {
    Icon: BsCloudSun,
    description: 'Swaps a dull sky for a clear, natural one.',
  },
  objectRemoval: {
    Icon: BsEraser,
    description: 'Removes bins, cars, cables and other clutter.',
  },
  lawnEnhancement: {
    Icon: BsTree,
    description: 'Makes grass greener and fills patchy areas.',
  },
  perspectiveCorrection: {
    Icon: BsBoundingBox,
    description: 'Straightens walls and vertical lines.',
  },
  realEstateEnhancement: {
    Icon: BsHouseDoor,
    description: 'Balances brightness, color and sharpness.',
  },
};
const realEstateOptions = REAL_ESTATE_SERVICES.map(({ key, title, unit }) => ({
  ...realEstateCards[key],
  value: key,
  title,
  unit,
  costKey: key,
}));

// Names and prices come from carServices.js.
const carCards = {
  carEnhancement: {
    Icon: IoCarSportOutline,
    description: 'Balances brightness, contrast and sharpness.',
  },
  carBackgroundRemoval: {
    Icon: BsScissors,
    description: 'Cuts the car out of its original background.',
  },
  carBackgroundReplacement: {
    Icon: BsImage,
    description: 'Places the car in a showroom or a new scene.',
  },
  carColorCorrection: {
    Icon: BsPalette,
    description: 'True-to-life paint color in every photo.',
  },
  carReflectionRemoval: {
    Icon: BsDroplet,
    description: 'Removes distracting reflections from paint and glass.',
  },
  carScratchRemoval: {
    Icon: BsBandaid,
    description: 'Cleans up scratches, dust and small objects.',
  },
  carInteriorRetouching: {
    Icon: BsMagic,
    description: 'Cleans and brightens seats, dashboard and trim.',
  },
  carWheelEnhancement: {
    Icon: BsDisc,
    description: 'Makes rims shine and tires look clean and dark.',
  },
  carAdvancedRetouching: {
    Icon: BsGem,
    description: 'Detailed, high-end retouching of the whole car.',
  },
  carCinematicManipulation: {
    Icon: BsFilm,
    description: 'Dramatic light, mood and scenery, like a movie poster.',
  },
};
const carOptions = CAR_SERVICES.map(({ key, title }) => ({
  ...carCards[key],
  value: key,
  title,
  costKey: key,
}));

const FinalSlide = () => {
  const {
    productFinalSpecs,
    setProductFinalSpecs,
    handleSingleValueChange,
    modelFinalSpecs,
    setModelFinalSpecs,
    carSpecs,
    setCarSpecs,
    realEstateSpecs,
    setRealEstateSpecs,
    stagingRooms,
    setStagingRooms,
    hasStaging,
    stagingCost,
    photoType,
  } = useContext(StateContext);
  const { isPayAsGo, priceOf } = useOrderPricing();

  const [options, specs, setSpecs] =
    photoType === 'model'
      ? [modelFinalOptions, modelFinalSpecs, setModelFinalSpecs]
      : photoType === 'real_estate'
        ? [realEstateOptions, realEstateSpecs, setRealEstateSpecs]
        : photoType === 'car'
          ? [carOptions, carSpecs, setCarSpecs]
          : [productFinalOptions, productFinalSpecs, setProductFinalSpecs];

  return (
    <div>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {options.map((item) => (
          <OptionCard
            key={item.value}
            selected={Boolean(specs[item.value])}
            onClick={() =>
              handleSingleValueChange(setSpecs, item.value, !specs[item.value])
            }
            Icon={item.Icon}
            title={item.title}
            description={item.description}
            price={priceOf(item.costKey)}
            unit={item.unit}
          />
        ))}
      </div>
      {hasStaging && (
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
                setStagingRooms(e.target.value.replace(/\D/g, '').slice(0, 3))
              }
              className='w-20 rounded-lg border-2 border-shadow bg-white px-3 py-2 text-center text-sm font-semibold outline-0 focus:border-main'
            />
            {isPayAsGo && (
              <span className='text-sm font-semibold text-main'>
                ${priceOf(VIRTUAL_STAGING).toFixed(2)} × {Number(stagingRooms)}{' '}
                = ${stagingCost.toFixed(2)}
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
