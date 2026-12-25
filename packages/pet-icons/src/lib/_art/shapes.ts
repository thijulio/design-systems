/** Moves svg markup vertically. */
export const shiftY = (dy: number, markup: string): string =>
  `<g transform="translate(0 ${dy})">${markup}</g>`;

/** Reflects svg markup across the vertical axis of the 96-unit grid. */
export const flip = (markup: string): string =>
  `<g transform="matrix(-1 0 0 1 96 0)">${markup}</g>`;

/** Draws markup on the left and its reflection on the right. */
export const mirror = (markup: string): string => markup + flip(markup);

/** Both ears, drawn as left ears. Pass the second for an odd-coloured pair. */
export const ears = (left: string, right = left): string =>
  `<g data-part="ear-left">${left}</g><g data-part="ear-right">${flip(right)}</g>`;

/** An ellipse outlined by `count` bumps: curly or fluffy fur. */
export const scallop = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  count: number,
  roundness = 0.62,
): string => {
  const points = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI - Math.PI / 2;
    return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)];
  });
  const at = (point: number[]) => point.map((v) => v.toFixed(1)).join(',');
  const arcs = points.map((from, i) => {
    const to = points[(i + 1) % count];
    const radius = (
      Math.hypot(from[0] - to[0], from[1] - to[1]) * roundness
    ).toFixed(1);
    return `A${radius} ${radius} 0 0 1 ${at(to)}`;
  });
  return `M${at(points[0])}${arcs.join('')}Z`;
};
