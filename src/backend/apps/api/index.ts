import { FS } from '@robert.tools/fs';
import { LOG } from '@robert.tools/log';
import { command } from '@robert.tools/cmd';
import type { SITEMAP_ITEM } from './index.d';
import { createEntry } from '../../_shared/stats/stats';
import { getXMLNodeValue } from '../../_shared/parse/parse.js';

const HOST = 'https://digitalservice.bund.de';
const URL_SITEMAP = 'https://digitalservice.bund.de/sitemap.xml';

const xml = command(`curl -s ${URL_SITEMAP}`);

// url and lastmod extraction from sitemap
const links = getXMLNodeValue(xml, 'loc');
const lastmods = getXMLNodeValue(xml, 'lastmod');
const items: SITEMAP_ITEM[] = links.map((link, index) => ({
    url: link,
    lastmod: lastmods[index],
}));
// const url = items[0];
// console.log(items);

const isDev = process.env.NODE_ENV !== 'production';

const MAX: number = isDev ? 10 : 2000;
LOG.INFO(`Running in ${isDev ? 'development' : 'production'} mode. MAX:${MAX}`);
let current: number = 0;
const result = {
    host: HOST,
    details: {},
};
items.forEach((item: SITEMAP_ITEM) => {
    if (current >= MAX) {
        return;
    }
    if (!item.url.startsWith(HOST)) {
        createEntry(result, item, 'external');
        return;
    }
    createEntry(result, item, 'main');
    LOG.INFO(`[${current + 1}/${MAX}] Processing URL: ${item.url}`);
    current += 1;
});
// console.log(result);
FS.writeFile('src/_data/stats.json', JSON.stringify(result, null, 2));
LOG.INFO('💰 Test JSON file written successfullyy.');
