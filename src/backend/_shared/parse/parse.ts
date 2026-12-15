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
 * @param {string} HOST ➡️ the host part of the URL to remove
 * @returns {string} 📤 the generated URL ID
 */
export const getURLID = (url: string, HOST: string) =>
    url.replace(`${HOST}/`, '').replace(/\//g, ':');
