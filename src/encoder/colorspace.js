export function rgbToYCrCb(r, g, b) {
  const y = 16 + (65.481 * r + 128.553 * g + 24.966 * b) / 255;
  const cb = 128 + (-37.797 * r - 74.203 * g + 112.0 * b) / 255;
  const cr = 128 + (112.0 * r - 93.786 * g - 18.214 * b) / 255;
  return {
    y: Math.max(0, Math.min(255, Math.round(y))),
    cr: Math.max(0, Math.min(255, Math.round(cr))),
    cb: Math.max(0, Math.min(255, Math.round(cb))),
  };
}

export function convertLineToYCrCb(rgbaData, rowOffset, width) {
  const y = new Uint8Array(width);
  const cr = new Uint8Array(width);
  const cb = new Uint8Array(width);

  for (let x = 0; x < width; x++) {
    const idx = rowOffset + x * 4;
    const result = rgbToYCrCb(
      rgbaData[idx],
      rgbaData[idx + 1],
      rgbaData[idx + 2],
    );
    y[x] = result.y;
    cr[x] = result.cr;
    cb[x] = result.cb;
  }

  return { y, cr, cb };
}

export function averageChroma(line1, line2) {
  const result = new Uint8Array(line1.length);
  for (let i = 0; i < line1.length; i++) {
    result[i] = (line1[i] + line2[i] + 1) >> 1;
  }
  return result;
}
