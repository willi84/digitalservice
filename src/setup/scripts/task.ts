// 📦 internal dependencies
import {
    getArgs,
    getName,
    shutdown,
    startProcesses,
    checkEnv,
    runTask,
} from '@robert.tools/task';

// 🧩 types
import type { PROCESSES, TASKS } from '@robert.tools/task';
import type { $string } from '@robert.tools/typings';

const name: $string = getName();

if (!checkEnv() || !name) process.exit(1); // stop when checks fail

// ⚓ CONSTANTS
const args = getArgs();

const processes: TASKS = [runTask(name, args)];

// 🧪 CHECKS

const children: PROCESSES = startProcesses(processes);

process.on('SIGINT', () => shutdown(children));
process.on('SIGTERM', () => shutdown(children));
