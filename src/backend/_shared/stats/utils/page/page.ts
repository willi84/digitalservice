import { getUrlUID } from '../../../parse/parse';
import { _contentStatus, addLink, updateUrls } from '../utils';
import type { PAGE_ITEM, RESULT } from '../../../../apps/api/index.d';
import { LOG } from '@robert.tools/log';
import { addProp } from '../../../utils/utils';

/**
 * 🎯 add a page to the result object with the specified tag and content
 * @param {RESULT} result ➡️ the result object to update
 * @param {any} item ➡️ the page item containing metadata
 * @param {string} tag ➡️ the tag to associate with the page
 * @param {string} url ➡️ the URL of the page
 * @returns {void} 📤 nothing
 *
 * @network 🌐 Performs an external HTTP request.
 */
export const addPage = (
    result: RESULT,
    item: any,
    tag: string,
    url: string
): void => {
    const { status, content } = _contentStatus(url, result);
    addLink(status, url, result);
    const pageID = getUrlUID(url);
    const defaultPage = {
        lastmod: item.lastmod,
        url,
        tags: [],
        logs: [],
        linkIDs: [],
    };
    addProp(result.pages, pageID, defaultPage);
    addProp(result, 'links', {}); // add if not exists
    // TODO : hier
    // if (content !== '' && isInternal) {
    if (content && content !== '') {
        updateUrls(content, pageID, result);
    }
    if (!result.pages[pageID]['tags'].includes(tag)) {
        result.pages[pageID]['tags'].push(tag);
    }
};
/**
 * 🎯 Safeguard: update a page property in the result object
 * @param {RESULT} result ➡️ the result object containing pages
 * @param {string} pageID ➡️ the ID of the page to update
 * @param {string} property ➡️ the property of the page to update
 * @param {any} value ➡️ the value to set for the property
 * @returns {void} 📤 nothing
 */
export const updatePage = (
    result: RESULT,
    pageID: string,
    property: string,
    value: any
): void => {
    const page: PAGE_ITEM = result.pages[pageID];
    if (!page) {
        LOG.WARN(`Page with ID "${pageID}" not found in result`);
        return;
    }
    if (!page.hasOwnProperty(property)) {
        LOG.WARN(`Property "${property}" not found in page [ID "${pageID}"]`);
        return;
    }
    const isArray = Array.isArray(value);
    switch (property) {
        case 'tags':
            if (isArray) {
                page.tags.push(...value);
            } else {
                page.tags.push(value);
            }
            break;
        case 'linkIDs':
            if (isArray) {
                page.linkIDs.push(...value);
            } else {
                page.linkIDs.push(value);
            }
            break;
        case 'logs':
            if (isArray) {
                page.logs.push(...value);
            } else {
                page.logs.push(value);
            }
            break;
        default:
            page.url = value;
            break;
    }
};

/**
 * 🎯 Safeguard: get a page property from the result object
 * @param {RESULT} result ➡️ the result object containing pages
 * @param {string} pageID ➡️ the ID of the page object
 * @param {string} property ➡️ the property of the page object
 * @returns {any} 📤 the value of the property or undefined if not found
 */
export const getPage = (
    result: RESULT,
    pageID: string,
    property: string
): any => {
    const page: PAGE_ITEM = result.pages[pageID];
    if (!page) {
        LOG.WARN(`Page with ID "${pageID}" not found in result`);
        return undefined;
    }
    if (!page.hasOwnProperty(property)) {
        LOG.WARN(`Property "${property}" not found in page [ID "${pageID}"]`);
        return undefined;
    }
    let value: any = undefined;
    const isArray = ['tags', 'linkIDs', 'logs'].includes(property);
    const item = page[property as keyof PAGE_ITEM];
    if (isArray) {
        value = item || [];
    } else {
        value = item;
    }
    return value;
};
/**
 * 🎯 Safeguard: check if a page exists in the result object
 * @param {RESULT} result ➡️ the result object containing pages
 * @param {string} pageID ➡️ the ID of the page to check
 * @returns {boolean} 📤 true if the page exists, false otherwise
 */
export const hasPage = (result: RESULT, pageID: string): boolean => {
    return result.pages.hasOwnProperty(pageID) || false;
};
