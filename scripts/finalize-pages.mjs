import { readFile, writeFile } from 'node:fs/promises';

const output = new URL('../dist/crystalnest/browser/', import.meta.url);
const shell = await readFile(new URL('index.csr.html', output), 'utf8');
await writeFile(new URL('404.html', output), shell.replace('</head>', '<meta name="robots" content="noindex"></head>'));
