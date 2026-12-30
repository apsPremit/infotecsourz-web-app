import { CAR_LABELS } from './carServices';
import { REAL_ESTATE_LABELS } from './realEstateServices';

// Readable names for the keys saved in an order's `requirements.additional`.
export const SERVICE_LABELS = {
  clipping: 'Clipping path',
  shadow: 'Natural shadow',
  reflection: 'Reflection shadow',
  ghostMannequin: 'Ghost mannequin',
  colorCorrection: 'Color correction',
  colorVariant: 'Color variant',
  productRetouching: 'Product retouching',
  pimplesRemove: 'Pimples & blemishes',
  wrinklesRemove: 'Wrinkles remove',
  teethRetouching: 'Teeth retouching',
  hairFixing: 'Hair fixing',
  beautyMakeup: 'Beauty makeup retouching',
  redEyeFixing: 'Eye retouching',
  clothFixing: 'Cloth & shoe fixing',
  bodyShaping: 'Body shaping',
  ...REAL_ESTATE_LABELS,
  ...CAR_LABELS,
};

// Falls back to a spaced-out version of the key, so a new service never
// shows up as raw camelCase.
export const serviceLabel = (key) =>
  SERVICE_LABELS[key] ||
  String(key)
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (c) => c.toUpperCase());
