import { LOG } from '@robert.tools/log';
import type { RESULT, SITEMAP_ITEM } from '../../apps/api/index.d';
import { getUrlUID } from '../parse/parse';
import { addPage, getPage, hasPage } from './utils/page/page';
import { addHost } from './utils/utils';

const getUrlFromLinkID = (linkID: string, result: RESULT) => {
    // TODO: has own prop
    if (result.links[linkID]) {
        return result.links[linkID].url;
    }
    return '';
};
const getUrls = (urlIDs: string[], result: RESULT) => {
    return urlIDs
        .map((id: string) => getUrlFromLinkID(id, result))
        .filter((url: string) => url !== '');
};

/**
 * 🎯 Creates an entry for the given sitemap item in the result.
 * @param {RESULT} result ➡️ the result object to update
 * @param {SITEMAP_ITEM} item ➡️ the sitemap item to create an entry for
 * @param {string} type ➡️ the type of the entry (default: 'external')
 * @param {string} ctx ➡️ the context string for logging
 * @returns {void} 📤 no return value
 */
export const createEntry = (
    result: RESULT,
    item: SITEMAP_ITEM,
    type: string = 'external',
    ctx: string = ''
) => {
    const opts = { overwrite: true };
    LOG.INFO(`${ctx} 🌐 Processing URL: ${item.url}`);
    const url = item.url;
    addHost(url, result);
    // TODO: doSkip ?
    const pageId = getUrlUID(url);
    addPage(result, item, type, url);
    if (hasPage(result, pageId)) {
        LOG.OK(`${ctx} 🌐 Processing URL: ${item.url}`, opts);
    } else {
        LOG.FAIL(`${ctx} 🌐 Failed to process URL: ${item.url}`, opts);
    }
    const id = getUrlUID(url);
    const linkIDs = getPage(result, id, 'linkIDs');
    const urls: string[] = getUrls(linkIDs, result);
    // let i = 0;
    // const opts = { overwrite: true };
    for (const subUrl of urls) {
        // if (!skipCheck(subUrl).valid) continue;
        const subID = getUrlUID(subUrl);
        const isInternal = subUrl.startsWith(result.base);
        if (isInternal) {
            // console.log(subUrl)
            if (!hasPage(result, subID)) {
                addPage(result, item, 'sub', subUrl);
            }
        } else {
            addHost(subUrl, result);
            if (!hasPage(result, subID)) {
                addPage(result, item, 'external', subUrl);
            }
        }
    }
};
