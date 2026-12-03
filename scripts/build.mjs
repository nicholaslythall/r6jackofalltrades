import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const pages = process.argv.includes('--pages');
const iconsPackage = '@zerobertoo/r6operators';
const iconsDist = dirname(require.resolve(iconsPackage));
const { version: iconsVersion } = require(join(iconsDist, '..', 'package.json'));
const iconBase = 'https://cdn.jsdelivr.net/npm/' + iconsPackage + '@' + iconsVersion + '/dist/icons/';
const outputFile = pages ? 'docs/index.html' : 'jack-of-all-trades.html';
const output = join(root, outputFile);

async function iconUrl(id) {
  const file = id + '.svg';
  if (pages) return iconBase + file;

  const svg = await readFile(join(iconsDist, 'icons', file));
  return 'data:image/svg+xml;base64,' + svg.toString('base64');
}

const [bundle, template, favicon, ...licenseTexts] = await Promise.all([
  build({
    absWorkingDir: root,
    entryPoints: ['src/app.tsx'],
    outdir: 'build',
    bundle: true,
    write: false,
    minify: true,
    target: 'es2022',
    format: 'iife',
    plugins: [{
      name: 'operator-icons',
      setup(context) {
        context.onResolve({ filter: /^r6-icon:[a-z]+$/ }, ({ path }) => ({
          path: path.slice('r6-icon:'.length),
          namespace: 'operator-icon',
        }));
        context.onLoad({ filter: /.*/, namespace: 'operator-icon' }, async ({ path }) => ({
          contents: await iconUrl(path),
          loader: 'text',
        }));
      },
    }],
    define: { 'process.env.NODE_ENV': '"production"' },
    legalComments: 'none',
  }),
  readFile(join(root, 'index.html'), 'utf8'),
  iconUrl('sledge'),
  ...['react', 'react-dom', 'scheduler'].map(name =>
    readFile(join(dirname(require.resolve(name + '/package.json')), 'LICENSE'), 'utf8')
      .then(license => name + '\n' + license.trim())
  ),
  readFile(join(iconsDist, '..', 'LICENSE'), 'utf8')
    .then(license => 'r6operators\n' + license.trim()),
]);

const script = bundle.outputFiles.find(file => file.path.endsWith('.js'));
const styles = bundle.outputFiles.find(file => file.path.endsWith('.css'));
if (!script || !styles) throw new Error('Expected JavaScript and CSS build outputs.');

const html = template
  .replace('__FAVICON__', () => favicon)
  .replace('<!-- APP_STYLES -->', () => '<style>\n' + styles.text + '</style>')
  .replace('<!-- APP_SCRIPT -->', () => '<script>\n' + script.text.replace(/<\/script/gi, '<\\/script') + '</script>')
  .replace('<!-- BUNDLED_LICENSES -->', () => '<!-- Third-party licences\n' +
    licenseTexts.join('\n\n').replaceAll('--', '—') + '\n-->');

await mkdir(dirname(output), { recursive: true });
await writeFile(output, html, 'utf8');
console.log('Built ' + outputFile + ' (' + Math.round(Buffer.byteLength(html) / 1024) + ' KiB)');
