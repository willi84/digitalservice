import type { CHECK_ITEM, REASON } from './utils.d';

export const reasons: { [key: string]: REASON } = {
    JS: { text: 'JavaScript link', valid: false },
    anchor: { text: 'Anchor link', valid: false },
    internal_link: { text: 'Internal link', valid: true },
    no_link: { text: 'no link', valid: false },
    space_link: { text: 'Space link', valid: true },
    no_protocol: { text: 'No protocol', valid: true },
    valid_link: { text: 'Valid link', valid: true },
    mailto: { text: 'Mailto link', valid: false },
    tel: { text: 'Telephone link', valid: false },
    skipped: { text: 'Skipped link from blacklist', valid: false },
};

export const T_CHECKED = { type: 'checked' };
export const T_CACHED = { type: 'cached' };
export const T_OPEN = { type: 'open' };
export const T_SKIPPED = { type: 'skipped' };

export const CONTENT_SKIP = { status: '0', content: '' };

// TODO: make configurable from outside
export const CHECKS_SKIP: CHECK_ITEM[] = [
    { type: 'equals', value: '/', result: reasons.no_link },
    { type: 'starts', value: 'javascript:', result: reasons.JS },
    { type: 'starts', value: '#', result: reasons.anchor },
    { type: 'starts', value: '//', result: reasons.no_protocol },
    { type: 'starts', value: '/', result: reasons.internal_link },
    { type: 'starts', value: 'mailto:', result: reasons.mailto },
    { type: 'starts', value: 'tel:', result: reasons.tel },
    { type: 'equals', value: '', result: reasons.internal_link },
    { type: 'regex', value: '\\s', result: reasons.space_link }, // check url for whitespaces and breaks
];
