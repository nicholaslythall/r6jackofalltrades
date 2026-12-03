import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const operatorIcons = join(root, 'src', 'assets', 'operator-icons');
const outputFile = process.argv.includes('--pages') ? 'docs/index.html' : 'jack-of-all-trades.html';
const output = join(root, outputFile);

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
    loader: { '.svg': 'dataurl' },
    define: { 'process.env.NODE_ENV': '"production"' },
    legalComments: 'none',
  }),
  readFile(join(root, 'index.html'), 'utf8'),
  readFile(join(operatorIcons, 'sledge.svg')),
  ...['react', 'react-dom', 'scheduler'].map(name =>
    readFile(join(dirname(require.resolve(name + '/package.json')), 'LICENSE'), 'utf8')
      .then(license => name + '\n' + license.trim())
  ),
  readFile(join(operatorIcons, 'LICENSE'), 'utf8')
    .then(license => 'r6operators\n' + license.trim()),
]);

const script = bundle.outputFiles.find(file => file.path.endsWith('.js'));
const styles = bundle.outputFiles.find(file => file.path.endsWith('.css'));
if (!script || !styles) throw new Error('Expected JavaScript and CSS build outputs.');

const html = template
  .replace('__FAVICON__', () => 'data:image/svg+xml;base64,' + favicon.toString('base64'))
  .replace('<!-- APP_STYLES -->', () => '<style>\n' + styles.text + '</style>')
  .replace('<!-- APP_SCRIPT -->', () => '<script>\n' + script.text.replace(/<\/script/gi, '<\\/script') + '</script>')
  .replace('<!-- BUNDLED_LICENSES -->', () => '<!-- Third-party licences\n' +
    licenseTexts.join('\n\n').replaceAll('--', '—') + '\n-->');

await mkdir(dirname(output), { recursive: true });
await writeFile(output, html, 'utf8');
console.log('Built ' + outputFile + ' (' + Math.round(Buffer.byteLength(html) / 1024) + ' KiB)');
