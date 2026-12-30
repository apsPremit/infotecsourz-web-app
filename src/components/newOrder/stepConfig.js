import {
  BACKGROUNDS,
  CROP_RATIOS,
  FILE_FORMATS,
  ORDER_CATALOG,
  PLATFORMS,
  TURNAROUND_PRICES,
} from '@/config/orderCatalog';
import { checkCatalog } from '@/utils/order/checkCatalog';
import { ORDER_ICONS } from './orderIcons';

// Copy and validation rules for the New Order steps. `id` never changes, so
// steps can be hidden for a photo type without renumbering the others. `key` is
// the name used in orderCatalog.js, which says which steps a photo type has.
export const NEW_ORDER_STEPS = [
  {
    id: 1,
    key: 'type',
    short: 'Photo type',
    title: 'What kind of photos are these?',
    why: 'Product, model, real estate and car photos need different editing. Your choice decides which retouching services you see later.',
  },
  {
    id: 2,
    key: 'name',
    short: 'Order name',
    title: 'Give this order a name',
    why: "You'll use it to find the order later. Pick something you'll recognise.",
  },
  {
    id: 3,
    key: 'format',
    short: 'File format',
    title: 'Which file format do you need?',
    why: "Choose how you'll receive the edited photos. You can pick more than one.",
  },
  {
    id: 4,
    key: 'background',
    short: 'Background',
    title: 'Choose a background',
    why: 'A clean, consistent background makes your products look professional and is required by some marketplaces.',
  },
  {
    id: 5,
    key: 'platform',
    short: 'Where it sells',
    title: 'Where will you use these photos?',
    why: 'Each marketplace has its own image rules. Tell us where the photos will be used and our editors will follow those rules.',
  },
  {
    id: 6,
    key: 'crop',
    short: 'Crop & align',
    title: 'Crop & align',
    why: 'The same size and position for every photo keeps your store tidy and your product pages consistent.',
  },
  {
    id: 7,
    key: 'final',
    short: 'Final touch',
    title: 'Add the finishing touches',
    why: 'Select the services you want applied to every photo in this order.',
  },
];

// Stops the build when the catalog has a mistake.
checkCatalog(ORDER_CATALOG, TURNAROUND_PRICES, {
  stepKeys: NEW_ORDER_STEPS.map(({ key }) => key),
  iconNames: Object.keys(ORDER_ICONS),
  optionLists: { FILE_FORMATS, BACKGROUNDS, PLATFORMS, CROP_RATIOS },
});

export const BACKGROUND_STEP = 'background';
export const PLATFORM_STEP = 'platform';
export const CROP_STEP = 'crop';

// Steps that are not asked for a photo type.
export const isStepHidden = (photoType, stepKey) =>
  Boolean(
    ORDER_CATALOG[photoType] &&
    !ORDER_CATALOG[photoType].steps.includes(stepKey)
  );

const REAL_ESTATE_COPY = {
  6: 'The same size for every photo keeps your property listing tidy and consistent.',
};

// The steps to show for a photo type, in order.
export const getOrderSteps = (photoType) =>
  NEW_ORDER_STEPS.filter(({ key }) => !isStepHidden(photoType, key)).map(
    (step) =>
      photoType === 'real_estate' && REAL_ESTATE_COPY[step.id]
        ? { ...step, why: REAL_ESTATE_COPY[step.id] }
        : step
  );

export const hasAlignment = ({ openOptions, alignments }) =>
  Boolean(
    openOptions.isOriginalAspect ||
    alignments.ratio ||
    alignments.horizontalAlignment ||
    alignments.verticalAlignment ||
    alignments.marginOverall ||
    alignments.marginLeft ||
    alignments.marginRight ||
    alignments.marginTop ||
    alignments.marginBottom
  );

// Returns a message when the step is not complete yet, or "" when it is.
export const getStepHint = (step, state) => {
  switch (step) {
    case 1:
      return state.photoType ? '' : 'Choose a photo type to continue';
    case 2:
      return state.orderName && state.orderName.trim()
        ? ''
        : 'Enter an order name to continue';
    case 3:
      return Object.values(state.formats).some(Boolean)
        ? ''
        : 'Pick at least one format';
    case 4:
      if (!state.backgroundColor) return 'Choose a background to continue';
      // an order without a color can't be saved
      return state.backgroundColor === 'custom' && !state.customBackground
        ? 'Pick a color to continue'
        : '';
    case 5:
      return Object.values(state.platforms).some(Boolean)
        ? ''
        : 'Select at least one platform';
    case 6:
      return hasAlignment(state)
        ? ''
        : 'Choose a crop option, or keep the original';
    case 7:
      if (
        ORDER_CATALOG[state.photoType]?.requireService &&
        !Object.values(state.selectedServices).some(Boolean)
      ) {
        return 'Select at least one service';
      }
      return state.roomService && !(Number(state.stagingRooms) >= 1)
        ? 'Enter how many rooms to stage'
        : '';
    default:
      return '';
  }
};
