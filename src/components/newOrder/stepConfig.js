import { VIRTUAL_STAGING } from '@/utils/functions/realEstateServices';

// Copy and validation rules for the New Order steps. `id` never changes, so
// steps can be hidden for a photo type without renumbering the others.
export const NEW_ORDER_STEPS = [
  {
    id: 1,
    short: 'Photo type',
    title: 'What kind of photos are these?',
    why: 'Product, model, real estate and car photos need different editing. Your choice decides which retouching services you see later.',
  },
  {
    id: 2,
    short: 'Order name',
    title: 'Give this order a name',
    why: "You'll use it to find the order later. Pick something you'll recognise.",
  },
  {
    id: 3,
    short: 'File format',
    title: 'Which file format do you need?',
    why: "Choose how you'll receive the edited photos. You can pick more than one.",
  },
  {
    id: 4,
    short: 'Background',
    title: 'Choose a background',
    why: 'A clean, consistent background makes your products look professional and is required by some marketplaces.',
  },
  {
    id: 5,
    short: 'Where it sells',
    title: 'Where will you use these photos?',
    why: 'Each marketplace has its own image rules. Tell us where the photos will be used and our editors will follow those rules.',
  },
  {
    id: 6,
    short: 'Crop & align',
    title: 'Crop & align',
    why: 'The same size and position for every photo keeps your store tidy and your product pages consistent.',
  },
  {
    id: 7,
    short: 'Final touch',
    title: 'Add the finishing touches',
    why: 'Select the services you want applied to every photo in this order.',
  },
];

export const BACKGROUND_STEP = 4;
export const PLATFORM_STEP = 5;

// Steps that are not asked for a photo type. Property and car photos are not
// sold on a marketplace, and property photos also keep their background.
const HIDDEN_STEPS = {
  real_estate: [BACKGROUND_STEP, PLATFORM_STEP],
  car: [PLATFORM_STEP],
};
export const isStepHidden = (photoType, stepId) =>
  Boolean(HIDDEN_STEPS[photoType]?.includes(stepId));

const REAL_ESTATE_COPY = {
  6: 'The same size for every photo keeps your property listing tidy and consistent.',
};

// The steps to show for a photo type, in order.
export const getOrderSteps = (photoType) =>
  NEW_ORDER_STEPS.filter(({ id }) => !isStepHidden(photoType, id)).map(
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
      return state.backgroundColor ? '' : 'Choose a background to continue';
    case 5:
      return Object.values(state.platforms).some(Boolean)
        ? ''
        : 'Select at least one platform';
    case 6:
      return hasAlignment(state)
        ? ''
        : 'Choose a crop option, or keep the original';
    case 7:
      if (state.photoType !== 'real_estate') return '';
      if (!Object.values(state.realEstateSpecs).some(Boolean)) {
        return 'Select at least one service';
      }
      return state.realEstateSpecs[VIRTUAL_STAGING] &&
        !(Number(state.stagingRooms) >= 1)
        ? 'Enter how many rooms to stage'
        : '';
    default:
      return '';
  }
};
