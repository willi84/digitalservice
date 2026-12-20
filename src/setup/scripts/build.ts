// 📦 internal dependencies
import {
    buildApps,
    checkEnv,
    shutdown,
    startEleventy,
    startVite,
} from '@robert.tools/task';
import { spawn } from 'node:child_process';
import { APPS } from './config';

// 🧩 types
import type { ChildProcess } from 'node:child_process';
import type { TASKS } from '@robert.tools/task';
import { LOG } from '@robert.tools/log';

// ⚓ CONSTANTS
const processes: TASKS = [
    ...buildApps(APPS),
    startVite('build', 'vite.config.ts'),
    startVite('build', 'vite.sw.config.ts'),
    startEleventy(false),
];

const children: ChildProcess[] = [];

const runProcess = (command: string, args: string[]): Promise<void> =>
    new Promise((resolve, reject) => {
        const child = spawn(command, args, {
            stdio: 'inherit',
        });

        children.push(child);

        child.once('error', reject);

        child.once('close', (code, signal) => {
            const index = children.indexOf(child);
            if (index !== -1) children.splice(index, 1);

            if (code === 0) {
                resolve();
                return;
            }

            reject(
                new Error(
                    `${command} stopped with ${
                        signal ? `signal ${signal}` : `exit code ${code}`
                    }`
                )
            );
        });
    });

const runProcessesSequentially = async (tasks: TASKS): Promise<void> => {
    for (const { command, args } of tasks) {
        if (command) await runProcess(command, args);
    }
};

const stop = (): void => {
    shutdown(children);
};

// 🧪 CHECKS
if (!checkEnv()) process.exit(1);

process.once('SIGINT', stop);
process.once('SIGTERM', stop);

runProcessesSequentially(processes).catch((error: unknown) => {
    shutdown(children);
    LOG.FAIL(error as string);
    process.exitCode = 1;
});
