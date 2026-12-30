// Final touch services for real estate orders: names and prices in USD.
// Shared by client and server components, so keep this file free of "use client".
// `unit` says what the price is charged for: every photo, or every room.
export const VIRTUAL_STAGING = 'virtualStaging';

export const REAL_ESTATE_SERVICES = [
  { key: 'hdrEditing', title: 'HDR photo editing', price: 2.5, unit: 'photo' },
  { key: VIRTUAL_STAGING, title: 'Virtual staging', price: 30, unit: 'room' },
  {
    key: 'dayToDusk',
    title: 'Day-to-dusk conversion',
    price: 8,
    unit: 'photo',
  },
  { key: 'skyReplacement', title: 'Sky replacement', price: 5, unit: 'photo' },
  { key: 'objectRemoval', title: 'Object removal', price: 2, unit: 'photo' },
  {
    key: 'lawnEnhancement',
    title: 'Lawn enhancement',
    price: 5,
    unit: 'photo',
  },
  {
    key: 'perspectiveCorrection',
    title: 'Perspective correction',
    price: 3,
    unit: 'photo',
  },
  {
    key: 'realEstateEnhancement',
    title: 'Real estate photo enhancement',
    price: 3,
    unit: 'photo',
  },
];

// { hdrEditing: 'HDR photo editing', ... }
export const REAL_ESTATE_LABELS = Object.fromEntries(
  REAL_ESTATE_SERVICES.map(({ key, title }) => [key, title])
);

// { hdrEditing: 2.5, ... }
export const REAL_ESTATE_PRICES = Object.fromEntries(
  REAL_ESTATE_SERVICES.map(({ key, price }) => [key, price])
);
