const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

/** Turns a frame into pure black and white with an ordered 4x4 Bayer pattern. */
export function dither(img: ImageData) {
  const { data, width } = img
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    const l = data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11
    const t = (B[(((p / width) | 0) % 4) * 4 + ((p % width) % 4)] + 0.5) * 13 + 20
    const on = l > t
    data[i] = on ? 244 : 5
    data[i + 1] = on ? 244 : 5
    data[i + 2] = on ? 239 : 5
  }
  return img
}
