type EdgeRect = { left: number; top: number; right: number; bottom: number };

const layer = document.createElement('div');
layer.className = 'selection-glitch';
layer.setAttribute('aria-hidden', 'true');

function measureText(range: Range): DOMRect[] {
  const root = range.commonAncestorContainer;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const fragment = document.createRange();
  const rects: DOMRect[] = [];
  let node = root instanceof Text ? root : walker.nextNode();

  // Measure the text fragments so fully selected blocks and images do not get outlines.
  while (node instanceof Text) {
    if (node.data.trim() && range.intersectsNode(node)) {
      fragment.setStart(node, node === range.startContainer ? range.startOffset : 0);
      fragment.setEnd(node, node === range.endContainer ? range.endOffset : node.length);
      if (!fragment.collapsed) rects.push(...fragment.getClientRects());
    }
    node = walker.nextNode();
  }
  return rects;
}

function mergeLines(rects: EdgeRect[]): EdgeRect[] {
  const lines: EdgeRect[] = [];
  for (const rect of rects.sort((a, b) => a.top - b.top || a.left - b.left)) {
    const last = lines.at(-1);
    // Merge adjoining text fragments on the same line, including spans and links.
    if (last && Math.abs(last.top - rect.top) < 1 && Math.abs(last.bottom - rect.bottom) < 1 && rect.left <= last.right + 1) {
      last.left = Math.min(last.left, rect.left);
      last.right = Math.max(last.right, rect.right);
    } else {
      lines.push(rect);
    }
  }
  return lines;
}

let frame = 0;

function renderSelection() {
  frame = 0;
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) {
    layer.remove();
    return;
  }

  const anchor = selection.anchorNode;
  const element = anchor instanceof Element ? anchor : anchor?.parentElement;
  const dialog = element?.closest('dialog[open]');
  const bounds = dialog?.getBoundingClientRect();
  const minX = Math.max(0, bounds?.left ?? 0);
  const minY = Math.max(0, bounds?.top ?? 0);
  const maxX = Math.min(document.documentElement.clientWidth, bounds?.right ?? Infinity);
  const maxY = Math.min(document.documentElement.clientHeight, bounds?.bottom ?? Infinity);
  const visible: EdgeRect[] = [];

  for (let index = 0; index < selection.rangeCount; index++) {
    for (const rect of measureText(selection.getRangeAt(index))) {
      const left = Math.max(minX, rect.left);
      const top = Math.max(minY, rect.top);
      const right = Math.min(maxX, rect.right);
      const bottom = Math.min(maxY, rect.bottom);
      if (right > left && bottom > top) visible.push({ left, top, right, bottom });
    }
  }

  const edges = mergeLines(visible).map(({ left, top, right, bottom }) => {
    const edge = document.createElement('span');
    edge.className = 'selection-edge';
    edge.style.cssText = `left:${left}px;top:${top}px;width:${right - left}px;height:${bottom - top}px`;
    return edge;
  });

  layer.replaceChildren(...edges);
  const surface = dialog ?? document.body;
  if (layer.parentElement !== surface) surface.append(layer);
}

function scheduleRender() {
  if (!frame) frame = requestAnimationFrame(renderSelection);
}

function refreshSelection() {
  if (layer.isConnected) scheduleRender();
}

document.addEventListener('selectionchange', scheduleRender);
window.addEventListener('scroll', refreshSelection, { capture: true, passive: true });
window.addEventListener('resize', refreshSelection);
document.addEventListener('transitionend', refreshSelection);
document.addEventListener('animationend', refreshSelection);
