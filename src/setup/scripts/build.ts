// 📦 internal dependencies
import {
    shutdown,
    startProcesses,
    buildApps,
    startEleventy,
    startVite,
    checkEnv,
} from '@robert.tools/task';
import { APPS } from './config';

// 🧩 types
import type { PROCESSES, TASKS } from '@robert.tools/task';

// ⚓ CONSTANTS
const processes: TASKS = [
    ...buildApps(APPS),
    startVite('build', 'vite.config.ts'),
    startVite('build', 'vite.sw.config.ts'),
    startEleventy(false),
];

// 🧪 CHECKS
if (!checkEnv()) process.exit(1); // stop when checks fail

const children: PROCESSES = startProcesses(processes);

process.on('SIGINT', () => shutdown(children));
process.on('SIGTERM', () => shutdown(children));
