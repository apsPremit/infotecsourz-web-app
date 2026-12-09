import React, { useContext } from 'react';
import {
  BsBoundingBox,
  BsBrush,
  BsDroplet,
  BsEmojiSmile,
  BsEye,
  BsLayers,
  BsMagic,
  BsPalette,
  BsPerson,
  BsScissors,
  BsStars,
  BsSun,
} from 'react-icons/bs';
import { StateContext } from '@/context/StateProvider';
import OptionCard from '@/components/newOrder/ui/OptionCard';
import TipBox from '@/components/newOrder/ui/TipBox';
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

const FinalSlide = () => {
  const {
    productFinalSpecs,
    setProductFinalSpecs,
    handleSingleValueChange,
    modelFinalSpecs,
    setModelFinalSpecs,
    photoType,
  } = useContext(StateContext);
  const { priceOf } = useOrderPricing();

  // Real estate and car orders use the product services.
  const isProduct = photoType !== 'model';
  const options = isProduct ? productFinalOptions : modelFinalOptions;
  const specs = isProduct ? productFinalSpecs : modelFinalSpecs;
  const setSpecs = isProduct ? setProductFinalSpecs : setModelFinalSpecs;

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
          />
        ))}
      </div>
      <TipBox>
        <b>Next:</b> you&apos;ll upload your photos, then review and confirm
        your order.
      </TipBox>
    </div>
  );
};

export default FinalSlide;
