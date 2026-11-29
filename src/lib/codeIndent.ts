/**
 * MDX срезает два пробела у многострочных template literal в JSX-атрибутах.
 * Возвращаем принятый в курсе отступ: 4 пробела, для вложенных блоков — 8.
 *
 * Однострочные template literal с явными \n не проходят через это срезание,
 * поэтому их не трогаем: иначе отступ 4 превратился бы в 6.
 */
export function normalizeCodeIndent(source: string): string {
  const lines = source.split('\n');
  const wasDedented = lines.some((line) => /^ {2}\S/.test(line));
  if (!wasDedented) return source;

  return lines
    .map((line) => (line.startsWith('  ') ? `  ${line}` : line))
    .join('\n');
}
