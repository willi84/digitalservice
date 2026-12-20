import {
    _contentStatus,
    addHost,
    addLink,
    doSkip,
    getContentStatus,
    getStatus,
    getUrlsFromContent,
    printLog,
    skipCheck,
    updateUrls,
} from './utils';
import { reasons, T_OPEN, T_SKIPPED } from './utils.config';
import * as HTTP from '@robert.tools/http';
import * as CMD from '@robert.tools/cmd';
import * as UTIL from './utils';
import { LOG } from '@robert.tools/log';
import { getUrlUID } from '../../parse/parse';
import type { RESULT } from './../../../apps/api/index.d';
import { mockUrl } from './mock/mock';

const lastCheck = expect.any(String);

describe('✅ skipCheck()', () => {
    const FN = skipCheck;
    it('should not skip valid links', () => {
        expect(FN('https://example.com')).toEqual(reasons.valid_link);
        expect(FN('https://example.com#asdf')).toEqual(reasons.valid_link);
        expect(FN('https://example.com?x=y')).toEqual(reasons.valid_link);
        expect(FN('//example.com?x=y')).toEqual(reasons.no_protocol);
        expect(FN('  https://example.com?x=y \n ')).toEqual(reasons.valid_link);
    });
    it('should skip special links', () => {
        expect(FN('javascript:')).toEqual(reasons.JS);
        expect(FN('#foo')).toEqual(reasons.anchor);
        expect(FN('/')).toEqual(reasons.no_link);
        expect(FN('/foo')).toEqual(reasons.internal_link);
        expect(FN('mailto:test@example.com')).toEqual(reasons.mailto);
        expect(FN('tel:123456789')).toEqual(reasons.tel);
        expect(FN('foo bar.com')).toEqual(reasons.space_link);
    });
    it('should skip blacklisted links', () => {
        expect(FN('https://linkedin.com')).toEqual(reasons.skipped);
        expect(FN('https://www.linkedin.com')).toEqual(reasons.skipped);
    });
});

