import { parse, type DefaultTreeAdapterTypes } from 'parse5';
import type { Plugin } from 'vite';
import { bindPrepositions } from '../src/utils/bind-prepositions';

const excluded = new Set(['head', 'script', 'style', 'pre', 'code', 'textarea', 'svg', 'template']);

function transformHtml(html: string) {
  const ranges: { startOffset: number; endOffset: number }[] = [];

  function visit(node: DefaultTreeAdapterTypes.Node) {
    const location = node.sourceCodeLocation;
    if ('tagName' in node) {
      if (excluded.has(node.tagName)) return;

      const description = node.sourceCodeLocation?.attrs?.['data-descr'];
      if (description) ranges.push(description);
    }

    if (node.nodeName === '#text' && location) ranges.push(location);
    if ('childNodes' in node) node.childNodes.forEach(visit);
  }

  visit(parse(html, { sourceCodeLocationInfo: true }));

  for (const { startOffset, endOffset } of ranges.sort((a, b) => b.startOffset - a.startOffset)) {
    const text = html.slice(startOffset, endOffset);
    const result = bindPrepositions(text);
    if (result !== text) html = html.slice(0, startOffset) + result + html.slice(endOffset);
  }
  return html;
}

export function prepositions(): Plugin {
  return {
    name: 'non-breaking-prepositions',
    apply: 'build',
    transformIndexHtml: { order: 'post', handler: transformHtml },
  }
}
