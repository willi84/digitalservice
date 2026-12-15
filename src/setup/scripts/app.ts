import {
    buildApp,
    checkEnv,
    shutdown,
    startProcesses,
} from '@robert.tools/task';

const arg = process.argv.slice(2);
const arg1 = arg[0];

// 🧩 types
import type { PROCESSES, TASKS } from '@robert.tools/task';

// ⚓ CONSTANTS
const processes: TASKS = [buildApp(arg1)];

// 🧪 CHECKS
if (!checkEnv()) process.exit(1); // stop when checks fail

const children: PROCESSES = startProcesses(processes);

process.on('SIGINT', () => shutdown(children));
process.on('SIGTERM', () => shutdown(children));
