const SVG_NS = 'http://www.w3.org/2000/svg';

export function icon(name, size = 20, className = '') {
  const wrapper = document.createElement('span');
  wrapper.className = `unp-icon ${className}`.trim();
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.style.cssText = `width:${size}px;height:${size}px;display:inline-block;flex-shrink:0;line-height:0`;

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.style.cssText = `width:${size}px;height:${size}px;display:block`;

  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.appendChild(use);
  wrapper.appendChild(svg);
  return wrapper;
}

export function iconHTML(name, size = 20) {
  return `<span class="unp-icon" aria-hidden="true" style="width:${size}px;height:${size}px;display:inline-block;flex-shrink:0;line-height:0"><svg xmlns="${SVG_NS}" width="${size}" height="${size}" viewBox="0 0 24 24" style="width:${size}px;height:${size}px;display:block"><use href="#i-${name}"/></svg></span>`;
}