describe('✅ addHost()', () => {
    const FN = addHost;
    it('should add a host to the result', () => {
        const result: any = { hosts: {} };
        FN('https://foo.com', result);
        expect(result).toEqual({ hosts: { 'foo.com': 'https://foo.com' } });
    });
    it('should not overwrite an existing host', () => {
        const result: any = { hosts: { 'foo.com': 'https://foo.com' } };
        FN('http://foo.com', result);
        expect(result).toEqual({ hosts: { 'foo.com': 'https://foo.com' } });
    });
});
describe('✅ addLink()', () => {
    const FN = addLink;
    const urlID = 'foo.com';
    const url = 'https://foo.com';
    const ITEM = { status: '200', url, lastCheck, logs: [], ...T_OPEN };
    const EXPECTED = { links: { [urlID]: ITEM } };
    it('should add a link to the result', () => {
        const result: any = { links: {} };
        FN('200', url, result);
        expect(result).toEqual(EXPECTED);
    });
    it('should add a skipped link to the result', () => {
        const result: any = { links: {} };
        const logs = ['foo'];
        FN('200', url, result, logs, 'skipped');
        const urlID = 'foo.com';
        const ITEM = { status: '200', url, lastCheck, logs, ...T_SKIPPED };
        expect(result).toEqual({ links: { [urlID]: ITEM } });
    });
    it('should not overwrite an existing link', () => {
        const result: any = { links: { [urlID]: ITEM } };
        FN('404', url, result);
        expect(result).toEqual(EXPECTED);
    });
});
describe('✅ _contentStatus()', () => {
    const FN = _contentStatus;
    const base = 'https://foo.com';
    let spy: jest.SpyInstance;
    const mockItems: any = {
        'foo.com': { status: '200', content: 'some foo' },
        'external.com': { status: '202', content: 'ext cnt' },
    };
    beforeEach(() => {
        spy = jest
            .spyOn(HTTP, 'getResponse')
            .mockImplementation((url: string) => mockUrl(mockItems, url));
    });
    afterEach(() => {
        spy.mockRestore();
    });

    it('should return status and content for internal URLs', () => {
        const result: any = { base };
        const url = `${base}/page`;
        const statusContent = FN(url, result);
        expect(statusContent).toEqual({ status: '200', content: 'some foo' });
    });
    it('should return status for external URLs but no content', () => {
        const result: any = { base };
        const url = 'https://external.com';
        const statusContent = FN(url, result);
        expect(statusContent).toEqual({ status: '202', content: '' });
    });
    it('should return status 0 for invalid URLs', () => {
        const result: any = { base };
        const url = '/';
        const statusContent = FN(url, result);
        expect(statusContent).toEqual({ status: '0', content: '' });
    });
});
describe('✅ doSkip()', () => {
    const FN = doSkip;
    const extID = 'linkedin.com::foo';
    const url = 'linkedin.com/foo';
    const logs: string[] = [];
    const extItem = { status: '0', url, lastCheck, logs, ...T_SKIPPED };
    it('should skip a link that matches skipCheck', () => {
        const result: any = { links: {} };
        const skipped = FN(url, result);
        expect(skipped).toBe(true);
        const EXPECTED = { links: { [extID]: { ...extItem, ...T_SKIPPED } } };
        expect(result).toEqual(EXPECTED);
    });
    it('should not skip a valid link', () => {
        const result: any = { links: {} };
        const link = 'https://foo.com';
        const skipped = FN(link, result);
        expect(skipped).toBe(false);
        expect(result).toEqual({ links: {} });
    });
});
describe('✅ getUrls()', () => {
    const FN = getUrlsFromContent;
    const base = 'https://foo.com';
    const url = base;
    const logs: string[] = [];
    it('should extract URLs from main content', () => {
        const content = `<div id="main">
                            <a href="${base}/page1">link1</a>
                            <a href="${base}/page2">link2</a>
                        </div>`;
        const urls = FN(content);
        const EXPECTED = { urls: [`${base}/page1`, `${base}/page2`], logs };
        expect(urls).toEqual(EXPECTED);
    });
    it('should extract URLs from main content if not closing properly', () => {
        const content = `
                <section>
                    <div id="main">
                        <a href="${base}/page1">link1</a>
                        <a href="${base}/page2">link2</a>
                </section>
            `;
        const urls = FN(content);
        const logs = [
            'Main content not found in initial parse',
            '#Main found when fix closing tags',
        ];
        const EXPECTED = { urls: [`${base}/page1`, `${base}/page2`], logs };
        expect(urls).toEqual(EXPECTED);
    });
    it('should extract no URLs if no main content', () => {
        const content = `<div id="not-main">
                            <a href="${base}/page1">link1</a>
                            <a href="${base}/page2">link2</a>
                        </div>`;
        const urls = FN(content);
        const logs = [
            'Main content not found in initial parse',
            '#Main not found in source code',
        ];
        const EXPECTED = { urls: [], logs };
        expect(urls).toEqual(EXPECTED);
    });
    it('should extract no URLs if broken and no main', () => {
        const content = '<section data-broken="<div id="main">';
        const urls = FN(content);
        const logs = [
            'Main content not found in initial parse',
            '#Main was found in source code but not parsed correctly',
        ];
        const EXPECTED = { urls: [], logs };
        expect(urls).toEqual(EXPECTED);
    });
});
describe('✅ getStatus()', () => {
    const FN = getStatus;
    const host = 'foo.com';
    let spy: jest.SpyInstance;
    let spyCMD: jest.SpyInstance;
    const mockItems: any = {
        'foo.com': { status: '200', content: 'some foo' },
        'bar.com': { status: '404', content: 'blocked 200' },
        'lorem.com': { status: '403', content: 'blocked 403' },
    };
    beforeEach(() => {
        spy = jest
            .spyOn(HTTP, 'getResponse')
            .mockImplementation((url: string) => mockUrl(mockItems, url));
        spyCMD = jest
            .spyOn(CMD, 'command')
            .mockImplementation((query: string) => {
                if (query.includes('bar.com')) return '200';
                if (query.includes('lorem.com')) return '404';
                return '444';
            });
    });

    afterEach(() => {
        spy.mockRestore();
        spyCMD.mockRestore();
    });
    it('should return status from cache if available', () => {
        const result: any = { links: { [getUrlUID(host)]: { status: '200' } } };
        const statusItem = FN(host, result);
        expect(statusItem).toEqual({ status: '200', type: 'cached', logs: [] });
    });
    it('should check status if not in cache', () => {
        const result: any = { links: {} };
        const statusItem = FN('foo.com', result);
        const type = 'checked';
        expect(statusItem).toEqual({ status: '200', type, logs: [] });
    });
    it('should get 200 status from workaround ', () => {
        const result: any = { links: {} };
        const type = 'checked';
        const logs = [`Status=404 for URL: bar.com, activate workaround`];
        expect(FN('bar.com', result)).toEqual({ status: '200', type, logs });
    });
    it('should check 404 status from workaround', () => {
        const result: any = { links: {} };
        const type = 'checked';
        const logs = [`Status=403 for URL: lorem.com, activate workaround`];
        expect(FN('lorem.com', result)).toEqual({ status: '404', type, logs });
    });
    it('should check internal links', () => {
        const result: any = { links: {}, base: 'foo.com' };
        const statusItem = FN('/bla', result);
        const type = 'checked';
        const logs = [`URL "/bla" updated to: "foo.com/bla"`];
        expect(statusItem).toEqual({ status: '200', type, logs });
    });
    it('should handle URLs with whitespace', () => {
        const result: any = { links: {} };
        const input = ' foo.com ';
        const statusItem = FN(input, result);
        const type = 'checked';
        const logs = [`URL "${input}" contains whitespace/newlines`];
        expect(statusItem).toEqual({ status: '200', type, logs });
    });
});

