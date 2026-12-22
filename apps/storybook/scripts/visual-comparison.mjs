// VisualOverview pads each sample. Outward pixel rounding can add one blank
// row, but must never discard content or rescale the rest of the image.
function blankEdge(data, width, offset) {
  const color = data.readUInt32BE(offset);
  for (let i = offset; i < offset + 2 * width * 4; i += 4) {
    if (data.readUInt32BE(i) !== color) return false;
  }
  return true;
}

function opaqueGray(data, i) {
  return data[i] === data[i + 1] && data[i] === data[i + 2] && data[i + 3] === 255;
}

// Require the same two neutral shades on both sides of the edge. A small
// changed area alone isn't enough: an added dot or a color change matters.
function edgeCoverage(a, b, width, i) {
  const x = (i / 4) % width;
  let low = 255;
  let high = 0;
  let adjacentLow = 255;
  let adjacentHigh = 0;
  const blends = [];
  // Rounded caps can span several pixels. Look for unchanged endpoints
  // within three pixels, but require contrast in the immediate neighbors.
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = Math.max(-3, -x); dx <= Math.min(3, width - x - 1); dx++) {
      const j = i + (dy * width + dx) * 4;
      if (j === i || j < 0 || j >= a.length || !opaqueGray(a, j) || !opaqueGray(b, j)) continue;
      if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) {
        adjacentLow = Math.min(adjacentLow, a[j], b[j]);
        adjacentHigh = Math.max(adjacentHigh, a[j], b[j]);
        if (a[j] !== b[j]) blends.push(a[j], b[j]);
      }
      if (a[j] !== b[j]) continue;
      low = Math.min(low, a[j]);
      high = Math.max(high, a[j]);
    }
  }
  if (adjacentLow >= adjacentHigh || Math.min(a[i], b[i]) < low || Math.max(a[i], b[i]) > high) return false;
  // A solid-to-solid flip is only coverage noise beside a changing blend.
  return Math.abs(a[i] - b[i]) < high - low || blends.some((value) => value > low && value < high);
}

function samePixels(a, b, width) {
  // Bound both the number of edge pixels and their combined intensity
  // difference (at most six full black-to-white pixels, even in large crops).
  const limit = Math.min(32, (a.length / 4) * 0.002);
  let changed = 0;
  let coverage = 0;
  for (let i = 0; i < a.length; i += 4) {
    if (a.readUInt32BE(i) === b.readUInt32BE(i)) continue;
    coverage += Math.abs(a[i] - b[i]);
    if (++changed > limit || coverage > 6 * 255 || !opaqueGray(a, i) || !opaqueGray(b, i) || !edgeCoverage(a, b, width, i)) return false;
  }
  return true;
}

export function sameVisual(first, second) {
  const [short, tall] = first.info.height <= second.info.height ? [first, second] : [second, first];
  const { width, height } = short.info;
  if (width !== tall.info.width || tall.info.height - height > 1) return false;
  if (height === tall.info.height) return samePixels(short.data, tall.data, width);
  const stride = width * 4;
  return (
    (blankEdge(tall.data, width, short.data.length - stride) && samePixels(short.data, tall.data.subarray(0, short.data.length), width)) ||
    (blankEdge(tall.data, width, 0) && samePixels(short.data, tall.data.subarray(stride), width))
  );
}
