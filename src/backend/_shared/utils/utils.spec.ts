import type { PROP_ITEM } from './utils.d';
import { addProp, getNumFormatted } from './utils';

describe('✅ getNumFormatted()', () => {
    const FN = getNumFormatted;
    it('should format numbers correctly', () => {
        expect(FN(2, 9)).toEqual('2');
        expect(FN(2, 10)).toEqual('02');
        expect(FN(12, 90)).toEqual('12');
        expect(FN(10, 100)).toEqual('010');
        expect(FN(9, 700)).toEqual('009');
        expect(FN(99, 700)).toEqual('099');
        expect(FN(100, 700)).toEqual('100');
        expect(FN(1000, 7000)).toEqual('1000'); // TODO
    });
});
describe('✅ addProp()', () => {
    const FN = addProp;
    it('should add a property if it does not exist', () => {
        const obj: PROP_ITEM = {};
        FN(obj, 'key', 'value');
        FN(obj, 'key2', false);
        expect(obj).toEqual({ key: 'value', key2: false });
    });
    it('should not overwrite an existing property', () => {
        const obj: PROP_ITEM = { key: 'existing' };
        FN(obj, 'key', 'value');
        expect(obj).toEqual({ key: 'existing' });
    });
    it('should not add a property with an empty key', () => {
        const obj: PROP_ITEM = {};
        FN(obj, '   ', 'value');
        expect(obj).not.toHaveProperty('   ');
    });
    it('should not add a property if the object is null or undefined', () => {
        FN(null as any, 'key', 'value');
        FN(undefined as any, 'key', 'value');
    });
});
