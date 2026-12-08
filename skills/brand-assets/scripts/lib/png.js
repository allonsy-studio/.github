/**
 * Minimal PNG & ICO encoders, so opaque RGB output needs no image library.
 * @module png
 */

import { crc32, deflateSync } from "node:zlib";

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/**
 * @param {string} type
 * @param {Buffer} data
 * @returns {Buffer}
 */
function chunk(type, data) {
	const length = Buffer.alloc(4);
	length.writeUInt32BE(data.length);
	const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
	const crc = Buffer.alloc(4);
	crc.writeUInt32BE(crc32(body) >>> 0);
	return Buffer.concat([length, body, crc]);
}

/**
 * Encode RGBA pixels as a PNG.
 * @param {{ width: number, height: number, data: Uint8Array | number[] }} image Straight (unpremultiplied) RGBA, row-major.
 * @param {{ alpha?: boolean, background?: { r: number, g: number, b: number } }} [options]
 *   `alpha: false` writes RGB (color type 2), compositing any transparency over `background` (white by default).
 * @returns {Buffer}
 */
export function encodePng({ width, height, data }, { alpha = true, background = { r: 255, g: 255, b: 255 } } = {}) {
	if (data.length !== width * height * 4) throw new Error(`Expected ${width * height * 4} RGBA bytes, found ${data.length}.`);
	const channels = alpha ? 4 : 3;
	const stride = width * channels + 1;
	const raw = Buffer.alloc(stride * height);
	for (let y = 0; y < height; y++) {
		raw[y * stride] = 0;
		for (let x = 0; x < width; x++) {
			const i = (y * width + x) * 4;
			const o = y * stride + 1 + x * channels;
			if (alpha) {
				raw[o] = data[i];
				raw[o + 1] = data[i + 1];
				raw[o + 2] = data[i + 2];
				raw[o + 3] = data[i + 3];
			} else {
				const a = data[i + 3] / 255;
				raw[o] = Math.round(data[i] * a + background.r * (1 - a));
				raw[o + 1] = Math.round(data[i + 1] * a + background.g * (1 - a));
				raw[o + 2] = Math.round(data[i + 2] * a + background.b * (1 - a));
			}
		}
	}
	const header = Buffer.alloc(13);
	header.writeUInt32BE(width, 0);
	header.writeUInt32BE(height, 4);
	header[8] = 8;
	header[9] = alpha ? 6 : 2;
	return Buffer.concat([SIGNATURE, chunk("IHDR", header), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

/**
 * Read width, height, & color type from a PNG header.
 * @param {Buffer} png
 * @returns {{ width: number, height: number, colorType: number, alpha: boolean }}
 */
export function readPngHeader(png) {
	if (!png.subarray(0, 8).equals(SIGNATURE)) throw new Error("Not a PNG file.");
	const colorType = png[25];
	return { width: png.readUInt32BE(16), height: png.readUInt32BE(20), colorType, alpha: colorType === 4 || colorType === 6 };
}
