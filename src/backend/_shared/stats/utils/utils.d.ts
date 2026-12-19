export type CHECK_TYPE = 'open' | 'checked' | 'skipped' | 'cached' | 'external';
export type STATUS_ITEM = {
    status: string;
    type: CHECK_TYPE;
    logs: string[];
};

export type CONTENT_STATUS = {
    status: string;
    content: string;
};
export type REASON = {
    text: string;
    valid: boolean;
};
// TODO: get from log lib
export type LogType = 'OK' | 'WARN' | 'FAIL';

export type CHECK_TYPES = 'equals' | 'starts' | 'regex';
export type CHECK_ITEM = { type: CHECK_TYPES; value: any; result: any };
export type URL_LOG = {
    urls: string[];
    logs: string[];
};
