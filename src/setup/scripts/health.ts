import { checkConnection, checkFolder, showLogs } from '@robert.tools/health';
import type { LOG_ENTRIES } from './index.d'; // TODO: from health

const url = 'http://localhost:3000/@vite/client';
const devEndpoint = `http://localhost:8080/`;

const logs: LOG_ENTRIES = [];

const config = { timeout: 10_000 };
logs.push(...checkConnection('Vite', url, config));
logs.push(...checkConnection('Localhost', devEndpoint, config));
logs.push(...checkConnection('GitHub', 'https://github.com', config));
logs.push(...checkFolder('_site', '_site'));

showLogs(logs, false);
