import { LOG } from '@robert.tools/log';
import type { RESULT } from '../../../apps/api/index.d';
import { getHostUID, getHostUri, getUrlUID } from '../../parse/parse';
import type { CHECK_ITEM, CHECK_TYPE, URL_LOG } from './utils.d';
import {
    getHttpItem,
    getHttpStatusValue,
    getResponse,
} from '@robert.tools/http';
import type { STATUS_ITEM, CONTENT_STATUS, REASON, LogType } from './utils.d';
import { HTTP_OPTIONS, NOT_CHECK } from '../../../apps/api/index.config';
import { command } from '@robert.tools/cmd';
import { CHECKS_SKIP, CONTENT_SKIP, reasons } from './utils.config';
import { getHostname } from '@robert.tools/uri';
import type { URI } from '@robert.tools/typings';
import { updatePage } from './page/page';
import { addProp, getNumFormatted } from '../../utils/utils';

const HTMLParser = require('node-html-parser');

export const checking = (str: string, CHECKS: CHECK_ITEM[]): any => {
    let result = undefined;

    for (const item of CHECKS) {
        let isTrue = false;

        switch (item.type) {
            case 'equals':
                isTrue = str === item.value;
                break;
            case 'starts':
                isTrue = str.startsWith(item.value);
                break;
            case 'regex':
                isTrue = new RegExp(item.value).test(str);
                break;
        }

        if (isTrue) {
            result = item.result;
            break;
        }
    }

    return result;
};

/**
 * 🎯 Determines if a URL should be skipped based on various rules
 * @param {string} url ➡️ the URL to check
 * @returns {string} 📤 the reason for skipping or valid link
 */
export const skipCheck = (url: string): REASON => {
    let str = url.trim();
    let skipped = false;
    const host = getHostname(str);
    for (const blacklisted of NOT_CHECK) {
        if (host.startsWith(blacklisted)) {
            skipped = true;
            break;
        }
    }
    if (skipped) return reasons.skipped;

    const result = checking(str, CHECKS_SKIP);
    if (result !== undefined) return result;

    return reasons.valid_link; // default is valid
};

/**
 * 🎯 Adds a host to the result object if it does not already exist
 * @param {string} url ➡️ the URL of the host
 * @param {RESULT} result ➡️ the result object containing hosts
 * @returns {void} 📤 nothing
 */
export const addHost = (url: string, result: RESULT): void => {
    const hostID = getHostUID(url);
    const hostUri = getHostUri(url);
    addProp(result.hosts, hostID, hostUri);
};
/**
 * 🎯 Adds a link to the result object if it does not already exist
 * @param {string} status ➡️ the status of the link
 * @param {string} url ➡️ the URL of the link
 * @param {RESULT} result ➡️ the result object containing links
 * @param {string[]} logs ➡️ an array of log messages
 * @param {boolean} skipped ➡️ whether the link is skipped
 * @returns {void} 📤 nothing
 */
export const addLink = (
    status: string,
    url: string,
    result: RESULT,
    logs: string[] = [],
    type: CHECK_TYPE = 'open',
    overwrite: boolean = false
): void => {
    const lastCheck = new Date().toISOString();
    const urlID = getUrlUID(url);
    const value = { status, url, lastCheck, logs, type };
    addProp(result.links, urlID, value, overwrite);
    // addHost(url, result);
};
/**
 * 🎯 Gets the content status of a URL
 * @param {string} url ➡️ the URL to check
 * @param {RESULT} result ➡️ the result object containing the base URL
 * @returns {CONTENT_STATUS} 📤 an object containing the status and content of the URL
 *
 * @network 🌐 Performs an external HTTP request.
 */
export const _contentStatus = (url: string, result: RESULT): CONTENT_STATUS => {
    if (!skipCheck(url).valid) return CONTENT_SKIP;
    const isInternal = url.startsWith(result.base);
    let content = '';
    if (isInternal) {
        return getContentStatus(url);
    } else {
        const status = getHttpStatusValue(url, HTTP_OPTIONS);
        return { status, content };
    }
};
/**
 * 🎯 Determines if a link should be skipped based on the context and result object
 * @param {URI} link ➡️ the link to check
 * @param {RESULT} result ➡️ the result object containing the base URL
 * @param {string} ctx ➡️ the context string
 * @returns {boolean} 📤 whether the link should be skipped
 */
