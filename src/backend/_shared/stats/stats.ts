import { LOG } from '@robert.tools/log';
import type {
    RESULT,
    SITEMAP_ITEM,
    CREATE_ENTRY_OPTS,
} from '../../apps/api/index.d';
import { getURLID } from '../parse/parse';
import { getHttpStatusValue, getResponse } from '@robert.tools/http';

const HTMLParser = require('node-html-parser');
const ua = 'Mozilla/5.0';
const method = 'GET';
const HTTP_OPTIONS = { forwarding: true, showLog: true, ua, method };

const NOT_CHECK = [
    'mailto:',
    'tel:',
    // 'https://www.linkedin.com',
    'https://youtube-nocookie.com',
];

const getStatus = (url: string) => {
    for (const prefix of NOT_CHECK) {
        if (url.startsWith(prefix)) {
            return '0';
        }
    }
    return getHttpStatusValue(url, HTTP_OPTIONS);
};
const getContentStatus = (url: string) => {
    for (const prefix of NOT_CHECK) {
        if (url.startsWith(prefix)) {
            return { status: '0', content: '' };
        }
    }
    const response = getResponse(url, HTTP_OPTIONS);
    return { status: `${response.status}`, content: response.content };
};

const updateUrls = (content: string, url: string, result: RESULT) => {
    const urlID = getURLID(url, result.host);
    const root = HTMLParser.parse(content, {});
    let main = root.querySelector('#main');
    if (!main) {
        LOG.WARN(`Main content not found for URL: ${url}`);
        const root2 = HTMLParser.parse(content, {
            parseNoneClosedTags: true,
        });
        main = root2.querySelector('#main');
        if (!main) {
            LOG.WARN(`Main content still not found for URL: ${url}`);
            return;
        } else {
            const msg = `#Main found when fix closing tags`;
            result.details[urlID].logs.push(msg);
        }
    }
    const urls = main
        .querySelectorAll('a')
        .map((a: any) => a.getAttribute('href'));
    result.details[urlID]['urls'] = urls;
};

export const createEntry = (
    result: RESULT,
    item: SITEMAP_ITEM,
    type: string = 'external',
    opts: CREATE_ENTRY_OPTS = {}
) => {
    // const noContent = opts['noContent'] ?? false;
    const HOST = result.host;
    const urlID = getURLID(item.url, HOST);
    let content: string = '';
    if (!result.details[urlID]) {
        result.details[urlID] = {
            lastmod: item.lastmod,
            url: item.url,
            id: urlID,
            tags: [type],
            logs: [],
            stats: { all: 1, referenced: 0 },
            status: '0',
            urls: [],
        };
        if (type === 'external') {
            result.details[urlID]['status'] = getStatus(item.url);
        } else {
            const { status, content: c } = getContentStatus(item.url);
            content = c;
            result.details[urlID]['status'] = status;
        }
        updateUrls(content, item.url, result);
    } else {
        if (!result.details[urlID]['tags'].includes(type)) {
            result.details[urlID]['tags'].push(type);
        }
        // TODO: handle internal and external
        // console.log(result.details[urlID])
        // const { content: c } = getContentStatus(item.url);
        // content = c;
        // content
        result.details[urlID]['stats']['all'] += 1;
    }
    // updateUrls(content, item.url, result);
    for (const url of result.details[urlID]['urls']) {
        const start = new Date().getTime();
        if (url.startsWith(HOST)) {
            const suburlID = getURLID(url, HOST);
            if (!result.details[suburlID]) {
                const status = getStatus(url);
                result.details[suburlID] = {
                    lastmod: item.lastmod,
                    url,
                    id: suburlID,
                    tags: ['sub'],
                    logs: [],
                    stats: { all: 1, referenced: 1 },
                    status,
                    urls: [],
                };
            } else {
                result.details[suburlID]['stats']['referenced'] += 1;
            }
        } else {
            const suburlID = getURLID(url, HOST);
            if (!result.details[suburlID]) {
                const status = getStatus(url);
                result.details[suburlID] = {
                    lastmod: item.lastmod,
                    url,
                    id: suburlID,
                    tags: ['external'],
                    logs: [],
                    stats: { all: 1, referenced: 1 },
                    status,
                    urls: [],
                };
            } else {
                result.details[suburlID]['stats']['referenced'] += 1;
            }
        }
        const end = new Date().getTime();
        LOG.INFO(`Processed URL ${url} in ${end - start}ms`);
    }
};
