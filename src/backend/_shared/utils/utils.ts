import type { PROP_ITEM } from './utils.d';
/**
 * 🎯 formats a number with leading zeros based on the maximum value
 * @param {number} num ➡️ the current number to format
 * @param {number} max ➡️ the maximum value to determine padding
 * @returns {string} 📤 the formatted number with leading zeros if necessary
 */
export const getNumFormatted = (num: number, max: number): string => {
    const current = num;
    if (max < 10) {
        return `${current}`;
    } else if (max < 100) {
        if (current < 10) {
            return `0${current}`;
        }
        return `${current}`;
    } else if (max < 1000) {
        if (current < 10) {
            return `00${current}`;
        } else if (current < 100) {
            return `0${current}`;
        }
        return `${current}`;
    } else {
        return `${current}`; // TODO
    }
};

/**
 * 🎯 Adds a property to an object if it does not already exist
 * @param {PROP_ITEM} obj ➡️ the object to add the property to
 * @param {string} key ➡️ the key of the property
 * @param {any} value ➡️ the value of the property
 * @param {boolean} overwrite ➡️ whether to overwrite the property if it already exists
 * @returns {void} 📤 nothing
 */
export const addProp = (
    obj: PROP_ITEM,
    key: string,
    value: any,
    overwrite: boolean = false
): void => {
    const write = overwrite === true || (obj && !obj.hasOwnProperty(key));
    if (write && key.trim() !== '') {
        obj[key] = value;
    }
};

export const getTime = (start: number, end?: number): string => {
    const current = end || Date.now();
    return `${getSeconds(current - start)}s`;
};
export const getSeconds = (ms: number): number => Math.floor(ms / 1000);