describe('✅ getContentStatus()', () => {
    const FN = getContentStatus;
    let spy: jest.SpyInstance;
    let spyCMD: jest.SpyInstance;
    const mockItems: any = {
        'foo.com': { status: '200', content: 'some foo' },
        'bar.com': { status: '404', content: 'blocked 200' },
        'linkedin.com': { status: '403', content: 'blocked 403' },
    };
    beforeEach(() => {
        spy = jest
            .spyOn(HTTP, 'getResponse')
            .mockImplementation((url: string) => mockUrl(mockItems, url));
        spyCMD = jest.spyOn(CMD, 'command').mockReturnValue('777'); // FAKE to detect issues
    });

    afterEach(() => {
        spy.mockRestore();
        spyCMD.mockRestore();
    });
    it('should return actual status for skipped URLs', () => {
        const url = 'http://linkedin.com';
        const result = FN(url);
        expect(result).toEqual({ status: '0', content: '' });
    });
    it('should return actual status for other URLs', () => {
        const url = 'http://foo.com';
        const result = FN(url);
        expect(result).toEqual({ status: '200', content: 'some foo' });
    });
});
describe('✅ printLog()', () => {
    const FN = printLog;
    let spyOK: jest.SpyInstance;
    let spyWARN: jest.SpyInstance;
    let spyFAIL: jest.SpyInstance;
    const opts = { overwrite: true };
    const URL = 'http://example.com';
    const CTX = '[1/1]';
    beforeEach(() => {
        spyOK = jest.spyOn(LOG, 'OK').mockImplementation(() => {});
        spyWARN = jest.spyOn(LOG, 'WARN').mockImplementation(() => {});
        spyFAIL = jest.spyOn(LOG, 'FAIL').mockImplementation(() => {});
    });
    afterEach(() => {
        spyOK.mockRestore();
        spyWARN.mockRestore();
        spyFAIL.mockRestore();
    });
    it('should print logs for skipped', () => {
        FN('skipped', '0', URL, CTX, true);
        const EXPECTED = `[1/1] ⚪ Link skipped: "${URL}" [0]`;
        expect(spyWARN).toHaveBeenCalledWith(EXPECTED, opts);
    });
    it('should print logs for cache', () => {
        FN('cached', '200', URL, CTX);
        const EXPECTED = `[1/1] 🛢️ Link cached: "${URL}" [200]`;
        expect(spyOK).toHaveBeenCalledWith(EXPECTED, opts);
    });
    it('should print logs for fail', () => {
        FN('checked', '500', URL, CTX);
        const EXPECTED = `[1/1] 🔴 Link checked: "${URL}" [500]`;
        expect(spyFAIL).toHaveBeenCalledWith(EXPECTED, opts);
    });
    it('should print logs for warn', () => {
        FN('checked', '300', URL, CTX);
        const EXPECTED = `[1/1] 🟡 Link checked: "${URL}" [300]`;
        expect(spyWARN).toHaveBeenCalledWith(EXPECTED, opts);
    });
    it('should print logs for success', () => {
        FN('checked', '200', URL, CTX);
        const EXPECTED = `[1/1] 🟢 Link checked: "${URL}" [200]`;
        expect(spyOK).toHaveBeenCalledWith(EXPECTED, opts);
    });
});
describe('✅ updateUrls()', () => {
    const FN = updateUrls;
    let spy: jest.SpyInstance;
    let spyNetwork: jest.SpyInstance;
    const parentUrl = 'https://parent.url/foo';
    const parentBase = 'https://parent.url/';
    const externalUrl = 'https://external.url';
    const internalUrl = 'https://parent.url/bar';
    beforeEach(() => {
        spy = jest
            .spyOn(UTIL, 'getStatus')
            .mockReturnValue({ status: '200', type: 'checked', logs: [] });
        spyNetwork = jest.spyOn(CMD, 'command'); // FAKE to detect issues
    });
    afterEach(() => {
        spy.mockRestore();
        spyNetwork.mockRestore();
    });
    it('should update URLs in the result object', () => {
        const content = `
            <div id="main">
                <a href="${externalUrl}">Foo</a>
                <a href="${internalUrl}">Bar</a>
            </div>
        `;
        const pageID = getUrlUID(parentUrl);
        const extID = getUrlUID(externalUrl);
        const intID = getUrlUID(internalUrl);
        const result: any = {
            base: parentBase,
            pages: {
                [pageID]: { logs: [], linkIDs: [], url: parentUrl },
            },
            links: {},
        };
        FN(content, pageID, result);
        expect(result).toEqual({
            base: parentBase,
            pages: {
                [pageID]: { logs: [], linkIDs: [intID, extID], url: parentUrl },
            },
            links: {
                [extID]: {
                    url: externalUrl,
                    status: '-1',
                    type: 'open',
                    logs: [],
                    lastCheck: expect.any(String),
                },
                [intID]: {
                    url: internalUrl,
                    status: '200',
                    type: 'checked',
                    logs: [],
                    lastCheck: expect.any(String),
                },
            },
        });
        expect(spyNetwork).not.toHaveBeenCalled();
    });
});
