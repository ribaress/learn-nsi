import { describe, expect, it } from 'vitest';
import { formatPython, tuple } from '../../src/domain/python-value.js';
describe('affichage des valeurs Python', () => {
  it.each([
    [tuple(3, 2), '(3, 2)'],
    [[3, 2], '[3, 2]'],
    [tuple(8), '(8,)'],
    [tuple(), '()'],
    [[tuple(0, 1), tuple(1, 0)], '[(0, 1), (1, 0)]'],
    [null, 'None'],
    [undefined, 'None'],
    [[true, false, null], '[True, False, None]'],
    [-1.5, '-1.5'],
    ['Ada', "'Ada'"],
    ["l'école", '"l\'école"'],
    ['l\'"a"', "'l\\'\"a\"'"],
    ['a\nb\\', "'a\\nb\\\\'"],
    [{ ok: true, point: tuple(1, 2) }, "{'ok': True, 'point': (1, 2)}"],
    [{}, '{}']
  ])('%j devient %s', (value, text) => expect(formatPython(value)).toBe(text));
});
