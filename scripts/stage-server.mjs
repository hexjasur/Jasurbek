// Copies the service declaration and the static file server into the build
// output. The deploy ships only the build output, and the server entry
// imports the service declaration next to it, so both must be in dist/.
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('dist/server', { recursive: true });
copyFileSync('service.mjs', 'dist/service.mjs');
copyFileSync('server/entry.mjs', 'dist/server/entry.mjs');
