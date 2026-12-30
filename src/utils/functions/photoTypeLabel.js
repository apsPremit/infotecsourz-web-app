import { ORDER_CATALOG } from '@/config/orderCatalog';

// Readable name for the photo_type value stored on an order.
export const photoTypeLabel = (value) =>
  ORDER_CATALOG[value]?.label || value || '';
