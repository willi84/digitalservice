import { getURLID, getXMLNodeValue } from './parse';

describe('getXMLNodeValue', () => {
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
describe('getURLID', () => {
    const FN = getURLID;
    it('should convert URL to ID correctly', () => {
        const url = 'https://example.com/path/to/resource';
        const HOST = 'https://example.com';
        const result = FN(url, HOST);
        expect(result).toEqual('path:to:resource');
    });
});
