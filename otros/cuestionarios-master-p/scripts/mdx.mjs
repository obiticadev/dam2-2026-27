export function escapeMdx(text) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '{': '&#123;', '}': '&#125;', '[': '&#91;', ']': '&#93;', '*': '&#42;', '_': '&#95;', '`': '&#96;', '\\': '&#92;', '|': '&#124;' };
  return text.replace(/[&<>{}\[\]*_`\\|]/g, (char) => entities[char]).replace(/\s+/g, ' ').trim();
}
