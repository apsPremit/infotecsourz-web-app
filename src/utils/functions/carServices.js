// Final touch services for car orders: names and prices in USD, per photo.
// Shared by client and server components, so keep this file free of "use client".
export const CAR_SERVICES = [
  { key: 'carEnhancement', title: 'Basic car photo enhancement', price: 1.5 },
  { key: 'carBackgroundRemoval', title: 'Car background removal', price: 2.5 },
  {
    key: 'carBackgroundReplacement',
    title: 'Car background replacement',
    price: 5,
  },
  { key: 'carColorCorrection', title: 'Car color correction', price: 2 },
  { key: 'carReflectionRemoval', title: 'Reflection removal', price: 5 },
  {
    key: 'carScratchRemoval',
    title: 'Scratch and minor object removal',
    price: 5,
  },
  {
    key: 'carInteriorRetouching',
    title: 'Interior photo retouching',
    price: 3.5,
  },
  {
    key: 'carWheelEnhancement',
    title: 'Wheel and tire enhancement',
    price: 2.5,
  },
  {
    key: 'carAdvancedRetouching',
    title: 'Advanced automotive retouching',
    price: 12,
  },
  {
    key: 'carCinematicManipulation',
    title: 'Cinematic car manipulation',
    price: 20,
  },
];

// { carEnhancement: 'Basic car photo enhancement', ... }
export const CAR_LABELS = Object.fromEntries(
  CAR_SERVICES.map(({ key, title }) => [key, title])
);

// { carEnhancement: 1.5, ... }
export const CAR_PRICES = Object.fromEntries(
  CAR_SERVICES.map(({ key, price }) => [key, price])
);
