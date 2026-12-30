// Copies the shared order files from this app (the master) to the other apps,
// formatted in each app's own style.
//   node scripts/sync-catalog.mjs           copy the files
//   node scripts/sync-catalog.mjs --check   change nothing, report differences
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CATALOG = 'src/config/orderCatalog.js';
const PRICING = 'src/utils/order/orderPricing.js';
const CHECK = 'src/utils/order/checkCatalog.js';

// Set `ready` to true when the app starts its phase. Others are never touched.
const APPS = [
  {
    folder: 'infotecsourz-bigcommerce-dashboard',
    files: [CATALOG, PRICING, CHECK],
    ready: false,
  },
  { folder: 'shopify-app', files: [CATALOG, PRICING, CHECK], ready: false },
  { folder: 'infotecsourz-super-admin', files: [CATALOG], ready: false },
];

const master = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');
const readyApps = APPS.filter(({ ready }) => ready);
const withoutCr = (text) => text.replace(/\r\n/g, '\n');
let different = 0;

for (const { folder, files } of readyApps) {
  const app = path.resolve(master, '..', folder);
  if (!fs.existsSync(app)) {
    throw new Error(`${folder} was not found next to this app: ${app}`);
  }
  // Each app has its own Prettier version and settings.
  const prettier = createRequire(path.join(app, 'package.json'))('prettier');

  for (const file of files) {
    const target = path.join(app, file);
    const source = withoutCr(fs.readFileSync(path.join(master, file), 'utf8'));
    const copy = await prettier.format(
      `// Copy of infotecsourz-web-app/${file}. Don't edit it here: change the\n` +
        `// master and run "node scripts/sync-catalog.mjs" in that app.\n\n${source}`,
      // Plugins only sort class names, and these files have none.
      {
        ...(await prettier.resolveConfig(target)),
        plugins: [],
        filepath: target,
      }
    );
    const current = fs.existsSync(target)
      ? withoutCr(fs.readFileSync(target, 'utf8'))
      : null;
    if (current === copy) continue;

    different += 1;
    if (checkOnly) {
      console.log(`Different: ${folder}/${file}`);
    } else {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, copy);
      console.log(`Updated: ${folder}/${file}`);
    }
  }
}

if (!readyApps.length) {
  console.log('No other app uses the shared catalog yet.');
} else if (!different) {
  console.log('All copies match the master.');
} else if (checkOnly) {
  console.log('Run "node scripts/sync-catalog.mjs" to update them.');
  process.exitCode = 1;
}
