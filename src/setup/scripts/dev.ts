// 📦 internal dependencies
import {
    runNpm,
    shutdown,
    startApps,
    startProcesses,
    startEleventy,
    startVite,
    checkEnv,
    run,
} from '@robert.tools/task';
import { APPS } from './config';

// 🧩 types
import type { PROCESSES, TASKS } from '@robert.tools/task';

// ⚓ CONSTANTS
const processes: TASKS = [
    // startApp('api'),
    ...startApps(APPS),
    startEleventy(),
    startVite(),
    run('vite', ['build', '--config', 'vite.sw.config.ts', '--watch']),
    runNpm('health'),
];

if (!checkEnv(true)) process.exit(1); // stop when checks fail

// const name = getName();

// 🧪 CHECKS

const children: PROCESSES = startProcesses(processes);

process.on('SIGINT', () => shutdown(children));
process.on('SIGTERM', () => shutdown(children));
