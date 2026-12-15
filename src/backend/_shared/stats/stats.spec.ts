import * as HTTP from '@robert.tools/http';
import { createEntry } from './stats';

const host = 'http://example.com';
const lastmod = '2024-06-01';
const link = `<a href="${host}/foo">link</a>`;
const link2 = `<a href="${host}/bar">link</a>`;

describe('createEntry', () => {
    let getHttpStatusValueSpy: jest.SpyInstance;
    let getResponseSpy: jest.SpyInstance;
    const content = `content<div id="main"> with ${link}${link2}<div>`;
    const FN = createEntry;
    const BASE_FOO = { lastmod, id: 'foo', status: '200', url: `${host}/foo` };
    const BASE_BAR = { lastmod, id: 'bar', status: '200', url: `${host}/bar` };
    let result = { host, details: {} };
    beforeEach(() => {
        getHttpStatusValueSpy = jest
            .spyOn(HTTP, 'getHttpStatusValue')
            .mockImplementation(() => '200');
        getResponseSpy = jest
            .spyOn(HTTP, 'getResponse')
            .mockImplementation(() => ({ content, status: 200 }));
    });
    afterEach(() => {
        getHttpStatusValueSpy.mockClear();
        getResponseSpy.mockClear();
        result = { host, details: {} };
    });
    describe('top level', () => {
        const url = `${host}/foo`;
        const item = { url, lastmod };
        it('should create an entry with the correct status', () => {
            FN(result, item, 'external');
            const EXPECTED = {
                host,
                details: {
                    foo: {
                        ...BASE_FOO,
                        tags: ['external'],
                        stats: { all: 1, referenced: 0 },
                        urls: [],
                    },
                },
            };
            expect(result).toEqual(EXPECTED);
        });
        it('should create an entry with the correct status', () => {
            FN(result, item, 'main');
            const EXPECTED = {
                host,
                details: {
                    foo: {
                        ...BASE_FOO,
                        tags: ['main'],
                        stats: { all: 1, referenced: 1 },
                        urls: [`${host}/foo`, `${host}/bar`],
                    },
                    bar: {
                        ...BASE_BAR,
                        tags: ['sub'],
                        stats: { all: 1, referenced: 1 },
                        urls: [],
                    },
                },
            };
            expect(result).toEqual(EXPECTED);
        });
        it('should update an entry with the correct status', () => {
            const result = {
                host,
                details: {
                    foo: {
                        ...BASE_FOO,
                        tags: ['external'],
                        stats: { all: 1, referenced: 1 },
                        urls: [],
                    },
                },
            };
            FN(result, item, 'external');
            const EXPECTED = {
                host,
                details: {
                    foo: {
                        ...BASE_FOO,
                        tags: ['external'],
                        stats: { all: 2, referenced: 2 },
                        urls: [`${host}/foo`, `${host}/bar`],
                    },
                    bar: {
                        ...BASE_BAR,
                        tags: ['sub'],
                        stats: { all: 1, referenced: 1 },
                        urls: [],
                    },
                },
            };
            expect(result).toEqual(EXPECTED);
        });
    });
});
