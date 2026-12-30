// Every New Order option and price (USD), for all apps. Plain data only.
//
// To change something:
// - Price: edit `price`.
// - Add a service: add one entry to `services`. The order here is the order on
//   the page.
// - Remove a service: set `active: false`. Don't delete it, or old orders lose
//   its proper name.
// - Rename a service: edit `title`, and the other titles below if it has them.
//   Never change `key`, because saved orders use it.
// - Formats, backgrounds, marketplaces and crop ratios: edit the lists below.
//   Never change their `key` either.
// - Hide a step: remove it from that type's `steps`. Only background, platform
//   and crop can be hidden.
// Then run `node scripts/sync-catalog.mjs` in infotecsourz-web-app.
//
// Service fields:
// - unit: 'room' charges per room instead of per photo (one service per type).
// - priceGroup: services in the same group are charged once.
// - price 0 shows "Included".
// Some services have a different name in other places. Leave these out to use
// `title` everywhere:
// - summaryTitle: price lines in the order summary.
// - savedTitle: billing review and order page (default: summaryTitle).
// - priceListTitle: "About pricing" popup (default: summaryTitle).

// Extra prices most photo types share. A type can override any of them.
// `step` is where the customer chooses it. If that step is hidden, it is free.
const EXTRAS = {
  psd: {
    title: 'PSD file',
    priceListTitle: 'PSD format',
    price: 0.5,
    step: 'format',
  },
  resizing: {
    title: 'Resizing & alignment',
    priceListTitle: 'Resizing',
    price: 0.2,
    step: 'crop',
  },
  background: {
    title: 'Background change',
    priceListTitle: 'Background',
    price: 0.25,
    step: 'background',
  },
};

// Added to every photo, by delivery time in hours. Keep these in step with the
// delivery times of the plans: a time without a price adds nothing.
export const TURNAROUND_PRICES = { 12: 1, 24: 0.8, 48: 0.5, 72: 0 };

// Options of the format, background and marketplace steps. `extra` is the extra
// price it adds; without it the option is included.
export const FILE_FORMATS = [
  {
    key: 'jpeg',
    title: 'JPEG',
    icon: 'image',
    description: 'Small files. Best for store and marketplace listings.',
    badge: 'Most popular',
  },
  {
    key: 'png',
    title: 'PNG',
    icon: 'image',
    description: 'Supports transparent backgrounds.',
  },
  {
    key: 'tiff',
    title: 'TIFF',
    icon: 'file',
    description: 'Full quality, best for print.',
  },
  {
    key: 'psd',
    title: 'PSD',
    icon: 'layers',
    description: 'Photoshop file with editable layers.',
    extra: 'psd',
  },
];

export const BACKGROUNDS = [
  {
    key: 'white',
    title: 'Pure white',
    icon: 'square',
    description: 'Required for Amazon main images. Clean and classic.',
    badge: 'Most popular',
    extra: 'background',
  },
  {
    key: 'transparent',
    title: 'Transparent',
    icon: 'grid',
    description: 'Place the product on any design later. Needs PNG or PSD.',
    extra: 'background',
  },
  {
    key: 'original',
    title: 'Keep original',
    icon: 'image',
    description: 'Leave the background as it is.',
  },
  // Opens the color picker. The chosen color is saved instead of this key.
  {
    key: 'custom',
    title: 'Custom color',
    icon: 'palette',
    description: 'Match your brand color.',
    extra: 'background',
  },
];

export const PLATFORMS = [
  {
    key: 'amazon',
    title: 'Amazon',
    icon: 'cart',
    description: 'Main image must be on pure white.',
  },
  {
    key: 'shopify',
    title: 'Shopify',
    icon: 'shop',
    description: 'Square images keep your collection grid even.',
  },
  {
    key: 'bigcommerce',
    title: 'BigCommerce',
    icon: 'shop',
    description: 'Consistent sizes across product pages.',
  },
  {
    key: 'ebay',
    title: 'eBay',
    icon: 'cart',
    description: 'Clean backgrounds stand out in search.',
  },
  // The key is misspelled, but saved orders use it.
  {
    key: 'etcy',
    title: 'Etsy',
    icon: 'shop',
    description: 'Lifestyle and natural shadows work well.',
  },
  {
    key: 'woocommerce',
    title: 'WooCommerce',
    icon: 'shop',
    description: "Matches your theme's image ratio.",
  },
  {
    key: 'others',
    title: 'Others',
    icon: 'globe',
    description: 'Other marketplaces or your own website.',
  },
];

// `key` is the ratio that is saved. `preview` is the drawing size in pixels.
export const CROP_RATIOS = [
  {
    key: '1/1',
    title: '1:1',
    label: 'Square',
    description: 'Shopify, Amazon, Instagram',
    preview: [46, 46],
  },
  {
    key: '2/3',
    title: '2:3',
    label: 'Portrait',
    description: 'Clothing & models',
    preview: [34, 50],
  },
  {
    key: '3/2',
    title: '3:2',
    label: 'Landscape',
    description: 'Websites, blogs',
    preview: [54, 36],
  },
  {
    key: '16/9',
    title: '16:9',
    label: 'Widescreen',
    description: 'Banners, sliders',
    preview: [60, 34],
  },
];

