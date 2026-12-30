import { BACKGROUNDS, PLATFORMS } from '@/config/orderCatalog';

// { white: 'Pure white', ... }
const toLabels = (options) =>
  Object.fromEntries(options.map(({ key, title }) => [key, title]));

// Readable names for the values saved on an order.
export const BACKGROUND_LABELS = toLabels(BACKGROUNDS);
export const PLATFORM_LABELS = toLabels(PLATFORMS);