export const doSkip = (link: URI, result: RESULT): boolean => {
    const skipped = skipCheck(link);
    const logs: string[] = [];
    if (!skipped.valid) {
        addLink('0', link, result, logs, 'skipped');
        return true;
    }
    return false;
};
/**
 * 🎯 extract URLs from HTML content
 * @param {string} content ➡️ the HTML content
 * @param {string} pageID ➡️ the ID of the page containing the content
 * @param {RESULT} result ➡️ the result object
 * @returns {URL_LOG} 📤 an array of extracted URLs
 */
export const getUrlsFromContent = (content: string): URL_LOG => {
    const logs: string[] = [];
    const root = HTMLParser.parse(content, {});
    let main = root.querySelector('#main');
    if (!main) {
        logs.push('Main content not found in initial parse');
        const root2 = HTMLParser.parse(content, {
            parseNoneClosedTags: true,
        });
        main = root2.querySelector('#main');
        if (!main) {
            const hasMain = content.indexOf('<div id="main">') !== -1;
            let msg = '#Main not found in source code';
            if (hasMain) {
                msg = `#Main was found in source code but not parsed correctly`;
            }
            logs.push(msg);
            return { urls: [], logs };
        } else {
            const msg = `#Main found when fix closing tags`;
            logs.push(msg);
        }
    }
    const urls: URI[] = main
        .querySelectorAll('a')
        .map((a: any) => a.getAttribute('href'));
    return { urls, logs };
};
/**
 * 🎯 get the status of a URL, either from cache or by checking it directly
 * @param {string} input ➡️ the URL to check
 * @param {RESULT} result ➡️ the result object containing cached links
 * @returns {STATUS_ITEM} 📤 the status item for the URL
 *
 * @network 🌐 Performs an external HTTP request.
 */
export const getStatus = (input: string, result: RESULT): STATUS_ITEM => {
    const logs: string[] = [];
    let url = input.trim();

    // url has whitespaces
    if (/\s/.test(input)) {
        logs.push(`URL "${input}" contains whitespace/newlines`); // Warning
    }

    if (url.match(/^\/[^\/]/)) {
        url = result.base + url;
        logs.push(`URL "${input}" updated to: "${url}"`);
    }
    const linkItem = result.links[getUrlUID(url)];
    if (linkItem && linkItem.type !== 'open') {
        const status = linkItem.status;
        return { status, type: 'cached', logs };
    }
    const item = getHttpItem(url, HTTP_OPTIONS);
    const { status } = item;
    if (status !== '200') {
        logs.push(`Status=${status} for URL: ${url}, activate workaround`); // INFO

        const query = `curl -L -b "" -s -o /dev/null -w "%{http_code}" ${url}`;
        const response = command(query);
        return { status: response.trim(), type: 'checked', logs };
    }
    return { status, type: 'checked', logs };
};
/**
 * 🎯 description
 * @param {string} url ➡️ the URL of the page
 * @returns {CONTENT_STATUS} 📤 a result
 *
 * @network 🌐 Performs an external HTTP request.
 */
export const getContentStatus = (url: string): CONTENT_STATUS => {
    const isSkipped = skipCheck(url);
    if (!isSkipped.valid) return CONTENT_SKIP;
    const response = getResponse(url, HTTP_OPTIONS);
    return { status: `${response.status}`, content: response.content };
};

/**
 * 🎯 prints a log message based on the link status and type
 * @param {string} type ➡️ the type of the link status ('skipped', 'cache', 'checked')
 * @param {string} status ➡️ the HTTP status code of the link
 * @param {string} link ➡️ the URL of the link
 * @param {string} ctx ➡️ the context string for logging
 * @returns {void} 📤 nothing is returned
 */
