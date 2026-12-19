import { addPage, getPage, hasPage, updatePage } from './page';
import * as CMD from '@robert.tools/cmd';
import * as HTTP from '@robert.tools/http';
import * as UTIL from '../utils';
import { getUrlUID } from '../../../parse/parse';
import { mockUrl } from '../mock/mock';
import type { RESULT } from '../../../../apps/api/index.d';
import { LOG } from '@robert.tools/log';

const base = 'foo.url';
const pageID = getUrlUID(base);
const logs: string[] = [];
const tags: string[] = [];
const lastmod = '2024-06-01';
const created = '';
const initialResult = { base, created, pages: {}, hosts: {}, links: {} };

describe('✅ addPage()', () => {
    const FN = addPage;
    const tag = 'test';
    const tags = [tag];
    const _ = { lastmod: '2024-06-01', tags, logs: [], linkIDs: [] };
    const base = 'foo.com';
    let spy: jest.SpyInstance;
    let spyNetwork: jest.SpyInstance; // detect real network calls
    let spyHttp: jest.SpyInstance;
    const link = 'external.com';
    // const link = 'links.com';
    const contentMain = `<div id="main"><a href="${link}">${link}</a></div>`;
    const contentOther = `<div id="no"><a href="${link}">${link}</a></div>`;
    const mockItems: any = {
        'links.com': { status: '200', content: contentMain },
        'no-links.com': { status: '200', content: contentOther },
        'external.com': { status: '202', content: 'ext cnt' },
    };
    beforeEach(() => {
        spyNetwork = jest.spyOn(CMD, 'command');
        spyHttp = jest
            .spyOn(HTTP, 'getResponse')
            .mockImplementation((url: string) => mockUrl(mockItems, url));
        spy = jest
            .spyOn(UTIL, 'getStatus')
            .mockReturnValue({ status: '200', type: 'checked', logs: [] });
    });
    afterEach(() => {
        spy.mockRestore();
        spyHttp.mockRestore();
        spyNetwork.mockRestore();
    });
    it('should add a page with links', () => {
        const url = 'links.com';
        const result: any = { pages: {}, base: url };
        const item = { lastmod: '2024-06-01' };
        FN(result, item, tag, url);
        const id = getUrlUID(url);
        expect(spyNetwork.mock.calls.length).toEqual(0);
        expect(result.pages[id]).toEqual({ ..._, url, linkIDs: [link] });
    });
    it('should add a page with no links', () => {
        const url = 'no-links.com';
        const result: any = { pages: {}, base: url };
        const item = { lastmod: '2024-06-01' };
        FN(result, item, tag, url);
        const id = getUrlUID(url);
        const logs = [
            'Main content not found in initial parse',
            '#Main not found in source code',
        ];
        expect(result.pages[id]).toEqual({ ..._, url, logs });
        expect(spyNetwork.mock.calls.length).toEqual(0);
    });
    // TODO: should external addPage ?
    it('should add a page without links', () => {
        const url = 'external.com';
        const result: any = { pages: {}, base };
        const item = { lastmod: '2024-06-01' };
        FN(result, item, tag, url);
        const id = getUrlUID(url);
        expect(result.pages[id]).toEqual({ ..._, url, linkIDs: [] });
        expect(spyNetwork.mock.calls.length).toEqual(0);
    });
});
describe('✅ updatePage()', () => {
    const FN = updatePage;

    it('update existing array property', () => {
        const result: RESULT = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod: '', tags },
            },
        };
        FN(result, pageID, 'tags', 'foo');
        const EXPECTED = {
            ...result.pages[pageID],
            tags: ['foo'],
        };
        expect(result.pages[pageID]).toEqual(EXPECTED);
    });
    it('update existing array property', () => {
        const result: RESULT = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod, tags: [] },
            },
        };
        FN(result, pageID, 'tags', ['foo', 'bar']);
        const EXPECTED = {
            ...result.pages[pageID],
            tags: ['foo', 'bar'],
        };
        expect(result.pages[pageID]).toEqual(EXPECTED);
    });
    it('update non-existing array property', () => {
        const result: RESULT = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod, tags },
            },
        };
        FN(result, pageID, 'url', 'bar');
        const EXPECTED = {
            ...result.pages[pageID],
            url: 'bar',
        };
        expect(result.pages[pageID]).toEqual(EXPECTED);
    });
    it('update non-existing page', () => {
        const spy = jest.spyOn(LOG, 'WARN');
        const result: RESULT = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod: '', tags },
            },
        };
        FN(result, 'no-page', 'url', 'bar');
        const EXPECTED = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod: '', tags },
            },
        };
        expect(result).toEqual(EXPECTED);
        expect(spy).toHaveBeenCalledWith(
            `Page with ID "no-page" not found in result`
        );
    });
    it('update non-existing property', () => {
        const spy = jest.spyOn(LOG, 'WARN');
        const result: RESULT = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod, tags },
            },
        };
        FN(result, pageID, 'dd', 'bar');
        const EXPECTED = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod, tags },
            },
        };
        expect(result).toEqual(EXPECTED);
        expect(spy).toHaveBeenCalledWith(
            `Property "dd" not found in page [ID "${pageID}"]`
        );
    });
});
describe('getPage()', () => {
    const FN = getPage;
    it('returns the page property if it exists', () => {
        const result: RESULT = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: ['x'], logs, lastmod, tags },
            },
        };
        expect(FN(result, pageID, 'url')).toEqual(base);
        expect(FN(result, pageID, 'linkIDs')).toEqual(['x']);
    });
    it('returns undefined if the page property does not exist', () => {
        const result: RESULT = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod, tags },
            },
        };
        expect(FN(result, pageID, 'dd')).toEqual(undefined);
    });
    it('returns undefined if the page does not exist', () => {
        const result: RESULT = {
            ...initialResult,
            pages: {
                [pageID]: { url: base, linkIDs: [], logs, lastmod, tags },
            },
        };
        const page = FN(result, 'no-page', 'url');
        expect(page).toBeUndefined();
    });
});
describe('✅ hasPage()', () => {
    const FN = hasPage;
    const result: RESULT = {
        ...initialResult,
        pages: {
            [pageID]: { url: base, linkIDs: [], logs, lastmod, tags },
        },
    };
    it('returns true if the page exists', () => {
        expect(FN(result, pageID)).toBe(true);
    });
    it('returns false if the page does not exist', () => {
        expect(FN(result, 'no-page')).toBe(false);
    });
});
