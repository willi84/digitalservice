const ua = 'Mozilla/5.0';
const method = 'GET';
const timeout = 2000; // example timeout value in milliseconds
// const HTTP_OPTIONS = { forwarding: true, showLog: true, ua };
export const HTTP_OPTIONS = {
    forwarding: true,
    showLog: false,
    ua,
    method,
    timeout,
};

export const logConfig: Partial<Record<string, boolean>> = {
    skipped: true,
};
export const NOT_CHECK = ['linkedin.com', 'youtube-nocookie.com'];
