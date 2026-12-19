import * as HTTP from '@robert.tools/http';
import * as CMD from '@robert.tools/cmd';
import { createEntry } from './stats';
import { T_CHECKED, T_OPEN } from './utils/utils.config';
import type { RESULT } from '../../apps/api/index.d';

const base = 'http://example.com';
const baseLinkedin = 'http://linkedin.com';
const hostID = 'example.com';
const hostIDLinkedin = 'linkedin.com';
const created = '';

const lastmod = '2024-06-01';
const urls = {
    bar: `${base}/bar`,
    foo: `${base}/foo`,
    lrm: `${base}/lrm`,
    lnk: `${baseLinkedin}/mustermann`,
};
const ids = {
    bar: `${hostID}::bar`,
    foo: `${hostID}::foo`,
    lrm: `${hostID}::lrm`,
    lnk: `${hostIDLinkedin}::mustermann`,
};
const links = {
    foo: urls.foo,
    bar: urls.bar,
    lnk: urls.lnk,
};
const _addLinks = (links: string[]) => {
    let content = '';
    for (const link of links) {
        content += `<a href="${link}">link</a>`;
    }
    return content;
};

const _addPage = (url: string, tags: string[] = [], linkIDs: string[] = []) => {
    return {
        lastmod,
        url,
        linkIDs,
        logs: [],
        tags,
    };
};

describe('createEntry', () => {
    let getHttpStatusValueSpy: jest.SpyInstance;
    let getResponseSpy: jest.SpyInstance;
    let getHttpItemSpy: jest.SpyInstance;
    let spyNetwork: jest.SpyInstance; // detect real network calls
    const FN = createEntry;
    beforeEach(() => {
        getHttpStatusValueSpy = jest
            .spyOn(HTTP, 'getHttpStatusValue')
            .mockImplementation(() => '200');
        getResponseSpy = jest
            .spyOn(HTTP, 'getResponse')
            .mockImplementation((url: string) => {
                if (url === urls.lrm) {
                    const link = _addLinks([links.foo, links.bar]);
                    const content = `content<div id="main"> with ${link}<div>`;
                    return { content, status: 200 };
                }
                const link = _addLinks([links.lnk]);
                const content = `content<div id="main"> with ${link}<div>`;

                return { content, status: 200 };
            });
        getHttpItemSpy = jest
            .spyOn(HTTP, 'getHttpItem')
            .mockImplementation(() => {
                return { content: '', status: '200' };
            });
        spyNetwork = jest.spyOn(CMD, 'command');
    });
    afterEach(() => {
        getHttpStatusValueSpy.mockClear();
        getResponseSpy.mockClear();
        getHttpItemSpy.mockClear();
        spyNetwork.mockRestore();
    });
    describe('top level', () => {
        const url = urls.lrm;
        const item = { url, lastmod };
        const lastCheck = expect.any(String);
        const stuff = { lastCheck, logs: [], ...T_CHECKED };
        const status = '200';
        const skip = { type: 'skipped', status: '0' };
        it('should create an entry with the correct status', () => {
            const result = { base, created, pages: {}, hosts: {}, links: {} };
            const tag = 'external';
            FN(result, item, tag);
            const EXPECTED: RESULT = {
                base,
                created,
                hosts: {
                    [hostID]: base,
                    // [hostIDLinkedin]: baseLinkedin,
                },
                pages: {
                    [ids.lrm]: _addPage(urls.lrm, [tag], [ids.foo, ids.bar]),
                    [ids.foo]: _addPage(urls.foo, ['sub'], [ids.lnk]),
                    [ids.bar]: _addPage(urls.bar, ['sub'], [ids.lnk]),
                },
                links: {
                    [ids.bar]: { ...stuff, status, url: urls.bar },
                    [ids.foo]: { ...stuff, status, url: urls.foo },
                    [ids.lrm]: { ...stuff, status, url: urls.lrm, ...T_OPEN },
                    [ids.lnk]: { ...stuff, ...skip, url: urls.lnk },
                },
            };
            expect(spyNetwork.mock.calls.length).toEqual(0);
            expect(result).toEqual(EXPECTED);
        });
        it('should create an entry with the correct status', () => {
            const result = { base, created, pages: {}, hosts: {}, links: {} };
            const item = { url: urls.foo, lastmod };
            FN(result, item, 'main');
            const EXPECTED = {
                base,
                created: '',
                hosts: {
                    [hostID]: base,
                    [hostIDLinkedin]: baseLinkedin,
                },
                pages: {
                    [ids.foo]: _addPage(urls.foo, ['main'], [ids.lnk]),
                    [ids.lnk]: _addPage(urls.lnk, ['external']),
                },
                links: {
                    [ids.foo]: { ...stuff, status, url: urls.foo, ...T_OPEN },
                    [ids.lnk]: { ...stuff, url: urls.lnk, ...skip },
                },
            };
            expect(spyNetwork.mock.calls.length).toEqual(0);
            expect(result).toEqual(EXPECTED);
        });
        it('should not update anything for the same page', () => {
            const item = { url: urls.foo, lastmod };
            const result = {
                base,
                created,
                hosts: {
                    [hostID]: base,
                    [hostIDLinkedin]: baseLinkedin,
                },
                pages: {
                    [ids.foo]: _addPage(urls.foo, ['main']),
                },
                links: {
                    [`${hostID}::foo`]: { ...stuff, status, url: urls.foo },
                },
            };
            FN(result, item, 'main');
            const EXPECTED = {
                base,
                created,
                hosts: {
                    [hostID]: base,
                    [hostIDLinkedin]: baseLinkedin,
                },
                pages: {
                    [ids.foo]: _addPage(urls.foo, ['main'], [ids.lnk]),
                    [ids.lnk]: _addPage(urls.lnk, ['external']),
                },
                links: {
                    [ids.foo]: { ...stuff, status, url: urls.foo },
                    [ids.lnk]: { ...stuff, ...skip, url: urls.lnk },
                },
            };
            expect(spyNetwork.mock.calls.length).toEqual(0);
            expect(result).toEqual(EXPECTED);
        });
    });
});
