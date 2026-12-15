import {
    install,
    activate,
    fetchHandler,
    sendVersion,
} from '@robert.tools/service-worker';

const VERSION = '5';
const CACHE_NAME = `digitalservice-v${VERSION}`;

const CORE_ASSETS = [
    '/',
    '/manifest.webmanifest',
    '/assets/logo.svg',
    // '/assets/logo.jpg', // FIXME
];
const self = globalThis as ServiceWorkerGlobalScope;

self.addEventListener('install', (event: ExtendableEvent) => {
    install(event, self, CACHE_NAME, CORE_ASSETS);
});

self.addEventListener('activate', (event: ExtendableEvent) => {
    activate(event, self, CACHE_NAME);
});

self.addEventListener('fetch', (event: FetchEvent) => {
    fetchHandler(event, self, CACHE_NAME);
});

self.addEventListener('message', (event: ExtendableMessageEvent) => {
    sendVersion(event);
});