export const ORDER_CATALOG = {
  product: {
    title: 'Product photos',
    label: 'Product',
    icon: 'box',
    steps: [
      'type',
      'name',
      'format',
      'background',
      'platform',
      'crop',
      'final',
    ],
    extras: EXTRAS,
    services: [
      {
        key: 'basicClipping',
        title: 'Basic clipping path',
        summaryTitle: 'Clipping path',
        savedTitle: 'Basic Clipping',
        priceListTitle: 'Clipping',
        price: 0.29,
        priceGroup: 'clipping',
        icon: 'scissors',
        description: 'Clean cut-out around a single product.',
      },
      {
        key: 'multipleClipping',
        title: 'Multiple clipping path',
        summaryTitle: 'Clipping path',
        savedTitle: 'Multiple Clipping',
        priceListTitle: 'Clipping',
        price: 0.29,
        priceGroup: 'clipping',
        icon: 'layers',
        description:
          'Separate paths for each part, so colors can be edited one by one.',
      },
      {
        key: 'masking',
        title: 'Keep mask',
        summaryTitle: 'Masking',
        price: 0.3,
        icon: 'layers',
        description: 'Soft edges kept for fur or see-through items.',
      },
      {
        key: 'naturalShadow',
        title: 'Natural shadow',
        savedTitle: 'Natural Shadow',
        priceListTitle: 'Shadow',
        price: 0.4,
        icon: 'sun',
        description:
          "A soft shadow under the product so it doesn't look like it floats.",
      },
      {
        key: 'reflectionShadow',
        title: 'Reflection shadow',
        savedTitle: 'Reflection Shadow',
        priceListTitle: 'Reflection',
        price: 0.5,
        icon: 'droplet',
        description:
          'A mirror reflection under the product, like a glossy table.',
      },
      {
        key: 'ghostMannequin',
        title: 'Ghost mannequin',
        price: 0.45,
        icon: 'boundingBox',
        description: 'Removes the mannequin so clothes look worn but empty.',
      },
      {
        key: 'productRetouching',
        title: 'Product retouching',
        price: 0.6,
        icon: 'magic',
        description: 'Removes dust, scratches and reflections.',
      },
      {
        key: 'colorCorrection',
        title: 'Color correction',
        price: 0.29,
        icon: 'palette',
        description:
          'True-to-life colors, so fewer returns for color mismatch.',
      },
      {
        key: 'colorVariant',
        title: 'Color variant',
        price: 0.5,
        icon: 'palette',
        description: 'Make the same photo in your other colors.',
      },
    ],
  },

  model: {
    title: 'Model photos',
    label: 'Model',
    icon: 'person',
    steps: [
      'type',
      'name',
      'format',
      'background',
      'platform',
      'crop',
      'final',
    ],
    // Model orders pay more for resizing.
    extras: {
      ...EXTRAS,
      resizing: { ...EXTRAS.resizing, price: 0.25 },
    },
    services: [
      {
        key: 'beautyMakeup',
        title: 'Beauty Makeup Retouching',
        summaryTitle: 'Beauty makeup retouching',
        priceListTitle: 'Beauty makeup',
        price: 0.8,
        icon: 'stars',
        description: 'Even skin tone and polished makeup.',
      },
      {
        key: 'bodyShaping',
        title: 'Body shaping',
        price: 0.4,
        icon: 'person',
        description: 'Subtle, natural-looking shaping.',
      },
      {
        key: 'clipping',
        title: 'Clipping path',
        priceListTitle: 'Clipping',
        price: 0.39,
        icon: 'scissors',
        description: 'Clean cut-out around the model.',
      },
      {
        key: 'clothFixing',
        title: 'Cloth fixing',
        summaryTitle: 'Cloth & shoe fixing',
        priceListTitle: 'Cloth fixing',
        price: 0.3,
        icon: 'boundingBox',
        description: 'Removes creases, lint and pins.',
      },
      {
        key: 'colorCorrection',
        title: 'Color correction',
        price: 0,
        icon: 'palette',
        description: 'True-to-life colors.',
      },
      {
        key: 'hairFixing',
        title: 'Hair fixing',
        price: 0.4,
        icon: 'brush',
        description: 'Tames flyaway hair and fills gaps.',
      },
      {
        key: 'masking',
        title: 'Masking',
        price: 0.5,
        icon: 'layers',
        description: 'Keeps fine hair detail when the background changes.',
      },
      {
        key: 'noiseRemove',
        title: 'Noise remove',
        savedTitle: 'Noise Remove',
        price: 0,
        icon: 'magic',
        description: 'Reduces grain from low-light photos.',
      },
      {
        key: 'pimplesRemove',
        title: 'Pimples, blemishes remove',
        summaryTitle: 'Pimples & blemishes',
        priceListTitle: 'Pimples remove',
        price: 0.3,
        icon: 'magic',
        description: 'Removes spots while keeping natural skin texture.',
      },
      {
        key: 'redEyeFixing',
        title: 'Eye Retouching',
        summaryTitle: 'Eye retouching',
        priceListTitle: 'Red eye fixing',
        price: 0.4,
        icon: 'eye',
        description: 'Removes red-eye and brightens eyes.',
      },
      {
        key: 'teethRetouching',
        title: 'Teeth retouching',
        price: 0.25,
        icon: 'smile',
        description: 'Natural whitening.',
      },
      {
        key: 'wrinklesRemove',
        title: 'Wrinkles remove',
        price: 0.4,
        icon: 'magic',
        description: 'Softens wrinkles on skin and clothes.',
      },
    ],
  },

  real_estate: {
    title: 'Real estate photos',
    label: 'Real estate',
    icon: 'house',
    steps: ['type', 'name', 'format', 'crop', 'final'],
    // The customer must pick at least one service.
    requireService: true,
    extras: EXTRAS,
    services: [
      {
        key: 'hdrEditing',
        title: 'HDR photo editing',
        price: 2.5,
        icon: 'brightness',
        description: 'Blends exposures so rooms and windows are both clear.',
      },
      {
        key: 'virtualStaging',
        title: 'Virtual staging',
        price: 30,
        unit: 'room',
        icon: 'lamp',
        description: 'Adds realistic furniture and decor to empty rooms.',
      },
      {
        key: 'dayToDusk',
        title: 'Day-to-dusk conversion',
        price: 8,
        icon: 'moonStars',
        description: 'Turns a daytime exterior into a warm evening shot.',
      },
      {
        key: 'skyReplacement',
        title: 'Sky replacement',
        price: 5,
        icon: 'cloudSun',
        description: 'Swaps a dull sky for a clear, natural one.',
      },
      {
        key: 'objectRemoval',
        title: 'Object removal',
        price: 2,
        icon: 'eraser',
        description: 'Removes bins, cars, cables and other clutter.',
      },
      {
        key: 'lawnEnhancement',
        title: 'Lawn enhancement',
        price: 5,
        icon: 'tree',
        description: 'Makes grass greener and fills patchy areas.',
      },
      {
        key: 'perspectiveCorrection',
        title: 'Perspective correction',
        price: 3,
        icon: 'boundingBox',
        description: 'Straightens walls and vertical lines.',
      },
      {
        key: 'realEstateEnhancement',
        title: 'Real estate photo enhancement',
        price: 3,
        icon: 'house',
        description: 'Balances brightness, color and sharpness.',
      },
    ],
  },

  car: {
    title: 'Car photos',
    label: 'Car',
    icon: 'car',
    steps: ['type', 'name', 'format', 'background', 'crop', 'final'],
    extras: EXTRAS,
    services: [
      {
        key: 'carEnhancement',
        title: 'Basic car photo enhancement',
        price: 1.5,
        icon: 'car',
        description: 'Balances brightness, contrast and sharpness.',
      },
      {
        key: 'carBackgroundRemoval',
        title: 'Car background removal',
        price: 2.5,
        icon: 'scissors',
        description: 'Cuts the car out of its original background.',
      },
      {
        key: 'carBackgroundReplacement',
        title: 'Car background replacement',
        price: 5,
        icon: 'image',
        description: 'Places the car in a showroom or a new scene.',
      },
      {
        key: 'carColorCorrection',
        title: 'Car color correction',
        price: 2,
        icon: 'palette',
        description: 'True-to-life paint color in every photo.',
      },
      {
        key: 'carReflectionRemoval',
        title: 'Reflection removal',
        price: 5,
        icon: 'droplet',
        description: 'Removes distracting reflections from paint and glass.',
      },
      {
        key: 'carScratchRemoval',
        title: 'Scratch and minor object removal',
        price: 5,
        icon: 'bandaid',
        description: 'Cleans up scratches, dust and small objects.',
      },
      {
        key: 'carInteriorRetouching',
        title: 'Interior photo retouching',
        price: 3.5,
        icon: 'magic',
        description: 'Cleans and brightens seats, dashboard and trim.',
      },
      {
        key: 'carWheelEnhancement',
        title: 'Wheel and tire enhancement',
        price: 2.5,
        icon: 'disc',
        description: 'Makes rims shine and tires look clean and dark.',
      },
      {
        key: 'carAdvancedRetouching',
        title: 'Advanced automotive retouching',
        price: 12,
        icon: 'gem',
        description: 'Detailed, high-end retouching of the whole car.',
      },
      {
        key: 'carCinematicManipulation',
        title: 'Cinematic car manipulation',
        price: 20,
        icon: 'film',
        description: 'Dramatic light, mood and scenery, like a movie poster.',
      },
    ],
  },
};
