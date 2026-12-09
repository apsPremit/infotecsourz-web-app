// Readable names for the photo_type values stored on an order.
export const PHOTO_TYPE_LABELS = {
  product: 'Product',
  model: 'Model',
  real_estate: 'Real estate',
  car: 'Car',
};

export const photoTypeLabel = (value) =>
  PHOTO_TYPE_LABELS[value] || value || '';
