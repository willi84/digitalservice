import { getHostUID, getHostUri, getUrlUID, getXMLNodeValue } from './parse';

describe('✅ getXMLNodeValue', () => {
    const FN = getXMLNodeValue;
    it('should not extract value for no XML', () => {
        const xml = '';
        const result = FN(xml, 'nonexistent');
        expect(result).toEqual([]);
    });
    it('should not extract value for a non-existing tag', () => {
        const xml = '<root><tag>value1</tag><tag>value2</tag></root>';
        const result = FN(xml, 'nonexistent');
        expect(result).toEqual([]);
    });
    it('should extract values for the given tag from XML', () => {
        const xml = '<root><tag>value1</tag><tag>value2</tag></root>';
        const result = FN(xml, 'tag');
        expect(result).toEqual(['value1', 'value2']);
    });
    it('should extract values for multiple occurrences of the tag', () => {
        const xml = `
            <root>
                <tag>value1</tag>
                <tag>value2</tag>
                <tag>value3</tag>
            </root>`;
        const result = FN(xml, 'tag');
        expect(result).toEqual(['value1', 'value2', 'value3']);
    });
});
describe('✅ getUrlUID()', () => {
    const FN = getUrlUID;
    const h = `#hash`;
    const q = `?a=b`;
    it('should convert URL to ID correctly', () => {
        const host = 'example.com';
        const hostID = 'EXAMPLE';
        const id = 'EXAMPLE::path:resource';
        const f = `/#/foo`;
        const g = `:#:foo`;
        expect(FN(`https://${host}/path/resource${q}`, hostID)).toEqual(id + q); // with query
        expect(FN(`https://${host}/path/resource${h}`, hostID)).toEqual(id);
        expect(FN(`${h}`, hostID)).toEqual(`${h}`);
        expect(FN(`https://${host}/path/resource${f}`, hostID)).toEqual(id + g);
        expect(FN(`https://${host}/path/resource`, hostID)).toEqual(id);
        expect(FN(`http://${host}/path/resource`, hostID)).toEqual(id);
        expect(FN(`https://www.${host}/path/resource`, hostID)).toEqual(id);
        expect(FN(`http://www.${host}/path/resource`, hostID)).toEqual(id);
        expect(FN(`//${host}/path/resource`, hostID)).toEqual(id);
        expect(FN(`${host}/path/resource`, hostID)).toEqual(id);
    });
    it('should convert URL to ID correctly', () => {
        const host = 'linkedin.com';
        const id = 'linkedin.com::my:profile';
        expect(FN(`https://${host}/my/profile${q}`)).toEqual(id + q); // with query
        expect(FN(`https://${host}/my/profile${h}`)).toEqual(id);
        expect(FN(`https://${host}/my/profile`)).toEqual(id);
        expect(FN(`http://${host}/my/profile`)).toEqual(id);
        expect(FN(`https://www.${host}/my/profile`)).toEqual(id);
        expect(FN(`http://www.${host}/my/profile`)).toEqual(id);
        expect(FN(`//${host}/my/profile`)).toEqual(id);
        expect(FN(`${host}/my/profile`)).toEqual(id);
    });
});
describe('✅ getHostUID()', () => {
    const FN = getHostUID;
    it('should convert URL to ID correctly', () => {
        const host = 'example.com';
        const hostID = 'EXAMPLE';
        expect(FN(`https://${host}/path/resource`, hostID)).toEqual(hostID);
        expect(FN(`http://${host}/path/resource`, hostID)).toEqual(hostID);
        expect(FN(`https://www.${host}/path/resource`, hostID)).toEqual(hostID);
        expect(FN(`http://www.${host}/path/resource`, hostID)).toEqual(hostID);
        expect(FN(`//${host}/path/resource`, hostID)).toEqual(hostID);
        expect(FN(`${host}/path/resource`, hostID)).toEqual(hostID);
    });
    it('should convert URL to ID correctly', () => {
        const host = 'linkedin.com';
        const hostID = 'linkedin.com';
        expect(FN(`https://${host}/path/resource`)).toEqual(hostID);
        expect(FN(`http://${host}/path/resource`)).toEqual(hostID);
        expect(FN(`https://www.${host}/path/resource`)).toEqual(hostID);
        expect(FN(`http://www.${host}/path/resource`)).toEqual(hostID);
        expect(FN(`//${host}/path/resource`)).toEqual(hostID);
        expect(FN(`${host}/path/resource`)).toEqual(hostID);
    });
});
describe('✅ getHostUri()', () => {
    const FN = getHostUri;
    it('should convert URL to ID correctly', () => {
        const host = 'example.com';
        const sub = 'path/resource';
        expect(FN(`https://${host}/${sub}`)).toEqual(`https://${host}`);
        expect(FN(`http://${host}/${sub}`)).toEqual(`http://${host}`);
        expect(FN(`https://www.${host}/${sub}`)).toEqual(`https://www.${host}`);
        expect(FN(`http://www.${host}/${sub}`)).toEqual(`http://www.${host}`);
        expect(FN(`//${host}/${sub}`)).toEqual(`//${host}`);
        expect(FN(`${host}/${sub}`)).toEqual(`${host}`);
        expect(FN(`${host}`)).toEqual(`${host}`);
    });
});
