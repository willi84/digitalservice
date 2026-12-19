import { getHostname } from '@robert.tools/uri';

/**
 * 🎯 Extracts the values of a specific XML tag from the given XML string.
 * @param {string} xml ➡️ the XML string to parse
 * @param {string} tag ➡️ the tag name to extract values for
 * @returns {string[]} 📤 an array of values for the specified tag
 */
export const getXMLNodeValue = (xml: string, tag: string) => {
    if (!xml) return [];
    const regex = new RegExp(`<${tag}>(.*?)</${tag}>`, 'g');
    return (
        xml
            .match(regex)
            ?.map((m: string) =>
                m.replace(new RegExp(`</?${tag}>`, 'g'), '')
            ) || []
    );
};

/**
 * 🎯 Converts a URL into a unique ID by removing the host and replacing slashes with colons.
 * @param {string} url ➡️ the URL to convert to an ID
 * @param {string} HOST ➡️ new hostID
 * @returns {string} 📤 the generated URL ID
 */
export const getUrlUID = (input: string, HOST: string = '') => {
    const url = input.trim();
    if (url.startsWith('#')) return url;
    const hostID = getHostUID(url, HOST);
    let result = url
        .replace(/https?:\/\/(www\.)?/, '')
        .replace('//', '')
        .replace(/\#[^\/]+$/, '') // remove hash on external links
        .replace(/\//, '::')
        .replace(/\//g, ':');
    result = result.replace(/([^:]+)(?=::)/, hostID);
    return result;
};

/**
 * 🎯 Extracts the host ID from the given URL.
 * @param {string} url ➡️ the URL to extract the host from
 * @param {string} HOST ➡️ new hostID
 * @returns {string} 📤 the generated host ID
 */
export const getHostUID = (url: string, HOST: string = '') => {
    let result = getHostname(url);
    if (HOST !== '') {
        result = HOST;
    }
    return result;
};

/**
 * 🎯 Extracts the host URI from the given URL.
 * @param {string} url ➡️ the URL to extract the host URI from
 * @returns {string} 📤 the extracted host URI
 */
export const getHostUri = (url: string) => {
    const items = url.split(/(?<=[^\/])\/(?=[^\/])/);
    return items[0];
};
