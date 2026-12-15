// import 'vite/dynamic-import-polyfill'; // for prod mode
import { activateServiceWorkerCheck } from '@robert.tools/atom-sw-status';
import { activateValidatorTables } from './components/organisms/validator-table/validator-table';
// import { activateServiceWorkerCheck } from './components/atoms/status-sw/status-sw.atom';
import './_shared/index.css';

// const PROD = process.env.NODE_ENV === 'production';
// const VITE_ENABLE_SW = process.env.VITE_ENABLE_SW === 'true';

// activate in prod or explicitly with a flag FIXME
// const ENABLE_SERVICE_WORKER = PROD || VITE_ENABLE_SW;
const ENABLE_SERVICE_WORKER = true;

const initializeServiceWorker = async () => {
    if (!('serviceWorker' in navigator) || !ENABLE_SERVICE_WORKER) return;

    try {
        await navigator.serviceWorker.register('/sw.js');
        await navigator.serviceWorker.ready;
        activateServiceWorkerCheck();
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Service Worker registration failed:', error);
    }
};

void initializeServiceWorker();
activateValidatorTables();
