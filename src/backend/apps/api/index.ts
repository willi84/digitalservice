import { FS } from '@robert.tools/fs';
import { LOG } from '@robert.tools/log';
import { command } from '@robert.tools/cmd';
import type { RESULT, SITEMAP_ITEM } from './index.d';
import { createEntry } from '../../_shared/stats/stats';
import { getXMLNodeValue } from '../../_shared/parse/parse.js';
import { getUrlKey } from '@robert.tools/uri';
import { getNumFormatted, getTime } from '../../_shared/utils/utils';
import { proccessLinks } from '../../_shared/stats/utils/utils';

const isDev = process.env.NODE_ENV !== 'production';
const MAX: number = isDev ? 3 : 2000;
const MAX_DURATION = isDev ? 1 : 44; // 44 minutes
LOG.INFO(`Running in ${isDev ? 'development' : 'production'} mode. MAX:${MAX}`);
const args = process.argv;
const force = args.includes('force') || false;

const TARGET_FILE = 'src/_data/stats.json';

const main = (HOST: string, file: string) => {
    const base = HOST;
    const URL_SITEMAP = `${HOST}/sitemap.xml`;

    const start = Date.now();
    const xml = command(`curl -s ${URL_SITEMAP}`);

    // url and lastmod extraction from sitemap
    const links = getXMLNodeValue(xml, 'loc');
    const lastmods = getXMLNodeValue(xml, 'lastmod');
    const items: SITEMAP_ITEM[] = links.map((link, index) => ({
        url: link,
        lastmod: lastmods[index],
    }));

    let current: number = 0;
    const created = new Date().toISOString();
    const result: RESULT = { base, created, pages: {}, hosts: {}, links: {} };
    const urlKey = getUrlKey(base);
    result.hosts[urlKey] = base;
    for (const item of items) {
        const len = items.length;
        current += 1;
        const ctx = `[${getNumFormatted(current, len)}/${len}]`;
        const duration = Date.now() - start;
        if (duration && duration > MAX_DURATION * 60 * 1000) {
            LOG.INFO(`Duration exceeded ${MAX_DURATION} minutes, stopping .`);
            break;
        }
        // TODO: duration bigger 44min
        if (current >= MAX) {
            LOG.INFO(`Reached MAX limit of ${MAX}, stopping loop.`);
            break; // Exits the entire loop immediately
        } else {
            createEntry(result, item, 'sitemap', ctx);
        }
    }
    const duration = Date.now() - start;
    LOG.INFO(`Processed ${current} sitemap items in  [${duration}]`);
    
    LOG.INFO('check external links');
    const startExternal = Date.now();
    let external = 0;
    
    for (const urlKey in result.links) {
        const duration = Date.now() - start;
        if (duration && duration > MAX_DURATION * 60 * 1000) {
            LOG.INFO(`Duration exceeded ${MAX_DURATION} minutes, stopping .`);
            break;
        }
        const link = result.links[urlKey];
        if (link['type'] === 'open') {
            proccessLinks([link['url']], '', result, 'external', true);
            external += 1;
        }
    }
    // write result
    FS.writeFile(file, JSON.stringify(result, null, 2));
    const pagesCount = Object.keys(result.pages).length;
    LOG.INFO(`💰 Test JSON file written successfully [${pagesCount} pages].`);
    LOG.OK(`checked ${external} external links [${getTime(startExternal)}]`);
    LOG.INFO(`⏱️ Total execution time: ${getTime(start)}`);
};
const hasFile = FS.exists(TARGET_FILE);
if (!isDev || !hasFile || force) {
    const target = 'https://digitalservice.bund.de';
    main(target, TARGET_FILE);
} else {
    LOG.INFO(`Using existing stats file: ${TARGET_FILE}`);
}
