import {
  BACKGROUNDS,
  FILE_FORMATS,
  ORDER_CATALOG,
  TURNAROUND_PRICES,
} from '../../config/orderCatalog';

// Product is the default until the customer chooses a photo type.
const getType = (photoType) =>
  ORDER_CATALOG[photoType] || ORDER_CATALOG.product;

// Services that can be ordered now, in the order of the page.
export const getActiveServices = (photoType) =>
  getType(photoType).services.filter(({ active }) => active !== false);

// Extras whose step is shown for this photo type: [{ key, title, price }]
export const getExtras = (photoType) => {
  const { extras, steps } = getType(photoType);
  return Object.keys(extras)
    .map((key) => ({ key, ...extras[key] }))
    .filter(({ step }) => steps.includes(step));
};

// Price of one extra or service. 0 means included.
export const getPrice = (photoType, key) =>
  [...getExtras(photoType), ...getActiveServices(photoType)].find(
    (item) => item.key === key
  )?.price ?? 0;

// Services to list with a price: free ones are left out, and a price group is
// listed once.
const toPricedServices = (services) =>
  services
    .filter(({ price }) => price > 0)
    .filter(
      ({ priceGroup }, index, list) =>
        !priceGroup ||
        list.findIndex((item) => item.priceGroup === priceGroup) === index
    );

// All services with a price, for the "About pricing" popup.
export const getPriceList = (photoType) =>
  toPricedServices(getActiveServices(photoType));

// The selected service that is charged per room, if any.
export const getRoomService = (photoType, selectedServices) =>
  getActiveServices(photoType).find(
    ({ key, unit }) => unit === 'room' && selectedServices[key]
  );

export const getRoomCost = (roomService, rooms) =>
  roomService ? Number(rooms) * roomService.price : 0;

// Which extras the customer's choices add: { psd: true, resizing: false, ... }
export const getChosenExtras = ({
  formats,
  backgroundColor,
  customBackground,
  alignments,
}) => {
  // a custom background counts once its color is picked
  const background =
    backgroundColor === 'custom' && !customBackground ? '' : backgroundColor;
  const options = [
    ...FILE_FORMATS.filter(({ key }) => formats[key]),
    ...BACKGROUNDS.filter(({ key }) => key === background),
  ];
  const adds = (extra) => options.some((option) => option.extra === extra);
  return {
    psd: adds('psd'),
    resizing: Object.values(alignments).some(Boolean),
    background: adds('background'),
  };
};

// What one photo costs, line by line, without the delivery time:
// [{ key, label, price }]. `chosenExtras` is { psd: true, resizing: false, ... }
export const getCostLines = (photoType, selectedServices, chosenExtras) => {
  const services = Object.keys(selectedServices)
    .filter((key) => selectedServices[key])
    .map((key) => getActiveServices(photoType).find((s) => s.key === key))
    .filter((service) => service && service.unit !== 'room');
  return [
    ...getExtras(photoType).filter(
      ({ key, price }) => price > 0 && chosenExtras[key]
    ),
    ...toPricedServices(services),
  ].map(({ key, title, summaryTitle, price }) => ({
    key,
    label: summaryTitle || title,
    price,
  }));
};

// Price of one photo, delivery time included. A delivery time that has no
// price adds nothing.
export const getPhotoCost = (costLines, returnTime) => {
  const total = costLines.reduce(
    (sum, { price }) => sum + price,
    TURNAROUND_PRICES[returnTime] ?? 0
  );
  return parseFloat(total.toFixed(3));
};
