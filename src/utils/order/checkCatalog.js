// These steps are needed for every order, so they can't be hidden.
const REQUIRED_STEPS = ['type', 'name', 'format', 'final'];
const EXTRA_KEYS = ['psd', 'resizing', 'background'];

const isPrice = (price) => Number.isFinite(price) && price >= 0;

// Finds mistakes in the catalog and stops the build with a list of them.
export const checkCatalog = (
  catalog,
  turnaroundPrices,
  { stepKeys, iconNames, optionLists }
) => {
  const problems = [];
  const check = (ok, message) => ok || problems.push(message);

  Object.entries(turnaroundPrices).forEach(([hours, price]) =>
    check(isPrice(price), `TURNAROUND_PRICES: ${hours} needs a price`)
  );

  Object.entries(optionLists).forEach(([list, options]) => {
    const keys = options.map(({ key }) => key);
    options.forEach(({ key, title, icon, extra }, index) => {
      const name = `${list}.${key}`;
      check(key && title, `${name}: key and title are needed`);
      check(keys.indexOf(key) === index, `${name}: key is repeated`);
      // crop ratios are drawn, so they have no icon
      check(
        !icon || iconNames.includes(icon),
        `${name}: icon "${icon}" doesn't exist`
      );
      check(
        !extra || EXTRA_KEYS.includes(extra),
        `${name}: extra "${extra}" doesn't exist`
      );
    });
  });

  Object.entries(catalog).forEach(([type, item]) => {
    const { title, label, icon, steps, extras, services } = item;
    const keys = [...Object.keys(extras), ...services.map(({ key }) => key)];

    check(title && label, `${type}: title and label are needed`);
    check(iconNames.includes(icon), `${type}: icon "${icon}" doesn't exist`);
    steps.forEach((step) =>
      check(stepKeys.includes(step), `${type}: step "${step}" doesn't exist`)
    );
    REQUIRED_STEPS.forEach((step) =>
      check(steps.includes(step), `${type}: step "${step}" can't be hidden`)
    );
    keys
      .filter((key, index) => keys.indexOf(key) !== index)
      .forEach((key) => problems.push(`${type}: key "${key}" is repeated`));

    EXTRA_KEYS.forEach((key) =>
      check(extras[key], `${type}: extra "${key}" is missing`)
    );
    Object.entries(extras).forEach(([key, extra]) => {
      const name = `${type}.extras.${key}`;
      check(extra.title, `${name}: title is missing`);
      check(isPrice(extra.price), `${name}: price must be a number`);
      check(
        stepKeys.includes(extra.step),
        `${name}: step "${extra.step}" doesn't exist`
      );
    });

    services.forEach((service) => {
      const name = `${type}.${service.key}`;
      check(service.key, `${type}: a service has no key`);
      check(service.title, `${name}: title is missing`);
      check(isPrice(service.price), `${name}: price must be a number`);
      check(
        iconNames.includes(service.icon),
        `${name}: icon "${service.icon}" doesn't exist`
      );
      check(
        [undefined, 'photo', 'room'].includes(service.unit),
        `${name}: unit must be 'photo' or 'room'`
      );
      check(
        !service.priceGroup ||
          services.every(
            ({ priceGroup, price }) =>
              priceGroup !== service.priceGroup || price === service.price
          ),
        `${name}: services in the same priceGroup must have the same price`
      );
    });

    const active = services.filter((service) => service.active !== false);
    check(
      active.filter(({ unit }) => unit === 'room').length <= 1,
      `${type}: only one service can be charged per room`
    );
    check(
      !item.requireService || active.length,
      `${type}: requireService needs at least one active service`
    );
  });

  if (problems.length) {
    throw new Error(
      `orderCatalog.js has mistakes:\n- ${problems.join('\n- ')}`
    );
  }
};
