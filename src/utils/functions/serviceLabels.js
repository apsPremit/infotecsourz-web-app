import { ORDER_CATALOG } from '@/config/orderCatalog';

// Keys that only exist in old orders.
const OLD_LABELS = {
  shadow: 'Natural shadow',
  reflection: 'Reflection shadow',
};

// Readable name for a key saved in an order's `requirements.additional`.
// The order's own photo type is checked first, because types can share a key.
// Falls back to a spaced-out version of the key, so an unknown service never
// shows up as raw camelCase.
export const serviceLabel = (key, photoType) => {
  const service = [ORDER_CATALOG[photoType], ...Object.values(ORDER_CATALOG)]
    .flatMap((type) => type?.services || [])
    .find((item) => item.key === key);
  return (
    service?.savedTitle ||
    service?.summaryTitle ||
    service?.title ||
    OLD_LABELS[key] ||
    String(key)
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (c) => c.toUpperCase())
  );
};
