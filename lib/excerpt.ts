const LIST_ITEM = /^\s*(?:[-*+]|\d+[.)])\s+/

/** Strips MDX down to readable plain text; list items are joined with semicolons */
export function toPlainText(content: string): string {
  const text = content
    .replace(/^(`{3,}|~{3,})[\s\S]*?^\1.*$/gm, '')               // fenced code
    .replace(/^\[\^[^\]]+\]:.*(?:\n+[ \t]+\S.*)*$/gm, '')        // footnote definitions
    .replace(/\[\^[^\]]+\]/g, '')                                // footnote references
    .replace(/^#{1,6}\s.*$/gm, '')                               // headings
    .replace(/^\s*(?:[-*_]\s*){3,}$/gm, '')                      // horizontal rules
    .replace(/^>\s?/gm, '')                                      // blockquotes
    .replace(/!\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)/g, '')        // images
    .replace(/\[([^\]]*)\]\((?:[^()]|\([^()]*\))*\)/g, '$1')     // links
    .replace(/(?<!\\)<\/?[A-Za-z][^>]*>/g, '')                   // JSX / HTML tags

  return text
    .split(/\n\s*\n|\n(?=\s*(?:[-*+]|\d+[.)])\s)/)
    .filter((block) => block.trim())
    .reduce((result, block, i, blocks) => {
      const inList = i > 0 && LIST_ITEM.test(block) && LIST_ITEM.test(blocks[i - 1])
      return result + (inList ? '; ' : ' ') + block.replace(LIST_ITEM, '').trim()
    }, '')
    .replace(/(?<!\\)(?:\*+|~~|`+)/g, '')                        // emphasis and code marks
    .replace(/(?<![\w\\])_+(?=\S)|(?<=[^\s\\])_+(?!\w)/g, '')    // underscore emphasis
    .replace(/\\([^\w\s])/g, '$1')                               // escapes
    .replace(/\s+/g, ' ')
    .trim()
}

/** Plain-text excerpt cut at a word boundary, at most maxLength characters */
export function excerpt(content: string, maxLength: number): string {
  const text = toPlainText(content)
  if (text.length <= maxLength) return text

  const cut = text.slice(0, maxLength)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:(–—-]+$/, '') + '…'
}
