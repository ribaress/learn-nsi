// JSON ne connaît pas les tuples : ils circulent sous la forme { __tuple__: [...] },
// que src/python/executor.py reconnaît et produit aussi.
const TUPLE = '__tuple__';
export const tuple = (...items) => ({ [TUPLE]: items });
const escapes = { '\\': '\\\\', '\n': '\\n', '\r': '\\r', '\t': '\\t' };
function formatString(text) {
  const quote = text.includes("'") && !text.includes('"') ? '"' : "'";
  const body = text.replace(/[\\\n\r\t]/g, (char) => escapes[char]);
  return quote + body.replaceAll(quote, `\\${quote}`) + quote;
}
/** Écrit une valeur comme la console Python : (3, 2), [1, 2], True, None, 'texte'. */
export function formatPython(value) {
  if (value === null || value === undefined) return 'None';
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  if (typeof value === 'string') return formatString(value);
  if (typeof value !== 'object') return String(value);
  if (Array.isArray(value)) return `[${value.map(formatPython).join(', ')}]`;
  if (Array.isArray(value[TUPLE])) {
    const items = value[TUPLE].map(formatPython);
    return `(${items.join(', ')}${items.length === 1 ? ',' : ''})`;
  }
  const entries = Object.entries(value).map(
    ([key, item]) => `${formatString(key)}: ${formatPython(item)}`
  );
  return `{${entries.join(', ')}}`;
}