export const printLog = (
    type: CHECK_TYPE,
    status: string,
    link: string,
    ctx: string,
    overwrite: boolean = true,
    start: number = -1
): void => {
    let logStatus: LogType = 'OK';
    let emoji = ' ';
    const opts = { overwrite };
    if (type === 'skipped') {
        logStatus = 'WARN';
        emoji = '⚪';
    } else {
        let statusNum = parseInt(status, 10);
        logStatus = status === '200' ? 'OK' : statusNum < 400 ? 'WARN' : 'FAIL';
        emoji = status === '200' ? '🟢' : statusNum < 400 ? '🟡' : '🔴';
        if (type === 'cached') {
            emoji = '🛢️';
        }
    }
    const duration = start !== -1 ? ` [${new Date().getTime() - start}ms]` : '';
    const base = `${ctx} ${emoji} Link ${type}: "${link}" [${status}]${duration}`;
    LOG[logStatus](`${base}`, opts);
};

export const proccessLinks = (
    links: string[],
    pageID: string,
    result: RESULT,
    linkType: string,
    forceCheck: boolean = false
) => {
    let i = 0;
    const len = links.length;
    for (const link of links) {
        let start = new Date().getTime();
        if (pageID !== '') {
            updatePage(result, pageID, 'linkIDs', getUrlUID(link));
        }
        const logs: string[] = [];
        const ctx = `[${getNumFormatted(i + 1, len)}/${len}]`;
        i += 1;
        if (linkType === 'external') {
            const linkUID = getUrlUID(link);
            if (forceCheck && result.links[linkUID]?.type === 'open') {
                LOG.INFO(`${ctx} 🔎 checking ${linkType} link: ${link}`);
                const statusItem = getStatus(link, result);
                const { status, type } = statusItem;
                addLink(status, link, result, logs, type, true);
                printLog(linkType, status, link, ctx, true, start);
            } else {
                const status = '-1';
                addLink(status, link, result, logs, 'open');
            }
        } else if (linkType === 'skipped') {
            const status = '0';
            // LOG.INFO(`${ctx} 🔎 checking ${linkType} link: ${link}`);
            addLink(status, link, result, logs, linkType);
            printLog(linkType, status, link, ctx, false, start);
        } else {
            LOG.INFO(`${ctx} 🔎 checking ${linkType} Link: ${link}`);
            const statusItem = getStatus(link, result);
            const { status, type } = statusItem;
            addLink(status, link, result, logs, type);
            // printLog(type, status, link, ctx, false, start);
            printLog(type, status, link, ctx, true, start);
        }
    }
};

const isInternal = (link: URI, base: URI) => link.startsWith(base);
const isValid = (link: URI) => skipCheck(link).valid;
export const filterLinks = (type: string, base: URI, urls: string[]) => {
    let internal = true;
    let valid = true;
    switch (type) {
        case 'external':
            internal = false;
            break;
        case 'skipped':
            internal = false;
            valid = false;
            break;
        default:
        // internal
    }
    return urls.filter(
        (link) => isInternal(link, base) === internal && isValid(link) === valid
    );
};

/**
 * 🎯 updates the URLs in the result object based on the content of a page
 * @param {string} content ➡️ the HTML content of the page
 * @param {string} pageID ➡️ the related ID of the page
 * @param {RESULT} result ➡️ the result object
 * @returns {void} 📤 nothing is returned
 */
export const updateUrls = (content: string, pageID: string, result: RESULT) => {
    const { urls, logs } = getUrlsFromContent(content);
    updatePage(result, pageID, 'logs', logs);
    const base = result.base;
    const internalLinks: string[] = filterLinks('internal', base, urls);
    const externalLinks: string[] = filterLinks('external', base, urls);
    const skippedLinks: string[] = filterLinks('skipped', base, urls);
    LOG.INFO(
        `👉 Found ${urls.length} links in main content from [${pageID}] [internal: ${internalLinks.length}, external: ${externalLinks.length}, skipped: ${skippedLinks.length}]`
    );
    proccessLinks(skippedLinks, pageID, result, 'skipped');
    proccessLinks(internalLinks, pageID, result, 'checked');
    proccessLinks(externalLinks, pageID, result, 'external');
};
